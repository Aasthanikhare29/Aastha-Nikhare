package com.portfolio.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

/** Runs only where Hibernate also updates the tables, so a hosted copy starts faster and never alters them. */
@Slf4j
@Component
@ConditionalOnProperty(name = "spring.jpa.hibernate.ddl-auto", havingValue = "update")
@RequiredArgsConstructor
public class SchemaFixRunner implements ApplicationRunner {

    private static final String[] TEXT_COLUMNS = {
            "ALTER TABLE profile ALTER COLUMN bio TYPE TEXT",
            "ALTER TABLE site_settings ALTER COLUMN meta_keywords TYPE TEXT",
            "ALTER TABLE site_settings ALTER COLUMN footer_text TYPE TEXT",
            "ALTER TABLE contact_messages ALTER COLUMN subject TYPE TEXT"
    };

    private static final String[][] UNIQUE_SLUGS = {
            {"projects", "uk_projects_slug"},
            {"blogs", "uk_blogs_slug"},
            {"case_studies", "uk_case_studies_slug"}
    };

    private final JdbcTemplate jdbcTemplate;

    @Override
    public void run(ApplicationArguments args) {
        for (String sql : TEXT_COLUMNS) {
            executeGuarded(sql, "widen column");
        }
        for (String[] entry : UNIQUE_SLUGS) {
            addUniqueSlugIfMissing(entry[0], entry[1]);
        }
    }

    private void executeGuarded(String sql, String what) {
        try {
            jdbcTemplate.execute(sql);
        } catch (Exception e) {
            log.warn("Schema fix skipped ({}): {}", what, e.getMessage());
        }
    }

    private void addUniqueSlugIfMissing(String table, String constraintName) {
        try {
            Integer uniqueIdx = jdbcTemplate.queryForObject(
                    "SELECT COUNT(*) FROM pg_indexes WHERE tablename = ? AND indexdef ILIKE '%UNIQUE%(%slug%)%'",
                    Integer.class, table);
            if (uniqueIdx != null && uniqueIdx > 0) {
                return;
            }
            String ddl = "ALTER TABLE " + table + " ADD CONSTRAINT " + constraintName + " UNIQUE (slug)";
            jdbcTemplate.execute(ddl);
            log.info("Added unique constraint {} on {}.slug", constraintName, table);
        } catch (Exception e) {
            log.warn("Could not add unique constraint on {}.slug: {}", table, e.getMessage());
        }
    }
}
