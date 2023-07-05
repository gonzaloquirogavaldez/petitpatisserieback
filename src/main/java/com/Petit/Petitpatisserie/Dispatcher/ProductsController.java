package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.Entity.Products;
import com.Petit.Petitpatisserie.Services.ProductsService;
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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ProductsController {

    @Autowired
    private ProductsService productsService;

    @GetMapping("/products/viewAll")
    public List<Products> index() {
        List<Products> responseProducts = productsService.viewAllProducts();
        return responseProducts;
    }

    @DeleteMapping("/products/delete")
    public ResponseEntity<Object> productsDelete(@RequestParam("id") UUID id) {
        Map<String, Boolean> dataResponse = new HashMap<>();
        dataResponse.put("productDeleted", productsService.deleteProduct(id));
        return new ResponseEntity<>(dataResponse, HttpStatus.OK);
    }

    @PostMapping("/products/insert")
    public ResponseEntity<Object> productsInsert(@RequestBody Products product) {

        try {
            if (product == null || product.getId() != null) {
                return new ResponseEntity<>("El producto ingresado no puede ser nulo y su Id es generado de manera automatica", HttpStatus.NOT_ACCEPTABLE);
            }
            Map<String, Boolean> dataResponse = new HashMap<>();
            dataResponse.put("productInsert", productsService.insertNewProduct(product.getAmount(), product.getPrize(), product.getCategory(), product.getEphitet(), product.getImgDirectory(), product.getRef(), product.getTitle()));
            return new ResponseEntity<>(dataResponse, HttpStatus.OK);
        } catch (Exception e) {
            throw e;
        }
    }

    @PutMapping("/products/update")
    public ResponseEntity<?> productsUpdate(@RequestBody Products product) {

        try {
            if (product == null || product.getId() == null) {
                return new ResponseEntity<>("El Id ingresado no existe o faltan datos para realizar el update", HttpStatus.UNPROCESSABLE_ENTITY);
            }
            Map<String, Boolean> dataResponse = new HashMap<>();
            dataResponse.put("productUpdate", productsService.updateProduct(product));

            return new ResponseEntity<>(dataResponse, HttpStatus.OK);
        } catch (Exception e) {
            throw e;
        }

    }
}
