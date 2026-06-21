package com.digitalqueue.util;

public class QueueCalculator {

    private static final int
            AVERAGE_SERVICE_TIME = 5;

    public static int calculateWaitingTime(
            int queuePosition) {

        return queuePosition
                * AVERAGE_SERVICE_TIME;
    }
}