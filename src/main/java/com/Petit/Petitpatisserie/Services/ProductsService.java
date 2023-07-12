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
    public void insertNewProduct(Products newProduct) {
        productsPersistence.save(newProduct);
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
    
    @Transactional
    public boolean updateProduct(Products updateProduct){
        try {
            Optional<Products> responseProduct = productsPersistence.findById(updateProduct.getId());
            if (responseProduct.isEmpty()){
                return false;
            }
            Products auxProduct = productsPersistence.findById(updateProduct.getId()).get();
            auxProduct.setId(updateProduct.getId());
            if (updateProduct.getTitle() != null){
                auxProduct.setTitle(updateProduct.getTitle());
            }
            if (updateProduct.getStock() != null){
                auxProduct.setStock(updateProduct.getStock());
            }
            if (updateProduct.getCategory() != null){
                auxProduct.setCategory(updateProduct.getCategory());
            }
            if (updateProduct.getEphitet() != null){
                auxProduct.setEphitet(updateProduct.getEphitet());
            }
            if (updateProduct.getImgDirectory() != null){
                auxProduct.setImgDirectory(updateProduct.getImgDirectory());
            }
            if (updateProduct.getPrize() != null){
                auxProduct.setPrize(updateProduct.getPrize());
            }

            productsPersistence.save(auxProduct);
            return true;
        } catch (Exception e){
            throw e;
        }
    }
    
    
}
