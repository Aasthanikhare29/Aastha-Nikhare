package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonToken;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.datatype.jsr310.deser.LocalDateDeserializer;

import java.io.IOException;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class LenientLocalDateDeserializer extends LocalDateDeserializer {

    private static final Pattern YEAR = Pattern.compile("\\d{4}");
    private static final Pattern YEAR_MONTH = Pattern.compile("^(\\d{4})-(\\d{1,2})$");

    @Override
    public LocalDate deserialize(JsonParser p, DeserializationContext ctxt) throws IOException {
        JsonToken token = p.currentToken();
        if (token == JsonToken.VALUE_NUMBER_INT) {
            return LocalDate.of(p.getIntValue(), 1, 1);
        }
        if (token == JsonToken.VALUE_STRING) {
            String raw = p.getText();
            if (raw == null || raw.isBlank()) {
                return null;
            }
            String value = raw.trim();
            String lower = value.toLowerCase();
            if (lower.equals("present") || lower.equals("current") || lower.equals("now") || lower.equals("-") || lower.equals("n/a")) {
                return null;
            }
            if (value.matches("\\d{4}")) {
                return LocalDate.of(Integer.parseInt(value), 1, 1);
            }
            Matcher ym = YEAR_MONTH.matcher(value);
            if (ym.matches()) {
                return YearMonth.of(Integer.parseInt(ym.group(1)), Integer.parseInt(ym.group(2))).atDay(1);
            }
            try {
                return super.deserialize(p, ctxt);
            } catch (Exception e) {
                Matcher year = YEAR.matcher(value);
                if (year.find()) {
                    return LocalDate.of(Integer.parseInt(year.group()), 1, 1);
                }
                return null;
            }
        }
        return super.deserialize(p, ctxt);
    }
}
