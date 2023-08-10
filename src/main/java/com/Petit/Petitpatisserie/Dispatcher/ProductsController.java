package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.DTO.ProductsDTO;
import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Services.ProductsService;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ProductsController {

    @Autowired
    private ProductsService productsService;

    
    // Products endpoints
    
    @GetMapping("/products")
    public List<Products> index() {
        return productsService.viewAllProducts();
    }
    
    @GetMapping("/products/{id}")
    public Products viewProductById(@PathVariable("id") UUID id){
        return productsService.viewById(id);
    }
    
    @GetMapping("/products/filter/{id}")
    public ArrayList<Products> viewAllFilter(@PathVariable("id") UUID id) throws Exception{
        if (id == null){
            return new ArrayList<>();
        }
        return productsService.viewByFilter(id);
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<Object> productsDelete(@PathVariable("id") UUID id) {
        Map<String, Boolean> dataResponse = new HashMap<>();
        dataResponse.put("productDeleted", productsService.deleteProduct(id));
        return new ResponseEntity<>(dataResponse, HttpStatus.OK);
    }
    
    @PostMapping("/products")
    public ResponseEntity<Object> productsInsert(@RequestBody ProductsDTO product) throws Exception {

        try {
            Map<ProductsDTO, String> dataResponse = new HashMap<>();
            if (product == null) {
                dataResponse.put(product,"El producto ingresado no puede ser nulo");
                return new ResponseEntity<>(dataResponse, HttpStatus.NOT_ACCEPTABLE);
            }
            String message = productsService.insertNewProduct(product);
            dataResponse.put(product, message);
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        } catch (Exception e) {
            throw e;
        }
    }
    
    @PutMapping("/products/{id}")
    public ResponseEntity<?> productsUpdate(@RequestBody ProductsDTO product, @PathVariable("id") UUID id) {

        try {   
            Map<String, Boolean> dataResponse = new HashMap<>();
            if (product == null || id == null) {
                dataResponse.put("El Id ingresado no existe o faltan datos para realizar el update", Boolean.FALSE);
                return new ResponseEntity<>(dataResponse, HttpStatus.UNPROCESSABLE_ENTITY);
            }
            boolean key = productsService.updateProduct(product, id);
            
            if (!key){
                dataResponse.put("Error al actualizar el producto (Posible error, la categoria no existe o no fue ingresada correctamente", key);
                return new ResponseEntity<>(dataResponse, HttpStatus.BAD_REQUEST);
            }
            dataResponse.put("producto actualizado correctamente", key);
            return new ResponseEntity<>(dataResponse, HttpStatus.OK);
        } catch (Exception e) {
            throw e;
        }

    }
}