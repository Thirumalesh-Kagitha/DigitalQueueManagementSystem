package com.digitalqueue.repository;

import com.digitalqueue.entity.Center;
import com.digitalqueue.entity.DomainType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CenterRepository extends JpaRepository<Center, Long> {

    List<Center> findByStatus(String status);

    List<Center> findByDomainType(DomainType domainType);

    @Query("SELECT c FROM Center c WHERE " +
           "(:domain IS NULL OR c.domainType = :domain) AND " +
           "(:keyword IS NULL OR LOWER(c.centerName) LIKE LOWER(CONCAT('%',:keyword,'%')) " +
           "OR LOWER(c.address) LIKE LOWER(CONCAT('%',:keyword,'%')) " +
           "OR LOWER(c.city) LIKE LOWER(CONCAT('%',:keyword,'%')))")
    List<Center> searchCenters(
            @Param("domain") DomainType domain,
            @Param("keyword") String keyword);

    @Query("SELECT c FROM Center c WHERE " +
           "(:keyword IS NULL OR LOWER(c.centerName) LIKE LOWER(CONCAT('%',:keyword,'%')) " +
           "OR LOWER(c.centerType) LIKE LOWER(CONCAT('%',:keyword,'%')) " +
           "OR LOWER(c.address) LIKE LOWER(CONCAT('%',:keyword,'%')))")
    Page<Center> searchCenters(
            @Param("keyword") String keyword,
            Pageable pageable);
}
