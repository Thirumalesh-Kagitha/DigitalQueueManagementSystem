package com.digitalqueue.repository;

import com.digitalqueue.entity.Token;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TokenRepository
        extends JpaRepository<Token, Long> {

    List<Token> findByCenterId(Long centerId);

    List<Token> findByUserId(Long userId);

    Page<Token> findByUserId(Long userId, Pageable pageable);

    Long countByCenterIdAndTokenDate(
            Long centerId,
            LocalDate tokenDate);

    Long countByStatus(String status);

    Long countByTokenDate(LocalDate date);

    List<Token> findByCenterIdAndStatus(
            Long centerId,
            String status);

    List<Token> findByTokenDate(LocalDate date);
}