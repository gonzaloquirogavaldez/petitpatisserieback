package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Entity.Promotions;
import com.Petit.Petitpatisserie.Services.ProductsService;
import com.Petit.Petitpatisserie.Services.PromotionsService;
import java.util.Collections;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class mainController {

    @Autowired
    private ProductsService productsService;
    @Autowired
    private PromotionsService promotionsService;

    @GetMapping("/")
    public String index(ModelMap modelMap){
        List<Products> productsList = productsService.viewAllProducts();
        List<Promotions> promotionsList = promotionsService.viewAllPromotions();
        Collections.reverse(productsList);
        
        modelMap.addAttribute("activeItem", "store");
        modelMap.addAttribute("products", productsList);
        modelMap.addAttribute("promotions", promotionsList);
        return "index.html";
    }

    @GetMapping("/Bookings")
    public String bookings(ModelMap modelMap){
        modelMap.addAttribute("activeItem", "bookings");
        return "bookings.html";
    }
    
}
