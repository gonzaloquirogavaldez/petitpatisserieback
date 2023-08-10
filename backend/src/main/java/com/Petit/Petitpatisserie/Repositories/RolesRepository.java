package com.Petit.Petitpatisserie.Repositories;

import com.Petit.Petitpatisserie.Entity.Roles;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RolesRepository extends JpaRepository<Roles, UUID> {
    
    
}
