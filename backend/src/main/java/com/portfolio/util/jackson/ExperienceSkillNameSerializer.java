package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.portfolio.entity.ExperienceSkill;

import java.io.IOException;

public class ExperienceSkillNameSerializer extends JsonSerializer<ExperienceSkill> {

    @Override
    public void serialize(ExperienceSkill value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        gen.writeString(value.getName());
    }
}
