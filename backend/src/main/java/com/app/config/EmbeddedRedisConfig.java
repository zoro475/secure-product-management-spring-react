package com.app.config;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;
import redis.embedded.RedisServer;

import java.io.IOException;

/**
 * Embedded Redis server for development/demo purposes.
 * This eliminates the need to install Redis separately.
 * Disable by setting app.embedded-redis.enabled=false in application.yml
 */
@Configuration
@ConditionalOnProperty(name = "app.embedded-redis.enabled", havingValue = "true", matchIfMissing = false)
public class EmbeddedRedisConfig {

    @Value("${spring.data.redis.port:6379}")
    private int redisPort;

    private RedisServer redisServer;

    @PostConstruct
    public void startRedis() {
        try {
            redisServer = new RedisServer(redisPort);
            redisServer.start();
            System.out.println("✅ Embedded Redis started on port " + redisPort);
        } catch (Exception e) {
            System.out.println("⚠️ Could not start embedded Redis (port " + redisPort + " may be in use): " + e.getMessage());
        }
    }

    @PreDestroy
    public void stopRedis() {
        if (redisServer != null && redisServer.isActive()) {
            try {
                redisServer.stop();
                System.out.println("🛑 Embedded Redis stopped");
            } catch (Exception e) {
                System.out.println("⚠️ Error stopping embedded Redis: " + e.getMessage());
            }
        }
    }
}
