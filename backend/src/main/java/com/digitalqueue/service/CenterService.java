package com.digitalqueue.service;

import com.digitalqueue.entity.Center;

import java.util.List;

public interface CenterService {

    Center createCenter(Center center);

    List<Center> getAllCenters();

    List<Center> getCenters(String domain, String keyword);

    Center getCenter(Long id);

    Center updateCenter(Long id, Center center);

    void deleteCenter(Long id);
}