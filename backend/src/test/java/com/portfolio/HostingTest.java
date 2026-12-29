package com.portfolio;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.RequestPostProcessor;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class HostingTest {

    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;

    private static RequestPostProcessor from(String address) {
        return request -> {
            request.setRemoteAddr(address);
            return request;
        };
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void uploadsComeBackAsTheyWereSent() throws Exception {
        byte[] picture = new byte[300_000];
        for (int i = 0; i < picture.length; i++) picture[i] = (byte) i;

        String answer = mvc.perform(multipart("/api/admin/upload")
                        .file(new MockMultipartFile("file", "me.PNG", "image/png", picture)).param("dir", "../images"))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        String url = json.readTree(answer).path("data").path("url").asText();
        assertTrue(url.matches("/uploads/images/[0-9a-f-]+\\.png"), url);

        mvc.perform(get(url)).andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.IMAGE_PNG)).andExpect(content().bytes(picture));
        mvc.perform(get("/uploads/images/missing.png")).andExpect(status().isNotFound());
        mvc.perform(multipart("/api/admin/upload").file(new MockMultipartFile("file", "page.html", "text/html", picture)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void uploadingNeedsALogin() throws Exception {
        mvc.perform(multipart("/api/admin/upload").file(new MockMultipartFile("file", "a.png", "image/png", new byte[1])))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void guessingPasswordsIsSlowedDown() throws Exception {
        String wrong = "{\"email\":\"admin@example.test\",\"password\":\"wrong-password\"}";
        for (int i = 0; i < 10; i++) {
            mvc.perform(post("/api/auth/login").with(from("192.0.2.1")).contentType(MediaType.APPLICATION_JSON).content(wrong))
                    .andExpect(status().isUnauthorized());
        }
        mvc.perform(post("/api/auth/login").with(from("192.0.2.1")).contentType(MediaType.APPLICATION_JSON).content(wrong))
                .andExpect(status().isTooManyRequests()).andExpect(header().exists("Retry-After"));
        mvc.perform(post("/api/auth/login").with(from("192.0.2.2")).contentType(MediaType.APPLICATION_JSON).content(wrong))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void theSiteBehindAProxyIsNotTreatedAsAStranger() throws Exception {
        mvc.perform(get("/api/projects").header("Origin", "https://example.org")
                        .header("X-Forwarded-Host", "example.org").header("X-Forwarded-Proto", "https"))
                .andExpect(status().isOk());
        mvc.perform(get("/api/projects").header("Origin", "https://stranger.example")).andExpect(status().isForbidden());
    }
}
