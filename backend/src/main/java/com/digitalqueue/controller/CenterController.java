package com.digitalqueue.controller;

import com.digitalqueue.entity.Center;
import com.digitalqueue.entity.DomainType;
import com.digitalqueue.service.CenterService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/centers")
@RequiredArgsConstructor
@CrossOrigin("*")
public class CenterController {

    private final CenterService centerService;

    @GetMapping("/domains")
    public ResponseEntity<List<Map<String, String>>> getDomains() {
        List<Map<String, String>> domains = Arrays.stream(DomainType.values())
                .map(d -> Map.of(
                        "key",         d.name(),
                        "displayName", d.getDisplayName(),
                        "icon",        d.getIcon(),
                        "services",    d.getServices()
                ))
                .collect(Collectors.toList());
        return ResponseEntity.ok(domains);
    }

    @PostMapping
    public ResponseEntity<Center> createCenter(
            @RequestBody Center center) {
        return ResponseEntity.ok(centerService.createCenter(center));
    }

    @GetMapping
    public ResponseEntity<List<Center>> getAllCenters(
            @RequestParam(required = false) String domain,
            @RequestParam(required = false) String keyword) {
        return ResponseEntity.ok(centerService.getCenters(domain, keyword));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Center> getCenter(
            @PathVariable Long id) {
        return ResponseEntity.ok(centerService.getCenter(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Center> updateCenter(
            @PathVariable Long id,
            @RequestBody Center center) {
        return ResponseEntity.ok(centerService.updateCenter(id, center));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCenter(
            @PathVariable Long id) {
        centerService.deleteCenter(id);
        return ResponseEntity.ok("Center Deleted Successfully");
    }
}