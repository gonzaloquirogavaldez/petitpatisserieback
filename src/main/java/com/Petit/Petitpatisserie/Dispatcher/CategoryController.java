package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.Entity.Category;
import com.Petit.Petitpatisserie.Services.CategoryService;
import jakarta.websocket.server.PathParam;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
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
    
    @GetMapping("/category/{id}")
    public ResponseEntity<?> viewCategoryById(@PathVariable("id") UUID id){
        if(categoryService.findById(id).isPresent()){
            HashMap<UUID,Category> dataResponse = new HashMap<>();
            dataResponse.put(id, categoryService.findById(id).get());
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED); 
        }
        return new ResponseEntity<>("La categoria buscada no existe", HttpStatus.BAD_REQUEST);
    }
    
    @GetMapping("/category/children/{id}")
    public ResponseEntity<?> viewAllChildren(@PathVariable("id") UUID id){
        Optional<Category> responseCategory = categoryService.findById(id);
        if(responseCategory.isPresent()){
            HashMap<Category,List<UUID>> dataResponse = new HashMap<>();
            dataResponse.put(responseCategory.get(), responseCategory.get().getChildrenNodes());
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        }
        return new ResponseEntity<>("La categoria buscada no existe", HttpStatus.BAD_REQUEST);
    }
    
    @GetMapping("/category/parent/{id}")
    public ResponseEntity<?> viewParent(@PathVariable("id") UUID id){
        Optional<Category> responseCategory = categoryService.findById(id);
        if (responseCategory.isPresent()){
            HashMap<Category,Category> dataResponse = new HashMap<>();
            dataResponse.put(responseCategory.get(), categoryService.findById(responseCategory.get().getParentNode()).get());
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        }
        return new ResponseEntity<>("La categoria buscada no existe", HttpStatus.BAD_REQUEST);
    }
    
     @GetMapping("/category/{name}")
    public ResponseEntity<?> viewCategoryByName(@PathVariable("name") String name){
        if(categoryService.findByName(name).isPresent()){
            HashMap<String,Category> dataResponse = new HashMap<>();
            dataResponse.put(name, categoryService.findByName(name).get());
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED); 
        }
        return new ResponseEntity<>("La categoria buscada no existe", HttpStatus.BAD_REQUEST);
    }
    
    @GetMapping("/category/children/{name}")
    public ResponseEntity<?> viewAllChildren(@PathVariable("name") String name){
        Optional<Category> responseCategory = categoryService.findByName(name);
        if(responseCategory.isPresent()){
            HashMap<Category,List<UUID>> dataResponse = new HashMap<>();
            dataResponse.put(responseCategory.get(), responseCategory.get().getChildrenNodes());
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        }
        return new ResponseEntity<>("La categoria buscada no existe", HttpStatus.BAD_REQUEST);
    }
    
    @GetMapping("/category/parent/{name}")
    public ResponseEntity<?> viewParent(@PathVariable("name") String name){
        Optional<Category> responseCategory = categoryService.findByName(name);
        if (responseCategory.isPresent()){
            HashMap<Category,Category> dataResponse = new HashMap<>();
            dataResponse.put(responseCategory.get(), categoryService.findById(responseCategory.get().getParentNode()).get());
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        }
        return new ResponseEntity<>("La categoria buscada no existe", HttpStatus.BAD_REQUEST);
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
    public ResponseEntity<?> deleteCategoryById(@PathVariable("id") UUID id){
        try {
            if (id == null){
                return new ResponseEntity<>("El id no puede ser nulo", HttpStatus.BAD_REQUEST);
            }
            categoryService.deleteCategory(id);
            return new ResponseEntity<>("Categoria eliminada con exito", HttpStatus.ACCEPTED);
        } catch (Exception e){
            throw e;
        }
    }
    /*
    @DeleteMapping("/category/{name}")
    public ResponseEntity<?> deleteCategoryByName(@PathVariable("name") String name){
        try {
            if (name == null){
                return new ResponseEntity<>("El id no puede ser nulo", HttpStatus.BAD_REQUEST);
            }
            categoryService.deleteCategoryByName(name);
            return new ResponseEntity<>("Categoria eliminada con exito", HttpStatus.ACCEPTED);
        } catch (Exception e){
            throw e;
        }
    }
    */
}
