package com.app.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.stereotype.Service;

import com.nimbusds.jose.jwk.JWK;
import com.nimbusds.jose.jwk.JWKSet;
import com.nimbusds.jose.jwk.RSAKey;
import com.nimbusds.jose.jwk.source.ImmutableJWKSet;

import java.security.interfaces.RSAPrivateKey;
import java.security.interfaces.RSAPublicKey;
import java.time.Duration;
import java.time.Instant;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class TokenService {

    private static final String REFRESH_TOKEN_PREFIX = "refresh_token:";

    private final JwtEncoder jwtEncoder;
    private final RedisTemplate<String, String> redisTemplate;

    @Value("${app.jwt.access-token-expiration}")
    private long accessTokenExpiration;

    @Value("${app.jwt.refresh-token-expiration}")
    private long refreshTokenExpiration;

    public TokenService(RSAPublicKey rsaPublicKey, RSAPrivateKey rsaPrivateKey,
                        RedisTemplate<String, String> redisTemplate) {
        this.redisTemplate = redisTemplate;

        JWK jwk = new RSAKey.Builder(rsaPublicKey).privateKey(rsaPrivateKey).build();
        this.jwtEncoder = new NimbusJwtEncoder(new ImmutableJWKSet<>(new JWKSet(jwk)));
    }

    /**
     * Create JWT Access Token signed with RSA Private Key.
     * Contains: sub (username), roles, iat, exp
     */
    public String createAccessToken(String username, Set<String> roles) {
        Instant now = Instant.now();
        Instant expiry = now.plusMillis(accessTokenExpiration);

        String rolesString = String.join(" ", roles);

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("secure-product-management")
                .issuedAt(now)
                .expiresAt(expiry)
                .subject(username)
                .claim("roles", rolesString)
                .build();

        return jwtEncoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();
    }

    /**
     * Create and store Refresh Token in Redis.
     * Refresh Token is an opaque UUID (not a JWT).
     */
    public String createRefreshToken(String username) {
        String tokenId = UUID.randomUUID().toString();
        String key = REFRESH_TOKEN_PREFIX + tokenId;

        redisTemplate.opsForValue().set(
                key,
                username,
                Duration.ofMillis(refreshTokenExpiration)
        );

        return tokenId;
    }

    /**
     * Validate refresh token exists in Redis and return associated username.
     */
    public String validateRefreshToken(String tokenId) {
        String key = REFRESH_TOKEN_PREFIX + tokenId;
        return redisTemplate.opsForValue().get(key);
    }

    /**
     * Rotate refresh token: delete old one, create new one.
     * This prevents token replay attacks.
     */
    public String rotateRefreshToken(String oldTokenId, String username) {
        deleteRefreshToken(oldTokenId);
        return createRefreshToken(username);
    }

    /**
     * Delete refresh token from Redis (used on logout).
     */
    public void deleteRefreshToken(String tokenId) {
        String key = REFRESH_TOKEN_PREFIX + tokenId;
        redisTemplate.delete(key);
    }

    public long getRefreshTokenExpirationSeconds() {
        return refreshTokenExpiration / 1000;
    }
}
