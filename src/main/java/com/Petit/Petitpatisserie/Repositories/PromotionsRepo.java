
package com.Petit.Petitpatisserie.Repositories;

import com.Petit.Petitpatisserie.Entity.Promotions;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PromotionsRepo extends JpaRepository<Promotions, UUID> {
    
    
}
