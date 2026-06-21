package com.digitalqueue.service;

import java.util.List;

import com.digitalqueue.entity.Token;

public interface TokenService {

Token generateToken(Long userId, Long centerId);

Token callNextToken(Long tokenId);

Token skipToken(Long tokenId);

Token completeToken(Long tokenId);

List<Token> getAllTokens();

List<Token> getTokensByUser(Long userId);

List<Token> getTokensByCenter(Long centerId);

Token getTokenById(Long tokenId);

Token getToken(Long tokenId);
}