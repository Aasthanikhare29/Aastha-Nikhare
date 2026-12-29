FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /build
COPY pom.xml .
RUN mvn -B -ntp dependency:go-offline
COPY src src
# CI runs the tests.
RUN mvn -B -ntp package -DskipTests \
 && java -Djarmode=tools -jar target/portfolio-backend-1.0.0.jar extract --destination app

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /build/app .

# Vercel sends requests to port 80. The small pool leaves room for several copies on Supabase's free plan.
ENV PORT=80 \
    SPRING_JPA_HIBERNATE_DDL_AUTO=none \
    SPRING_DATASOURCE_HIKARI_MAXIMUM_POOL_SIZE=3 \
    SPRING_DATASOURCE_HIKARI_MINIMUM_IDLE=0
EXPOSE 80
CMD ["java", "-XX:+UseSerialGC", "-XX:TieredStopAtLevel=1", "-XX:MaxRAMPercentage=60", "-jar", "portfolio-backend-1.0.0.jar"]
