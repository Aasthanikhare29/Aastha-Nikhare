package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.portfolio.entity.ProjectGalleryImage;

import java.io.IOException;

public class ProjectGalleryImageUrlSerializer extends JsonSerializer<ProjectGalleryImage> {

    @Override
    public void serialize(ProjectGalleryImage value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        gen.writeString(value.getUrl());
    }
}
