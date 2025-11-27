package com.example.feedback.repository;

import com.example.feedback.model.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByProductIgnoreCase(String product);
    List<Feedback> findByCategoryIgnoreCase(String category);

    @Query("select f.category as category, count(f) as count from Feedback f group by f.category")
    List<Object[]> countByCategory();

    @Query("select f.product as product, avg(f.rating) as avgRating from Feedback f group by f.product")
    List<Object[]> averageRatingByProduct();
}


