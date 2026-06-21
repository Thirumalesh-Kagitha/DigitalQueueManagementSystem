package com.digitalqueue.util;

import java.util.concurrent.atomic.AtomicInteger;

public class TokenGenerator {

    private static final AtomicInteger
            tokenCounter =
            new AtomicInteger(1000);

    public static int generateToken() {

        return tokenCounter.incrementAndGet();
    }
}