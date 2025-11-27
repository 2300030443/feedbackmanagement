package com.example.feedback.service;

import com.example.feedback.model.Feedback;
import com.example.feedback.repository.FeedbackRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    public Feedback createFeedback(Feedback feedback) {
        return feedbackRepository.save(feedback);
    }

    public List<Feedback> listAll() {
        return feedbackRepository.findAll();
    }

    public List<Feedback> listByProduct(String product) {
        return feedbackRepository.findByProductIgnoreCase(product);
    }

    public List<Feedback> listByCategory(String category) {
        return feedbackRepository.findByCategoryIgnoreCase(category);
    }

    public Map<String, Long> countByCategory() {
        Map<String, Long> result = new HashMap<>();
        for (Object[] row : feedbackRepository.countByCategory()) {
            result.put((String) row[0], (Long) row[1]);
        }
        return result;
    }

    public Map<String, Double> averageRatingByProduct() {
        Map<String, Double> result = new HashMap<>();
        for (Object[] row : feedbackRepository.averageRatingByProduct()) {
            result.put((String) row[0], (Double) row[1]);
        }
        return result;
    }
}


