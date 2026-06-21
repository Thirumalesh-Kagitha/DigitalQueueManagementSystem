package com.digitalqueue.service.impl;

import com.digitalqueue.entity.Center;
import com.digitalqueue.entity.Token;
import com.digitalqueue.entity.User;
import com.digitalqueue.exception.ResourceNotFoundException;
import com.digitalqueue.repository.CenterRepository;
import com.digitalqueue.repository.TokenRepository;
import com.digitalqueue.repository.UserRepository;
import com.digitalqueue.service.NotificationService;
import com.digitalqueue.service.TokenService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TokenServiceImpl implements TokenService {

    private final TokenRepository tokenRepository;
    private final UserRepository userRepository;
    private final CenterRepository centerRepository;
    private final NotificationService notificationService;

    @Override
    public Token generateToken(Long userId, Long centerId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Center center = centerRepository.findById(centerId)
                .orElseThrow(() -> new ResourceNotFoundException("Center not found"));

        Long count = tokenRepository
                .countByCenterIdAndTokenDate(centerId, LocalDate.now());

        Token token = Token.builder()
                .tokenNumber(count.intValue() + 1)
                .queuePosition(count.intValue() + 1)
                .status("WAITING")
                .tokenDate(LocalDate.now())
                .user(user)
                .center(center)
                .build();

        Token saved = tokenRepository.save(token);

        notificationService.sendNotification(userId,
                "Token Generated",
                "Your token #" + saved.getTokenNumber() + " has been generated at " +
                center.getCenterName() + ". Queue position: " + saved.getQueuePosition());

        return saved;
    }

    @Override
    public Token callNextToken(Long tokenId) {

        Token token = tokenRepository.findById(tokenId)
                .orElseThrow(() -> new ResourceNotFoundException("Token not found"));

        token.setStatus("CALLED");
        Token saved = tokenRepository.save(token);

        notificationService.sendNotification(token.getUser().getId(),
                "Your Token is Called!",
                "Token #" + token.getTokenNumber() + " — please proceed to the counter.");

        return saved;
    }

    @Override
    public Token skipToken(Long tokenId) {

        Token token = tokenRepository.findById(tokenId)
                .orElseThrow(() -> new ResourceNotFoundException("Token not found"));

        token.setStatus("SKIPPED");
        Token saved = tokenRepository.save(token);

        notificationService.sendNotification(token.getUser().getId(),
                "Token Skipped",
                "Token #" + token.getTokenNumber() + " was skipped.");

        return saved;
    }

    @Override
    public Token completeToken(Long tokenId) {

        Token token = tokenRepository.findById(tokenId)
                .orElseThrow(() -> new ResourceNotFoundException("Token not found"));

        token.setStatus("COMPLETED");
        Token saved = tokenRepository.save(token);

        notificationService.sendNotification(token.getUser().getId(),
                "Token Completed",
                "Token #" + token.getTokenNumber() + " has been completed. Thank you!");

        return saved;
    }

    @Override
    public List<Token> getAllTokens() {
        return tokenRepository.findAll();
    }

    @Override
    public List<Token> getTokensByUser(Long userId) {
        return tokenRepository.findByUserId(userId);
    }

    @Override
    public List<Token> getTokensByCenter(Long centerId) {
        return tokenRepository.findByCenterId(centerId);
    }

    @Override
    public Token getTokenById(Long tokenId) {
        return tokenRepository.findById(tokenId)
                .orElseThrow(() -> new ResourceNotFoundException("Token not found"));
    }

    @Override
    public Token getToken(Long tokenId) {
        return getTokenById(tokenId);
    }
}
