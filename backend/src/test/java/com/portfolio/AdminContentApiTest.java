package com.portfolio;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;

import java.nio.charset.StandardCharsets;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@WithMockUser(roles = "ADMIN")
class AdminContentApiTest {

    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;
    @Autowired UserRepository users;

    private JsonNode send(MockHttpServletRequestBuilder request, String body) throws Exception {
        if (body != null) request.contentType(MediaType.APPLICATION_JSON).content(body);
        String text = mvc.perform(request).andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
        return json.readTree(text).path("data");
    }

    private static boolean has(JsonNode list, long id) {
        for (JsonNode item : list) if (item.path("id").asLong() == id) return true;
        return false;
    }

    private long hiddenThenShown(String path, String create, String flag) throws Exception {
        long id = send(post("/api/admin/" + path), create).path("id").asLong();
        assertTrue(has(send(get("/api/admin/" + path), null), id), path + " is listed for the admin");
        assertFalse(has(send(get("/api/" + path), null), id), path + " is not public");
        mvc.perform(get("/api/" + path + "/" + id)).andExpect(status().isNotFound());

        // The required fields repeat because an update validates the same request.
        send(put("/api/admin/" + path + "/" + id), create.replace("\"" + flag + "\":false", "\"" + flag + "\":true"));
        assertTrue(has(send(get("/api/" + path), null), id), path + " is public once shown");
        return id;
    }

    @Test
    void draftsAndHiddenContentStayPrivate() throws Exception {
        long blog = hiddenThenShown("blogs", "{\"title\":\"Post\",\"slug\":\"draft-post\",\"published\":false}", "published");
        mvc.perform(get("/api/blogs/slug/draft-post")).andExpect(status().isOk());
        send(put("/api/admin/blogs/" + blog), "{\"title\":\"Post\",\"published\":false}");
        mvc.perform(get("/api/blogs/slug/draft-post")).andExpect(status().isNotFound());

        hiddenThenShown("projects", "{\"title\":\"P\",\"slug\":\"p\",\"published\":false}", "published");
        hiddenThenShown("case-studies", "{\"title\":\"C\",\"slug\":\"c\",\"published\":false}", "published");
        hiddenThenShown("skills", "{\"name\":\"React\",\"visible\":false}", "visible");
        hiddenThenShown("experiences", "{\"company\":\"A\",\"role\":\"B\",\"visible\":false}", "visible");
        hiddenThenShown("education", "{\"institution\":\"A\",\"degree\":\"B\",\"visible\":false}", "visible");
        hiddenThenShown("testimonials", "{\"name\":\"A\",\"role\":\"B\",\"approved\":false}", "approved");
        hiddenThenShown("services", "{\"title\":\"A\",\"visible\":false}", "visible");
    }

    @Test
    void contentWithoutAFlagIsPublic() throws Exception {
        long id = send(post("/api/admin/projects"), "{\"title\":\"Old row\"}").path("id").asLong();
        assertTrue(has(send(get("/api/projects"), null), id));
    }

    @Test
    void extraFieldsSurviveAPartialUpdate() throws Exception {
        JsonNode made = send(post("/api/admin/projects"),
                "{\"title\":\"P\",\"role\":\"Designer\",\"seoTitle\":\"Seo\",\"notAField\":\"x\",\"id\":999}");
        assertEquals("Designer", made.path("role").asText());
        assertNotEquals(999, made.path("id").asLong());
        assertTrue(made.path("notAField").isMissingNode());

        send(put("/api/admin/projects/" + made.path("id")), "{\"title\":\"P\",\"role\":\"Developer\"}");
        JsonNode after = send(get("/api/projects/" + made.path("id")), null);
        assertEquals("Developer", after.path("role").asText());
        assertEquals("Seo", after.path("seoTitle").asText());
    }

    @Test
    void settingsAndProfileKeepTheirNestedFields() throws Exception {
        send(put("/api/admin/settings"), "{\"siteTitle\":\"T\",\"homepageSections\":{\"projects\":false}}");
        JsonNode settings = send(get("/api/settings"), null);
        assertEquals("T", settings.path("siteTitle").asText());
        assertFalse(settings.path("homepageSections").path("projects").asBoolean(true));

        send(put("/api/admin/profile"), "{\"socialLinks\":[{\"platform\":\"GitHub\",\"url\":\"https://github.com/x\"}]}");
        assertEquals("GitHub", send(get("/api/profile"), null).path("socialLinks").path(0).path("platform").asText());
    }

    @Test
    void messageFlagsAreSaved() throws Exception {
        long id = send(post("/api/contact"),
                "{\"name\":\"A\",\"email\":\"a@example.test\",\"subject\":\"S\",\"message\":\"M\"}").path("id").asLong();
        send(patch("/api/admin/contact/messages/" + id), "{\"starred\":true,\"archived\":true}");
        send(patch("/api/admin/contact/messages/" + id), "{\"read\":true}");
        for (JsonNode m : send(get("/api/admin/contact/messages"), null)) {
            if (m.path("id").asLong() != id) continue;
            assertTrue(m.path("starred").asBoolean() && m.path("archived").asBoolean() && m.path("read").asBoolean());
            return;
        }
        fail("message not found");
    }

    @Test
    @org.springframework.security.test.context.support.WithAnonymousUser
    void adminListsNeedALogin() throws Exception {
        for (String path : new String[]{"blogs", "projects", "case-studies", "skills", "experiences", "education", "testimonials", "services"}) {
            mvc.perform(get("/api/admin/" + path)).andExpect(status().isUnauthorized());
        }
    }

    @Test
    void firstAdminComesFromConfiguration() {
        assertTrue(users.findByEmailIgnoreCase("admin@example.test").isPresent());
    }

    private int loginFrom(String origin, String email, String password) throws Exception {
        return mvc.perform(post("/api/auth/login")
                        .header("Origin", origin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"" + email + "\",\"password\":\"" + password + "\"}"))
                .andReturn().getResponse().getStatus();
    }

    @Test
    void loginIgnoresEmailCapitalsAndWorksOnAnyLocalPort() throws Exception {
        assertEquals(200, loginFrom("http://localhost:3000", "Admin@Example.test", "test-only-password"));
        assertEquals(200, loginFrom("http://localhost:5174", "admin@example.test", "test-only-password"));
        assertEquals(200, loginFrom("http://127.0.0.1:5173", "admin@example.test", "test-only-password"));
        assertEquals(401, loginFrom("http://localhost:3000", "admin@example.test", "Test-only-password"));
        assertEquals(403, loginFrom("https://localhost.example.org", "admin@example.test", "test-only-password"));
    }
}
