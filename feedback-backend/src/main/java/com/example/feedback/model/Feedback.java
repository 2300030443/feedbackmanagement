package com.example.feedback.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.OffsetDateTime;

@Entity
@Table(name = "feedback")
@Getter
@Setter
@NoArgsConstructor
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 100)
    private String product;

    @NotBlank
    @Size(max = 100)
    private String userName;

    @Email
    @Size(max = 150)
    private String userEmail;

    @Min(1)
    @Max(5)
    private int rating;

    @Size(max = 2000)
    private String comment;

    @Size(max = 50)
    private String category; // e.g., UX, Performance, Bug, Feature

    private OffsetDateTime createdAt = OffsetDateTime.now();
}


