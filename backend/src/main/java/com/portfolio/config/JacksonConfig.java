package com.portfolio.config;

import com.portfolio.util.jackson.LenientLocalDateDeserializer;
import org.springframework.boot.autoconfigure.jackson.Jackson2ObjectMapperBuilderCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class JacksonConfig {

    @Bean
    public Jackson2ObjectMapperBuilderCustomizer lenientDateCustomizer() {
        return builder -> builder.deserializers(new LenientLocalDateDeserializer());
    }
}
