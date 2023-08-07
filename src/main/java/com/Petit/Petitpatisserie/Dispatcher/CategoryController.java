package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.Entity.Category;
import com.Petit.Petitpatisserie.Services.CategoryService;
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
import com.Petit.Petitpatisserie.Services.ProductsService;


@RestController
public class CategoryController {
    
    @Autowired
    private CategoryService categoryService;
    @Autowired
    private ProductsService productsService;
    //Category endpoints
    
    //GET MAPPING
    
    @GetMapping("/category")
    public ArrayList<Category> viewAll(){
        return categoryService.viewAll();
    }
    
    @GetMapping("/category/viewCategories")
    public ArrayList<Category> viewCategory(){
        return categoryService.viewCategoryParents();
    }
    
    @GetMapping("/category/{id}")
    public ResponseEntity<?> viewCategoryById(@PathVariable("id") UUID id){
        if(categoryService.findById(id).isPresent()){
            HashMap<UUID,Category> dataResponse = new HashMap<>();
            dataResponse.put(id, categoryService.findById(id).get());
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED); 
        }
        HashMap<UUID, String> dataResponse = new HashMap<>();
        dataResponse.put(id, "La categoria buscada no existe");
        return new ResponseEntity<>(dataResponse, HttpStatus.BAD_REQUEST);
    }
    
    @GetMapping("/category/children/{id}")
    public ResponseEntity<?> viewAllChildren(@PathVariable("id") UUID id){
        Optional<Category> responseCategory = categoryService.findById(id);
        if(responseCategory.isPresent()){
            HashMap<Category,List<Category>> dataResponse = new HashMap<>();
            ArrayList<Category> auxList = categoryService.convertList(responseCategory.get().getChildrenNodes()); 
            dataResponse.put(responseCategory.get(), auxList);
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        }
        HashMap<UUID, String> dataResponse = new HashMap<>();
        dataResponse.put(id, "La categoria buscada no existe");
        return new ResponseEntity<>(dataResponse, HttpStatus.BAD_REQUEST);
    }
    
    @GetMapping("/category/parent/{id}")
    public ResponseEntity<?> viewParent(@PathVariable("id") UUID id){
        Optional<Category> responseCategory = categoryService.findById(id);
        if (responseCategory.isPresent()){
            HashMap<Category,Category> dataResponse = new HashMap<>();
            dataResponse.put(responseCategory.get(), categoryService.findById(responseCategory.get().getParentNode()).get());
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        }
        HashMap<UUID, String> dataResponse = new HashMap<>();
        dataResponse.put(id, "La categoria buscada no existe");
        return new ResponseEntity<>(dataResponse, HttpStatus.BAD_REQUEST);
    }
    
    //INSERT MAPPING
    
    @PostMapping("/category")
    public ResponseEntity<?> newCategory(@RequestParam("category") String newCategory){
        try {
            if(newCategory.equals("PARENT")){
                HashMap<String, String> dataResponse = new HashMap<>();
                dataResponse.put(newCategory, "El nombre no es valido");
                return new ResponseEntity(dataResponse, HttpStatus.BAD_REQUEST);
            }
            Optional<Category> responseCategory = categoryService.findByName(newCategory);
            if (responseCategory.isPresent() && !responseCategory.isEmpty()){
                HashMap<String, String> dataResponse = new HashMap<>();
                dataResponse.put(newCategory, "La categoria ya existe");
                return new ResponseEntity(dataResponse, HttpStatus.BAD_REQUEST);
            }
            
            categoryService.saveByCategory(newCategory);
            HashMap<String, String> dataResponse = new HashMap<>();
            dataResponse.put("Categoria creada ", newCategory);
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        } catch(Exception e) {
            throw e;
        }
    }
    
    @PostMapping("/category/type")
    public ResponseEntity<?> newType(@RequestParam("category") UUID category, @RequestParam("type") String newType){
        try {
            if (categoryService.saveByTypeOrSubType(newType, category) == null){
                HashMap<UUID, String> dataResponse = new HashMap<>();
                dataResponse.put(category, "No existe");
                return new ResponseEntity<>(dataResponse, HttpStatus.BAD_REQUEST);
            }
            HashMap<String, String> dataResponse = new HashMap<>();
            dataResponse.put(newType, "insertado correctamente");
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        } catch (Exception e){
            throw e;
        }
    }
    
    @PostMapping("/category/subtype")
    public ResponseEntity<?> newSubType(@RequestParam("type") UUID type, @RequestParam("subtype") String subType){
        try {
            if (categoryService.findById(type).isEmpty()){
                HashMap<UUID, String> dataResponse = new HashMap<>();
                dataResponse.put(type, "No existe");
                return new ResponseEntity<>(dataResponse, HttpStatus.NOT_FOUND);
            }
            
            categoryService.saveByTypeOrSubType(subType, type);
            HashMap<String, String> dataResponse = new HashMap<>();
            dataResponse.put(subType, "insertado correctamente");
            return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
        } catch (Exception e){
            throw e;
        }
    }
    
    //UPDATE MAPPING
    
    @PutMapping("/category/{id}")
    public ResponseEntity<?> updateCategory(@RequestBody() Category categoryObject, @PathVariable("id") UUID id){
        try {
            Optional<Category> responseCategory = categoryService.findById(categoryObject.getId());
            HashMap<UUID, String> dataResponse = new HashMap<>();
            if (responseCategory.isPresent()){
                categoryService.updateCategory(responseCategory.get(), categoryObject);
                dataResponse.put(id, "Actualizado correctamente");
                return new ResponseEntity(dataResponse, HttpStatus.ACCEPTED);
            }
            dataResponse.put(id, "No se encontro");
            return new ResponseEntity(dataResponse, HttpStatus.BAD_REQUEST);
        } catch (Exception e){
            throw e;
        }
    }
    
    //DELETE MAPPING
    
    @DeleteMapping("/category/{id}")
    public ResponseEntity<?> deleteCategoryById(@PathVariable("id") UUID id) throws Exception{
        try {
            HashMap<UUID, String> dataResponse = new HashMap<>();
            if (id == null){
                dataResponse.put(id, "El id contiene valor nulo");
                return new ResponseEntity<>(dataResponse, HttpStatus.BAD_REQUEST);
            }
             
            if (categoryService.productDependence(id)){
                dataResponse.put(id, "No se puede borrar la categoria|tipo|subtipo ya que se encuentra asociada a un producto. Debe borrar primero los productos y luego la categoria.");
                return new ResponseEntity<>(dataResponse, HttpStatus.BAD_REQUEST);
            }
            if (categoryService.deleteCategory(id)){
                dataResponse.put(id, "Eliminado correctamente");
                return new ResponseEntity<>(dataResponse, HttpStatus.ACCEPTED);
            }
            dataResponse.put(id, "Ocurrio un error inesperado");
            return new ResponseEntity(dataResponse, HttpStatus.BAD_REQUEST);
        } catch (Exception e){
            throw e;
        }
    }
}
