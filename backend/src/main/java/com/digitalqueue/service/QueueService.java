package com.digitalqueue.service;

import java.util.List;

import com.digitalqueue.entity.Queue;

public interface QueueService {

    Queue createQueue(Queue queue);

    List<Queue> getAllQueues();

    Queue getQueue(Long id);

    Queue callNextToken(Long queueId);

    Queue pauseQueue(Long queueId);

    Queue resumeQueue(Long queueId);
}