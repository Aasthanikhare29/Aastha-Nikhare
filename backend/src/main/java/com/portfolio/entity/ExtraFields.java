package com.portfolio.entity;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.portfolio.util.jackson.JsonMapConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.MappedSuperclass;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Admin form fields that have no column of their own, such as visibility and SEO text.
 * They are stored as JSON and appear in API responses next to the regular fields.
 * The matching request class lists which names are accepted.
 */
@MappedSuperclass
public abstract class ExtraFields {

    @JsonIgnore
    @Convert(converter = JsonMapConverter.class)
    @Column(name = "extra", columnDefinition = "TEXT")
    private Map<String, Object> extra = new LinkedHashMap<>();

    @JsonAnyGetter
    public Map<String, Object> extraFields() {
        return extra == null ? Map.of() : extra;
    }

    /** Replaces the map so Hibernate always notices the change. */
    public void mergeExtra(Map<String, Object> changes) {
        Map<String, Object> merged = new LinkedHashMap<>(extraFields());
        merged.putAll(changes);
        extra = merged;
    }

    /** Whether visitors may see this. Content is public unless it was hidden, unpublished or rejected. */
    public boolean shown() {
        return !Boolean.FALSE.equals(extraFields().get("published"))
                && !Boolean.FALSE.equals(extraFields().get("visible"))
                && !Boolean.FALSE.equals(extraFields().get("approved"));
    }
}
