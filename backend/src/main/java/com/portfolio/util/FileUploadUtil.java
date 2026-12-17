package com.portfolio.util;

import com.portfolio.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Component
public class FileUploadUtil {

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
            "jpg", "jpeg", "png", "gif", "webp", "avif", "ico", "bmp",
            "pdf", "txt", "md", "doc", "docx", "mp4", "webm", "wav", "mp3"
    );

    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    public String uploadFile(MultipartFile file, String subDir) throws IOException {
        String originalName = file.getOriginalFilename();
        String extension = "";
        if (originalName != null && originalName.contains(".")) {
            extension = originalName.substring(originalName.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
        }
        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            throw new BadRequestException("File type not allowed: ." + extension);
        }

        Path base = Paths.get(uploadDir).toAbsolutePath().normalize();
        Path uploadPath = resolveSubDir(base, subDir);

        String fileName = UUID.randomUUID() + "." + extension;
        Files.createDirectories(uploadPath);

        Path filePath = uploadPath.resolve(fileName).normalize();
        if (!filePath.startsWith(base)) {
            throw new BadRequestException("Invalid upload directory");
        }
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        String cleanSub = base.relativize(uploadPath).toString().replace('\\', '/');
        return "/uploads/" + (cleanSub.isEmpty() ? "" : cleanSub + "/") + fileName;
    }

    public void deleteFile(String fileUrl) {
        if (fileUrl == null || fileUrl.isBlank()) return;
        if (!fileUrl.startsWith("/uploads/")) return;
        String relativePath = fileUrl.substring("/uploads/".length());
        Path base = Paths.get(uploadDir).toAbsolutePath().normalize();
        Path filePath = base.resolve(relativePath).normalize();
        if (!filePath.startsWith(base)) return;
        try {
            Files.deleteIfExists(filePath);
        } catch (IOException ignored) {
        }
    }

    private Path resolveSubDir(Path base, String subDir) {
        if (subDir == null || subDir.isBlank()) {
            return base;
        }
        String cleaned = subDir.replaceAll("[^a-zA-Z0-9/_-]", "").replace("..", "");
        if (cleaned.isBlank() || cleaned.equals("/")) {
            return base;
        }
        Path resolved = base.resolve(cleaned).normalize();
        if (!resolved.startsWith(base)) {
            throw new BadRequestException("Invalid upload directory");
        }
        return resolved;
    }
}
