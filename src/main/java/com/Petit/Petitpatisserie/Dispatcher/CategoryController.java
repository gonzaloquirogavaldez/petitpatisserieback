package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.Entity.Category;
import com.Petit.Petitpatisserie.Services.CategoryService;
import jakarta.websocket.server.PathParam;
import java.util.ArrayList;
import java.util.Optional;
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
public class CategoryController {
    
    @Autowired
    private CategoryService categoryService;

    //Category endpoints
    
    @GetMapping("/category")
    public ArrayList<Category> viewAll(){
        return categoryService.viewAll();
    }
    
    @PostMapping("/category")
    public ResponseEntity<?> newCategory(@RequestParam("category") String newCategory){
        try {
            categoryService.saveByCategory(newCategory);
            return new ResponseEntity<>("Se ha creado una nueva categoria con exito", HttpStatus.ACCEPTED);
        } catch(Exception e) {
            throw e;
        }
    }
    
    @PostMapping("/category/type")
    public ResponseEntity<?> newType(@RequestParam("type") String newType, @RequestParam("category") String category){
        try {
            categoryService.saveByTypeOrSubType(newType, category);
            return new ResponseEntity<>("Nuevo tipo insertado correctamente", HttpStatus.ACCEPTED);
        } catch (Exception e){
            throw e;
        }
    }
    
    @PostMapping("/category/subtype")
    public ResponseEntity<?> newSubType(@RequestParam("subtype") String subType, @RequestParam("type") String type){
        try {
            categoryService.saveByTypeOrSubType(subType, type);
            return new ResponseEntity<>("Nuevo subtipo insertado correctamente", HttpStatus.ACCEPTED);
        } catch (Exception e){
            throw e;
        }
    }
    
    @PutMapping("/category")
    public ResponseEntity<?> updateCategory(@RequestBody() Category categoryObject){
        try {
            Optional<Category> responseCategory = categoryService.findById(categoryObject.getId());
            if (responseCategory.isPresent()){
                categoryService.updateCategory(responseCategory.get(), categoryObject);
                return new ResponseEntity("Categoria actualizada", HttpStatus.ACCEPTED);
            }
            return new ResponseEntity("La categoria buscada no se encuentra", HttpStatus.BAD_REQUEST);
        } catch (Exception e){
            throw e;
        }
    }
    
    @DeleteMapping("/category/{id}")
    public ResponseEntity<?> deleteCategory(@PathParam("id") UUID id){
        try {
            categoryService.deleteCategory(id);
            return new ResponseEntity<>("Categoria eliminada con exito", HttpStatus.ACCEPTED);
        } catch (Exception e){
            throw e;
        }
    }
    
}
