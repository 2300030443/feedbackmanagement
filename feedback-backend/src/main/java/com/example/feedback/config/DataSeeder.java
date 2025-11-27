package com.example.feedback.config;

import com.example.feedback.model.Product;
import com.example.feedback.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner seedProducts(ProductRepository productRepository) {
        return args -> {
            if (productRepository.count() == 0) {
                Product tv = new Product();
                tv.setName("TV");
                tv.setDescription("4K Smart Television");
                productRepository.save(tv);

                Product fridge = new Product();
                fridge.setName("Fridge");
                fridge.setDescription("Double-door refrigerator");
                productRepository.save(fridge);

                Product washer = new Product();
                washer.setName("Washing Machine");
                washer.setDescription("Front-load washer");
                productRepository.save(washer);
            }
        };
    }
}


