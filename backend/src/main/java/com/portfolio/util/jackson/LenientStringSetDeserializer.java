package com.portfolio.util.jackson;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonToken;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import com.fasterxml.jackson.databind.JsonNode;

import java.io.IOException;
import java.util.Iterator;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;

public class LenientStringSetDeserializer extends JsonDeserializer<Set<String>> {

    @Override
    public Set<String> deserialize(JsonParser p, DeserializationContext ctxt) throws IOException {
        Set<String> out = new LinkedHashSet<>();
        JsonToken token = p.currentToken();
        if (token == JsonToken.START_ARRAY || token == JsonToken.START_OBJECT) {
            collect(p.readValueAsTree(), out);
        } else if (token == JsonToken.VALUE_STRING) {
            String raw = p.getText();
            if (raw != null && !raw.isBlank()) {
                for (String part : raw.split(",")) {
                    if (!part.isBlank()) {
                        out.add(part.trim());
                    }
                }
            }
        }
        return out;
    }

    private void collect(JsonNode node, Set<String> out) {
        if (node == null || node.isNull()) {
            return;
        }
        if (node.isTextual()) {
            if (!node.textValue().isBlank()) {
                out.add(node.textValue().trim());
            }
        } else if (node.isArray()) {
            for (JsonNode child : node) {
                collect(child, out);
            }
        } else if (node.isObject()) {
            if (node.hasNonNull("name")) {
                collect(node.get("name"), out);
            } else {
                Iterator<Map.Entry<String, JsonNode>> fields = node.fields();
                while (fields.hasNext()) {
                    collect(fields.next().getValue(), out);
                }
            }
        } else if (node.isNumber()) {
            out.add(node.asText());
        }
    }
}
