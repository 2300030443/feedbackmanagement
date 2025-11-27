package com.example.feedback.controller;

import com.example.feedback.model.Feedback;
import com.example.feedback.service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @PostMapping
    public ResponseEntity<Feedback> create(@Valid @RequestBody Feedback feedback) {
        Feedback saved = feedbackService.createFeedback(feedback);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public List<Feedback> list(@RequestParam(required = false) String product,
                               @RequestParam(required = false) String category) {
        if (product != null && !product.isBlank()) {
            return feedbackService.listByProduct(product);
        }
        if (category != null && !category.isBlank()) {
            return feedbackService.listByCategory(category);
        }
        return feedbackService.listAll();
    }

    @GetMapping("/analytics/category-count")
    public Map<String, Long> categoryCount() {
        return feedbackService.countByCategory();
    }

    @GetMapping("/analytics/avg-rating-by-product")
    public Map<String, Double> avgRatingByProduct() {
        return feedbackService.averageRatingByProduct();
    }
}


