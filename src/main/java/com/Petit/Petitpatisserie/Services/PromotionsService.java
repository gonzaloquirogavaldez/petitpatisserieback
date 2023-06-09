
package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.Repositories.PromotionsRepo;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PromotionsService {
    
    @Autowired
    private PromotionsRepo promotionsRepo;
    
    public List viewAllPromotions(){
        return promotionsRepo.findAll();
    }
            
            
}

