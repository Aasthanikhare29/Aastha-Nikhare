package com.portfolio.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.dto.response.ApiResponse;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Slows down password guessing and contact form spam. Counts are kept in memory,
 * so each running copy of the server has its own.
 */
@Component
@RequiredArgsConstructor
public class RateLimitFilter extends OncePerRequestFilter {

    private static final Map<String, Integer> LIMITS = Map.of("/api/auth/login", 10, "/api/contact", 5);
    private static final long WINDOW = Duration.ofMinutes(10).toMillis();

    private record Count(long started, int used) {}

    private final Map<String, Count> counts = new ConcurrentHashMap<>();
    private final ObjectMapper json;

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !"POST".equals(request.getMethod()) || !LIMITS.containsKey(request.getRequestURI());
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        long now = System.currentTimeMillis();
        if (counts.size() > 10_000) counts.values().removeIf(count -> now - count.started() > WINDOW);

        String path = request.getRequestURI();
        Count count = counts.merge(path + " " + request.getRemoteAddr(), new Count(now, 1), (old, first) ->
                now - old.started() > WINDOW ? first : new Count(old.started(), old.used() + 1));

        if (count.used() <= LIMITS.get(path)) {
            chain.doFilter(request, response);
            return;
        }
        response.setStatus(429);
        response.setHeader("Retry-After", String.valueOf((count.started() + WINDOW - now) / 1000 + 1));
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding("UTF-8");
        json.writeValue(response.getWriter(), ApiResponse.error("Too many tries. Please wait a few minutes."));
    }
}
