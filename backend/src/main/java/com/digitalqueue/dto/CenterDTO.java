package com.digitalqueue.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalTime;

@Data
public class CenterDTO {

    private Long id;

    @NotBlank(message = "Center name is required")
    private String centerName;

    @NotBlank(message = "Center type is required")
    private String centerType;

    @NotBlank(message = "Address is required")
    private String address;

    private String contactNumber;

    private LocalTime openingTime;

    private LocalTime closingTime;

    @NotNull(message = "Max tokens per day is required")
    private Integer maxTokensPerDay;

    private String status;
}