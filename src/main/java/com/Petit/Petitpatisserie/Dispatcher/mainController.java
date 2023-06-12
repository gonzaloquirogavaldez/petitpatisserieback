package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.Entity.Booking;
import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Entity.Promotions;
import com.Petit.Petitpatisserie.Services.BookingService;
import com.Petit.Petitpatisserie.Services.ProductsService;
import com.Petit.Petitpatisserie.Services.PromotionsService;
import java.util.Collections;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class mainController {

    @Autowired
    private ProductsService productsService;
    @Autowired
    private PromotionsService promotionsService;
    @Autowired
    private BookingService bookingService;

    @GetMapping("/")
    public String index(ModelMap modelMap){
        List<Products> productsList = productsService.viewAllProducts();
        List<Promotions> promotionsList = promotionsService.viewAllPromotions();
        Collections.reverse(productsList);
        
        modelMap.addAttribute("activeItem", "store");
        modelMap.addAttribute("products", productsList);
        modelMap.addAttribute("promotions", promotionsList);
        return "Store.html";
    }

    @GetMapping("/Bookings")
    public String bookings(ModelMap modelMap){
        modelMap.addAttribute("formBooking", new Booking());
        modelMap.addAttribute("activeItem", "bookings");
        return "bookings.html";
    }
    
    @PostMapping("/requestBookings")
    public String bookings(ModelMap modelMap,@ModelAttribute("formBooking") Booking booking){
        modelMap.addAttribute("activeItem", "bookings");
        if (!bookingService.searchByDni(booking.getDni())){
            bookingService.newBooking(booking);
            return "BookingResponse.html";
        } else {
            return "Store.html";
        }
        
        
    }
    
}
