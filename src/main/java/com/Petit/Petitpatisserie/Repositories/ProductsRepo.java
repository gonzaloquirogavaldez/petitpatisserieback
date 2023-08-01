package com.Petit.Petitpatisserie.Repositories;

import com.Petit.Petitpatisserie.Entity.Category;
import com.Petit.Petitpatisserie.Entity.Products;
import java.util.ArrayList;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductsRepo extends JpaRepository<Products, UUID> {
    
    public ArrayList<Products> findByCategory(Category category);
}
