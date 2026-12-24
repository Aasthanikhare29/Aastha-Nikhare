package com.portfolio.dto.request;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

/** Collects the listed form fields that have no column of their own. Other unknown fields are ignored. */
public abstract class ExtraFieldsRequest {

    @JsonIgnore
    private final Map<String, Object> extra = new LinkedHashMap<>();

    protected abstract Set<String> extraNames();

    @JsonAnySetter
    public void putExtra(String name, Object value) {
        if (extraNames().contains(name)) extra.put(name, value);
    }

    public Map<String, Object> extraFields() {
        return extra;
    }
}
