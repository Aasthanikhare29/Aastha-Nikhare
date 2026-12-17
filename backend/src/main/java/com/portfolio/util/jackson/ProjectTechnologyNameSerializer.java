package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.portfolio.entity.ProjectTechnology;

import java.io.IOException;

public class ProjectTechnologyNameSerializer extends JsonSerializer<ProjectTechnology> {

    @Override
    public void serialize(ProjectTechnology value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        gen.writeString(value.getName());
    }
}
