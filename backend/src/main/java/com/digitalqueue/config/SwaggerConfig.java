package com.digitalqueue.config;

import io.swagger.v3.oas.models.OpenAPI;

import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {

        return new OpenAPI()
                .info(
                        new Info()
                                .title(
                                        "Digital Queue Management API")
                                .version("1.0")
                                .description(
                                        "API Documentation for Digital Queue Management System")
                                .contact(
                                        new Contact()
                                                .name(
                                                        "Digital Queue Team")
                                                .email(
                                                        "support@digitalqueue.com")));
    }
}