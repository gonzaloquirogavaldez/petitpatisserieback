package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Repositories.ProductsRepo;
import jakarta.transaction.Transactional;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProductsService {

    @Autowired
    private ProductsRepo productsPersistence;
    
    public List<Products> viewAllProducts() {
        return productsPersistence.findAll();
    }

    @Transactional
    public void insertNewProduct(Products products) {
        productsPersistence.save(products);
    }
    
    @Transactional
    public boolean insertNewProduct(int amount, int prize, String category, String ephitet, String img_directory, String ref,String title){
        try {
            Products auxProduct = new Products(title, ephitet, category, ref, img_directory, prize, amount);
            productsPersistence.save(auxProduct);
            return true;
        } catch (Exception e){
            throw e;
        }
    }
    
    @Transactional
    public boolean deleteProduct(UUID id){
        try {
            Optional<Products> existProduct = productsPersistence.findById(id);
            if (existProduct.isPresent()){
                productsPersistence.deleteById(id);
                return true;
            } else {
                return false;
            }
        } catch(Exception e){
            throw e;
        }
    }
}
