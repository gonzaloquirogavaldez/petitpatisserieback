package com.Petit.Petitpatisserie.Repositories;

import com.Petit.Petitpatisserie.Entity.Category;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepo extends JpaRepository<Category, UUID>{
    
    @Query("SELECT c FROM Category c WHERE c.name = :name")
    public Optional<Category> findByName(@Param("name") String name);
    
}
