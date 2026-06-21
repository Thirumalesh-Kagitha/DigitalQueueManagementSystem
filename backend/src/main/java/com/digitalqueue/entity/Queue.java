package com.digitalqueue.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "queues")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Queue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String queueName;

    private Integer currentToken;

    private String status;

    @ManyToOne
    @JoinColumn(name = "center_id")
    private Center center;
}
