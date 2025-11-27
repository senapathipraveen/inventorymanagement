package com.example.demo.service;

import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository repo;

    public List<Product> getAll() {
        return repo.findAll();
    }

    public Product save(Product product) {
        return repo.save(product);
    }

    public Product update(Long id, Product newData) {
        return repo.findById(id).map(product -> {
            product.setName(newData.getName());
            product.setPrice(newData.getPrice());
            product.setQuantity(newData.getQuantity()); // IMPORTANT
            return repo.save(product);
        }).orElse(null);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }


}
