package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.Entity.Category;
import com.Petit.Petitpatisserie.Repositories.CategoryRepo;
import jakarta.annotation.PostConstruct;
import jakarta.transaction.Transactional;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CategoryService {
    
    @Autowired
    private CategoryRepo categoryRepo;
    private Category INITIAL_NODE = new Category("parent");
    
    @PostConstruct
    private void initializateNodeParent(){
        List<Category> auxList = categoryRepo.findAll();
        if (auxList.isEmpty()){
            categoryRepo.save(INITIAL_NODE);
        } else {
            INITIAL_NODE = categoryRepo.findByName("parent").get();
        }
    }
    
    //Read
    public ArrayList<Category> viewAll(){
        ArrayList<Category> auxList= new ArrayList(categoryRepo.findAll());
        if (auxList.contains(INITIAL_NODE)){
            auxList.remove(INITIAL_NODE);
        }
        return auxList;
    }
    
    public ArrayList<Category> convertList(List<UUID> childrenList){
        ArrayList<Category> auxList = new ArrayList<>();
        for (UUID auxId : childrenList){
            auxList.add(categoryRepo.findById(auxId).get());
        }
        return auxList;
    }
    
    public Optional<Category> findByName(String name){
        return categoryRepo.findByName(name);
    }
    
    public Optional<Category> findById(UUID id){
        return categoryRepo.findById(id);
    }
    
    //CUD
    @Transactional
    public Category saveByCategory(String newCategory){
        try {
            if (categoryRepo.findAll().isEmpty()){
                categoryRepo.save(INITIAL_NODE);
            }
            Optional<Category> responseCategory = categoryRepo.findByName(newCategory);
            if (responseCategory.isPresent()){
                return responseCategory.get();
            }
            Category auxCategory = new Category(newCategory, INITIAL_NODE.getId(), "");
            categoryRepo.save(auxCategory);
            addChildren(INITIAL_NODE, auxCategory);
            categoryRepo.save(INITIAL_NODE);
            return auxCategory;
        } catch (Exception e){
            throw e;
        }
    }
    
    @Transactional
    public Category saveByTypeOrSubType(String children, UUID patern){
        try {
            Optional<Category> responseCategoryPatern = categoryRepo.findById(patern);
            if (responseCategoryPatern.isEmpty()){
                return null;
            }
            Category newType = new Category(children, responseCategoryPatern.get().getId(), "");
            categoryRepo.save(newType);
            addChildren(responseCategoryPatern.get(), newType);
            return newType;
        } catch (Exception e) {
            throw e;
        }
    }
    
    @Transactional
    private void addChildren(Category parentNode,Category childrenNode){
        try{ 
            List<UUID> auxList = parentNode.getChildrenNodes();
            auxList.add(childrenNode.getId());
            parentNode.setChildrenNodes(auxList);
            categoryRepo.save(parentNode);
        } catch(Exception e){
            throw e;
        }
    }
    
    @Transactional
    private void deleteChildren(Category parentNode, UUID idChildren){
        List<UUID> auxList = parentNode.getChildrenNodes();
        auxList.remove(idChildren);
        parentNode.setChildrenNodes(auxList);
        categoryRepo.save(parentNode);
    }
    
    @Transactional
    public void updateCategory(Category oldCategory, Category updatedCategory){
        Category auxCategory = oldCategory;
        if (updatedCategory.getName() != null){
            auxCategory.setName(updatedCategory.getName());
        }
        if (updatedCategory.getChildrenNodes() != null){
            auxCategory.setChildrenNodes(updatedCategory.getChildrenNodes());
        }
        if (updatedCategory.getParentNode() != null){
            auxCategory.setParentNode(updatedCategory.getParentNode());
        }
        categoryRepo.save(auxCategory);
    }
    
    @Transactional
    public Boolean deleteCategory(UUID id){
        if (id == null || categoryRepo.findById(id).get().getName().equals("parent") ){
            return false; 
        }
        Optional<Category> responseCategory = categoryRepo.findById(id);
        
        if (responseCategory.isPresent()){
            Category parentNode = categoryRepo.findById(responseCategory.get().getParentNode()).get();
            List<UUID> auxList = responseCategory.get().getChildrenNodes();
            
            if (!auxList.isEmpty()){
                for (UUID auxId : auxList){
                    deleteCategory(auxId);
                }
            }
            deleteChildren(parentNode, responseCategory.get().getId());
            categoryRepo.deleteById(id);
            return true;
        } else {
            return false;
        }
    }
    
    public ArrayList<Category> viewCategoryParents() {
        try {
            List<UUID> auxListId = categoryRepo.findById(INITIAL_NODE.getId()).get().getChildrenNodes();
            ArrayList<Category> auxList = new ArrayList<>();
            for (UUID auxId : auxListId) {
                auxList.add(categoryRepo.findById(auxId).get());
            }
            return auxList;
        }
        catch (Exception e){
            throw e;}
        }
}
