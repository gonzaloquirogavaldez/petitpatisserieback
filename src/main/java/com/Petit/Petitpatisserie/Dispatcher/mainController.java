package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.DTO.BookingDTO;
import com.Petit.Petitpatisserie.DTO.UserDTO;
import com.Petit.Petitpatisserie.Entity.Booking;
import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Entity.Promotions;
import com.Petit.Petitpatisserie.Services.BookingService;
import com.Petit.Petitpatisserie.Services.ProductsService;
import com.Petit.Petitpatisserie.Services.PromotionsService;
import com.Petit.Petitpatisserie.Services.UserService;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Collections;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

@Controller
public class mainController {

    @Autowired
    private ProductsService productsService;
    @Autowired
    private PromotionsService promotionsService;
    @Autowired
    private BookingService bookingService;
    @Autowired
    private UserService userService;

    private static final String UPLOAD_DIRECTORY_IMG_PRODUCTS = System.getProperty("user.dir") + "\\src\\main\\resources\\static\\recipesImg";
    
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
    public String bookings(ModelMap modelMap,@ModelAttribute("formBooking") BookingDTO bookingDTO){
        try {
            modelMap.addAttribute("activeItem", "bookings");
            if (!bookingService.searchByDni(bookingDTO.getDni())){
                bookingService.newBooking(bookingDTO);
                return "redirect:/Bookings";
            } else {
                return "Store.html";
            }
        } catch (Exception e){
            throw e;
        }
    }
    
    @GetMapping("/adminTools")
    public String adminTools(ModelMap modelMap){
        modelMap.addAttribute("products", new Products());
        return "adminTools.html";
    }
    
    
    @PostMapping("/sendAdminData")
    public String loadAdminData(@ModelAttribute("products") Products products ,
            @RequestParam("image") MultipartFile image) throws IOException{
        try {
            // Image Load
            StringBuilder fileNames = new StringBuilder();
            Path newPathImage = Paths.get(UPLOAD_DIRECTORY_IMG_PRODUCTS, image.getOriginalFilename());
            fileNames.append(image.getOriginalFilename());
            Files.write(newPathImage, image.getBytes());
            
            products.setImgDirectory(image.getOriginalFilename());
            productsService.insertNewProduct(products);
            return "redirect:/adminTools";
        } catch (IOException e ){
            throw e;
        }
    }
    
    @GetMapping("/Contact")
    public String contactUs(ModelMap modelMap){
        modelMap.addAttribute("activeItem", "contact");
        return "Contact.html";
    }
    
    @GetMapping("/error")
    public String error(){
        return "error.html";
    }
    
    @GetMapping("/user/login")
    public String login(){
        return "login.html";
    }
    
    @PostMapping("/user/logout")
    public String logout(){
        return "redirect:/login?logout='true'";
    }
    
    @GetMapping("/user/register")
    public String register(ModelMap modelMap){
        modelMap.addAttribute("user", new UserDTO());
        return "register.html";
    }
    
    @PostMapping("/user/registerData")
    public String registerData(@ModelAttribute("user") UserDTO userDTO) throws Exception{
        if (userDTO.getPassword().length() < 6){
            return "redirect:/user/register?passwordInvalidLength=true";
        }
        
        userService.saveUser(userDTO);
        return "redirect:/user/login?register=true";
    }
}
