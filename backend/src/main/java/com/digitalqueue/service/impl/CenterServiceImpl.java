package com.digitalqueue.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.digitalqueue.entity.Center;
import com.digitalqueue.repository.CenterRepository;
import com.digitalqueue.service.CenterService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CenterServiceImpl implements CenterService {

    private final CenterRepository centerRepository;

    @Override
    public Center createCenter(Center center) {

        return centerRepository.save(center);
    }

    @Override
    public List<Center> getAllCenters() {

        return centerRepository.findAll();
    }

    @Override
    public List<Center> getCenters(String domain, String keyword) {

        return centerRepository.findAll().stream()
                .filter(c -> domain == null || domain.isBlank() ||
                        (c.getCenterType() != null && c.getCenterType().equalsIgnoreCase(domain)))
                .filter(c -> keyword == null || keyword.isBlank() ||
                        (c.getCenterName() != null && c.getCenterName().toLowerCase().contains(keyword.toLowerCase())))
                .toList();
    }

    @Override
    public Center getCenter(Long id) {

        return centerRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Center not found"));
    }

    @Override
    public Center updateCenter(
            Long id,
            Center center) {

        Center existing = getCenter(id);

        existing.setCenterName(center.getCenterName());
        existing.setCenterType(center.getCenterType());
        existing.setAddress(center.getAddress());
        existing.setContactNumber(center.getContactNumber());
        existing.setMaxTokensPerDay(center.getMaxTokensPerDay());
        existing.setStatus(center.getStatus());

        return centerRepository.save(existing);
    }

    @Override
    public void deleteCenter(Long id) {

        centerRepository.deleteById(id);
    }
}