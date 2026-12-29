package com.portfolio.util;

import com.portfolio.entity.StoredFile;
import com.portfolio.exception.BadRequestException;
import com.portfolio.repository.StoredFileRepository;
import java.io.IOException;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
@RequiredArgsConstructor
public class FileUploadUtil {

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
            "jpg", "jpeg", "png", "gif", "webp", "avif", "ico", "bmp",
            "pdf", "txt", "md", "doc", "docx", "mp4", "webm", "wav", "mp3"
    );

    private final StoredFileRepository files;

    /** Saves the file under a new random name and returns its address on this server. */
    public String uploadFile(MultipartFile file, String folder) throws IOException {
        String name = file.getOriginalFilename();
        int dot = name == null ? -1 : name.lastIndexOf('.');
        String extension = dot < 0 ? "" : name.substring(dot + 1).toLowerCase(Locale.ROOT);
        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            throw new BadRequestException("File type not allowed: ." + extension);
        }

        String cleaned = folder == null ? "" : folder.replaceAll("[^a-zA-Z0-9_-]", "");
        String path = (cleaned.isEmpty() ? "general" : cleaned) + "/" + UUID.randomUUID() + "." + extension;
        files.save(new StoredFile(path, file.getBytes()));
        return "/uploads/" + path;
    }
}
