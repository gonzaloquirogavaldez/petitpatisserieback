package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.DTO.BookingDTO;
import com.Petit.Petitpatisserie.DTO.UserDTO;
import com.Petit.Petitpatisserie.Entity.Booking;
import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Services.BookingService;
import com.Petit.Petitpatisserie.Services.ProductsService;
import com.Petit.Petitpatisserie.Services.PromotionsService;
import com.Petit.Petitpatisserie.Services.UserService;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class mainController {

    @Autowired
    private ProductsService productsService;
    @Autowired
    private PromotionsService promotionsService;
    @Autowired
    private BookingService bookingService;
    @Autowired
    private UserService userService;
    
    @GetMapping("/products/viewAll")
    public List<Products> index(){
        List<Products> responseProducts = productsService.viewAllProducts();
        return responseProducts; 
    }
    
    @GetMapping("/products/delete")
    public ResponseEntity<Object> productsDelete(@RequestParam("id") UUID id){
        Map<String, Boolean> dataResponse = new HashMap<>();
        dataResponse.put("productDeleted", productsService.deleteProduct(id));
        return new ResponseEntity<>(dataResponse, HttpStatus.OK);
    }
    
    @GetMapping("/products/insert")
    public ResponseEntity<Object> productsInsert(@RequestParam("amount") int amount,
                                @RequestParam("prize") int prize,
                                @RequestParam("category") String category,
                                @RequestParam("ephitet") String ephitet,
                                @RequestParam("img_directory") String img_directory,
                                @RequestParam("ref") String ref,
                                @RequestParam("title") String title){
        
        Map<String, Boolean> dataResponse = new HashMap<>();
        dataResponse.put("productInsert", productsService.insertNewProduct(amount, prize, category, ephitet, img_directory, ref, title));
        return new ResponseEntity<>(dataResponse, HttpStatus.OK);
    }
}