package com.digitalqueue.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.digitalqueue.entity.Queue;
import com.digitalqueue.repository.QueueRepository;
import com.digitalqueue.service.QueueService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class QueueServiceImpl
        implements QueueService {

    private final QueueRepository queueRepository;

    @Override
    public Queue createQueue(Queue queue) {

        queue.setCurrentToken(0);
        queue.setStatus("ACTIVE");

        return queueRepository.save(queue);
    }

    @Override
    public List<Queue> getAllQueues() {

        return queueRepository.findAll();
    }

    @Override
    public Queue getQueue(Long id) {

        return queueRepository.findById(id)
                .orElseThrow();
    }

    @Override
    public Queue callNextToken(Long queueId) {

        Queue queue = getQueue(queueId);

        queue.setCurrentToken(
                queue.getCurrentToken() + 1);

        return queueRepository.save(queue);
    }

    @Override
    public Queue pauseQueue(Long queueId) {

        Queue queue = getQueue(queueId);

        queue.setStatus("PAUSED");

        return queueRepository.save(queue);
    }

    @Override
    public Queue resumeQueue(Long queueId) {

        Queue queue = getQueue(queueId);

        queue.setStatus("ACTIVE");

        return queueRepository.save(queue);
    }
}