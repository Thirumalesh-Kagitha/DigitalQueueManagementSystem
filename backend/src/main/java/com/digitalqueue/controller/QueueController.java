package com.digitalqueue.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.digitalqueue.entity.Queue;
import com.digitalqueue.service.QueueService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/queues")
@RequiredArgsConstructor
@CrossOrigin("*")
public class QueueController {

    private final QueueService queueService;

    @PostMapping
    public ResponseEntity<Queue>
    createQueue(
            @RequestBody Queue queue) {

        return ResponseEntity.ok(
                queueService.createQueue(queue));
    }

    @GetMapping
    public ResponseEntity<List<Queue>>
    getAllQueues() {

        return ResponseEntity.ok(
                queueService.getAllQueues());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Queue>
    getQueue(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                queueService.getQueue(id));
    }

    @PutMapping("/next/{queueId}")
    public ResponseEntity<Queue>
    callNextToken(
            @PathVariable Long queueId) {

        return ResponseEntity.ok(
                queueService.callNextToken(queueId));
    }

    @PutMapping("/pause/{queueId}")
    public ResponseEntity<Queue>
    pauseQueue(
            @PathVariable Long queueId) {

        return ResponseEntity.ok(
                queueService.pauseQueue(queueId));
    }

    @PutMapping("/resume/{queueId}")
    public ResponseEntity<Queue>
    resumeQueue(
            @PathVariable Long queueId) {

        return ResponseEntity.ok(
                queueService.resumeQueue(queueId));
    }
}