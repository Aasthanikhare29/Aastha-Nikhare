package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;

import java.io.IOException;
import java.time.LocalDate;

public class YearLocalDateSerializer extends JsonSerializer<LocalDate> {

    @Override
    public void serialize(LocalDate value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        if (value.getMonthValue() == 1 && value.getDayOfMonth() == 1) {
            gen.writeString(String.valueOf(value.getYear()));
        } else {
            gen.writeString(value.toString());
        }
    }
}
