package com.Petit.Petitpatisserie.Repositories;

import com.Petit.Petitpatisserie.Entity.Products;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductsRepo extends JpaRepository<Products, UUID> {
    
    @Query("SELECT p FROM Products p WHERE p.category = 'cake'")
    public List viewAllCakes();
}
