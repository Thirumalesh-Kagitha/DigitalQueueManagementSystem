package com.digitalqueue.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.digitalqueue.entity.Token;
import com.digitalqueue.service.TokenService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/tokens")
@RequiredArgsConstructor
@CrossOrigin("*")
public class TokenController {

    private final TokenService tokenService;

    @PostMapping("/generate")
    public ResponseEntity<Token> generateToken(
            @RequestParam Long userId,
            @RequestParam Long centerId) {
        return ResponseEntity.ok(
                tokenService.generateToken(userId, centerId));
    }

    @GetMapping
    public ResponseEntity<List<Token>> getAllTokens() {
        return ResponseEntity.ok(tokenService.getAllTokens());
    }

    @GetMapping("/{tokenId}")
    public ResponseEntity<Token> getToken(
            @PathVariable Long tokenId) {
        return ResponseEntity.ok(tokenService.getToken(tokenId));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Token>> getTokensByUser(
            @PathVariable Long userId) {
        return ResponseEntity.ok(tokenService.getTokensByUser(userId));
    }

    @GetMapping("/center/{centerId}")
    public ResponseEntity<List<Token>> getTokensByCenter(
            @PathVariable Long centerId) {
        return ResponseEntity.ok(tokenService.getTokensByCenter(centerId));
    }

    @PutMapping("/call/{tokenId}")
    public ResponseEntity<Token> callToken(
            @PathVariable Long tokenId) {
        return ResponseEntity.ok(tokenService.callNextToken(tokenId));
    }

    @PutMapping("/skip/{tokenId}")
    public ResponseEntity<Token> skipToken(
            @PathVariable Long tokenId) {
        return ResponseEntity.ok(tokenService.skipToken(tokenId));
    }

    @PutMapping("/complete/{tokenId}")
    public ResponseEntity<Token> completeToken(
            @PathVariable Long tokenId) {
        return ResponseEntity.ok(tokenService.completeToken(tokenId));
    }
}