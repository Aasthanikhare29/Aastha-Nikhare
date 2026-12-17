package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.portfolio.entity.CaseStudyGalleryImage;

import java.io.IOException;

public class CaseStudyImageUrlSerializer extends JsonSerializer<CaseStudyGalleryImage> {

    @Override
    public void serialize(CaseStudyGalleryImage value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        gen.writeString(value.getUrl());
    }
}
