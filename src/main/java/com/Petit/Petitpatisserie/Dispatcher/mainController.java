package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Services.ProductsService;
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

    @GetMapping("/")
    public String index(ModelMap modelMap){
        List<Products> auxList = productsService.viewAllProducts();
        Collections.reverse(auxList);
        modelMap.addAttribute("products", auxList);
        return "index.html";
    }
    
    
}
