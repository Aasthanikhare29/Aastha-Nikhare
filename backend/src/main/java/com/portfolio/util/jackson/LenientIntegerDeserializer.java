package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonToken;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;

import java.io.IOException;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class LenientIntegerDeserializer extends JsonDeserializer<Integer> {

    private static final Pattern NUMBER = Pattern.compile("-?\\d+");

    @Override
    public Integer deserialize(JsonParser p, DeserializationContext ctxt) throws IOException {
        JsonToken token = p.currentToken();
        if (token == JsonToken.VALUE_NUMBER_INT) {
            return p.getIntValue();
        }
        if (token == JsonToken.VALUE_NUMBER_FLOAT) {
            return p.getIntValue();
        }
        if (token == JsonToken.VALUE_STRING) {
            String raw = p.getText();
            if (raw == null || raw.isBlank()) {
                return null;
            }
            Matcher matcher = NUMBER.matcher(raw.trim());
            if (matcher.find()) {
                try {
                    return Integer.parseInt(matcher.group());
                } catch (NumberFormatException e) {
                    return null;
                }
            }
            return null;
        }
        return null;
    }
}
