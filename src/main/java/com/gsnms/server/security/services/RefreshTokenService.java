package com.gsnms.server.security.services;

import com.gsnms.server.entity.RefreshTokenEntity;
import com.gsnms.server.exception.TokenRefreshException;
import com.gsnms.server.repository.RefreshTokenRepository;
import com.gsnms.server.repository.UsersRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

@Service
public class RefreshTokenService {

  @Value("${gsnms.app.jwtRefreshExpirationMs}")
  private Long refreshTokenDurationMs;

  @Autowired
  private RefreshTokenRepository refreshTokenRepository;

  @Autowired
  private UsersRepository userRepository;

  public Optional<RefreshTokenEntity> findByToken(String token) {
    return refreshTokenRepository.findByToken(token);
  }

  public RefreshTokenEntity createRefreshToken(String userId) {
    RefreshTokenEntity refreshToken = new RefreshTokenEntity();

    refreshToken.setUser(userRepository.findById(userId).get());
    refreshToken.setExpiryDate(Instant.now().plusMillis(refreshTokenDurationMs));
    refreshToken.setToken(UUID.randomUUID().toString());

    refreshToken = refreshTokenRepository.save(refreshToken);
    return refreshToken;
  }

  public RefreshTokenEntity verifyExpiration(RefreshTokenEntity token) {
    if (token.getExpiryDate().compareTo(Instant.now()) < 0) {
      refreshTokenRepository.delete(token);
      throw new TokenRefreshException(token.getToken(), "Refresh token was expired. Please make a new signin request");
    }

    return token;
  }

  @Transactional
  public int deleteByUserId(String userId) {
    return refreshTokenRepository.deleteByUser(userRepository.findById(userId).get());
  }
  
  @Transactional
  public int deleteByToken(String token) {
    return refreshTokenRepository.deleteByToken(token);
  }
}
