package com.digitalqueue.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalTime;

@Entity
@Table(name = "centers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Center {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String centerName;

    @Enumerated(EnumType.STRING)
    private DomainType domainType;

    private String centerType;

    private String address;

    private String city;

    private String state;

    private String contactNumber;

    private String description;

    private LocalTime openingTime;

    private LocalTime closingTime;

    private Integer maxTokensPerDay;

    private String status;
}