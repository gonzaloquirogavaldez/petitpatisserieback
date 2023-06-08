package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Repositories.ProductsRepo;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProductsService {

    @Autowired
    private ProductsRepo productsPersistence;
    
    public List<Products> viewAllProducts() {
        return productsPersistence.viewAllCakes();
    }
    
}
