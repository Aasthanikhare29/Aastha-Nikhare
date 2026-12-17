package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.portfolio.entity.BlogTag;

import java.io.IOException;

public class BlogTagNameSerializer extends JsonSerializer<BlogTag> {

    @Override
    public void serialize(BlogTag value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        gen.writeString(value.getName());
    }
}
