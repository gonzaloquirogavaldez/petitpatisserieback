package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.DTO.ProductsDTO;
import com.Petit.Petitpatisserie.Entity.Category;
import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Repositories.ProductsRepo;
import jakarta.transaction.Transactional;
import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProductsService {

    @Autowired
    private ProductsRepo productsPersistence;
    @Autowired
    private CategoryService categoryService;
    
    public List<Products> viewAllProducts() {
        return productsPersistence.findAll();
    }
    
    public Products viewById(UUID id){
        Optional<Products> responseProducts = productsPersistence.findById(id);
        
        if (responseProducts.isPresent()){
            return responseProducts.get();
        }
        return null;
    }
    
    public ArrayList<Products> findByCategory(Category category){
        return productsPersistence.findByCategory(category);
    }

    @Transactional
    public void insertNewProduct(Products newProduct) {
        productsPersistence.save(newProduct);
    }
    
    @Transactional
    public String insertNewProduct(ProductsDTO newProducts) throws Exception{
        //Validate inputs
        if (newProducts == null){
            return ("El producto no puede ser nulo");
        }
        if (newProducts.getTitle() == null || newProducts.getEphitet() == null || newProducts.getImgDirectory() == null ||
                newProducts.getPrize() == null || newProducts.getStock() == null || newProducts.getIsPromotion() == null ||
                newProducts.getFavorite()== null || newProducts.getStars() == null || newProducts.getOrigins() == null || 
                newProducts.getSize() == null || newProducts.getCookTime() == null || newProducts.getCategory() == null ||
                newProducts.getCategory().isEmpty())
        {
            return("Todos los campos son obligatorios y deben contener sus respectivo datos.");
        }
        ArrayList<UUID> auxList = new ArrayList<>(newProducts.getCategory());
        ArrayList<Category> categoryList = new ArrayList<>();
        for (UUID auxCategory : auxList){
            Optional<Category> responseCategory = categoryService.findById(auxCategory);
            if (responseCategory.isEmpty()){
                return("El Id de categoria no corresponde a una categoria creada.");
            } else {
                categoryList.add(responseCategory.get());
            }
        }
        
        Products auxProduct = new Products(
            newProducts.getTitle(), newProducts.getEphitet(), newProducts.getImgDirectory(), 
            newProducts.getPrize(), newProducts.getStock(), newProducts.getIsPromotion(), 
            newProducts.getFavorite(), newProducts.getStars(), newProducts.getOrigins(), newProducts.getSize(),
            newProducts.getCookTime(), newProducts.getType(), newProducts.getSubType(), categoryList
        );
        productsPersistence.save(auxProduct);
        return ("Producto creado correctamente");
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
    public boolean updateProduct(ProductsDTO updateProduct,UUID id){
        try {
            Optional<Products> responseProduct = productsPersistence.findById(id);
            if (responseProduct.isEmpty()){
                return false;
            }
            Products auxProduct = productsPersistence.findById(id).get();
            auxProduct.setId(id);
            if (updateProduct.getTitle() != null){
                auxProduct.setTitle(updateProduct.getTitle());
            }
            if (updateProduct.getStock() != null){
                auxProduct.setStock(updateProduct.getStock());
            }
            if (updateProduct.getCategory() != null){
                ArrayList<UUID> auxList = new ArrayList<>(updateProduct.getCategory());
                ArrayList<Category> categoryList = new ArrayList<>();
                for (UUID auxCategory : auxList){
                    Optional<Category> responseCategory = categoryService.findById(auxCategory);
                    if (responseCategory.isEmpty()){
                        return(false);
                    } else {
                        categoryList.add(responseCategory.get());
                    }
        }
                auxProduct.setCategory(categoryList);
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
    
    public ArrayList<Products> viewByFilter(UUID id) throws Exception{
        try {
            Optional<Category> categoryResponse = categoryService.findById(id);
            if (categoryResponse.isEmpty()){
                throw new Exception("No existe esa categoria");
            }
            ArrayList<Products> auxList = productsPersistence.findByCategory(categoryResponse.get());
            if (!auxList.isEmpty()){
                return auxList;
            }
            throw new Exception("No existen productos con esa categoria");
        } catch (Exception e){
            throw e;
        }
    }
}
