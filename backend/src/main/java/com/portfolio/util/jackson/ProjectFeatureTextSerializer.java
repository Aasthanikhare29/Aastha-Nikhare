package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.portfolio.entity.ProjectFeature;

import java.io.IOException;

public class ProjectFeatureTextSerializer extends JsonSerializer<ProjectFeature> {

    @Override
    public void serialize(ProjectFeature value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        gen.writeString(value.getFeature());
    }
}
