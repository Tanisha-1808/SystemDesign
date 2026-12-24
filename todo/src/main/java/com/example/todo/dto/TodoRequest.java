package com.example.todo.dto;
import jakarta.validation.constraints.NotBlank;

public record TodoRequest(
    @NotBlank String title,
    String description,
    Boolean completed
) {
    
}
