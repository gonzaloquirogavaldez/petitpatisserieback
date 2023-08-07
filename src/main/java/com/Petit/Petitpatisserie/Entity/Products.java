package com.Petit.Petitpatisserie.Entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.Collection;
import java.util.UUID;

@Entity
public class Products {

    @Id
    @GeneratedValue(generator = "UUID")
    private UUID id;
    @NotNull
    private String title;
    @NotNull
    private String ephitet;
    @NotNull
    private String imgDirectory;
    @NotNull
    private Integer prize;
    @NotNull
    private Integer stock;
    @NotNull
    private Boolean isPromotion;
    @NotNull
    private Boolean favorite;
    @NotNull
    private Integer stars;
    @NotNull
    private String origins;
    @NotNull
    private String size;
    @NotNull
    private String cookTime;
    private ArrayList<String> type;
    private ArrayList<String> subtype;
    @NotNull
    @ManyToMany(fetch = FetchType.EAGER, cascade = {
                CascadeType.PERSIST,
                CascadeType.MERGE,
                CascadeType.REFRESH,
                CascadeType.DETACH
            })
    @JoinTable(
            name = "products_category",
            
            //Link between two tables
            joinColumns = @JoinColumn(name = "product_id", referencedColumnName = "id"),
            inverseJoinColumns = @JoinColumn(name = "category_id", referencedColumnName = "id")
    )
    private Collection<Category> category;

    public Products() {
    }

    public Products(String title, String ephitet, String imgDirectory, Integer prize, Integer stock, Boolean isPromotion, Boolean favorite, Integer stars, String origins, String size, String cookTime) {
        this.title = title;
        this.ephitet = ephitet;
        this.imgDirectory = imgDirectory;
        this.prize = prize;
        this.stock = stock;
        this.isPromotion = isPromotion;
        this.favorite = favorite;
        this.stars = stars;
        this.origins = origins;
        this.size = size;
        this.cookTime = cookTime;
    }

    public Products(String title, String ephitet, String imgDirectory, Integer prize, Integer stock,
            Boolean isPromotion, Boolean favorite, Integer stars, String origins, String size,
            String cookTime, Collection<Category> category) {
        this.title = title;
        this.ephitet = ephitet;
        this.imgDirectory = imgDirectory;
        this.prize = prize;
        this.stock = stock;
        this.isPromotion = isPromotion;
        this.favorite = favorite;
        this.stars = stars;
        this.origins = origins;
        this.size = size;
        this.cookTime = cookTime;
        this.category = category;
    }

    public Products(String title, String ephitet, String imgDirectory, Integer prize, Integer stock, Boolean isPromotion, Boolean favorite, Integer stars, String origins, String size, String cookTime, ArrayList<String> type, ArrayList<String> subtype, Collection<Category> category) {
        this.title = title;
        this.ephitet = ephitet;
        this.imgDirectory = imgDirectory;
        this.prize = prize;
        this.stock = stock;
        this.isPromotion = isPromotion;
        this.favorite = favorite;
        this.stars = stars;
        this.origins = origins;
        this.size = size;
        this.cookTime = cookTime;
        this.type = type;
        this.subtype = subtype;
        this.category = category;
    }

    public ArrayList<String> getType() {
        return type;
    }

    public void setType(ArrayList<String> type) {
        this.type = type;
    }

    public ArrayList<String> getSubtype() {
        return subtype;
    }

    public void setSubtype(ArrayList<String> subtype) {
        this.subtype = subtype;
    }

    public Collection<Category> getCategory() {
        return category;
    }

    public void setCategory(Collection<Category> category) {
        this.category = category;
    }

    public Boolean getIsPromotion() {
        return isPromotion;
    }

    public void setIsPromotion(Boolean isPromotion) {
        this.isPromotion = isPromotion;
    }

    public Boolean getFavorite() {
        return favorite;
    }

    public void setFavorite(Boolean favorite) {
        this.favorite = favorite;
    }

    public Integer getStars() {
        return stars;
    }

    public void setStars(Integer starts) {
        this.stars = starts;
    }

    public String getOrigins() {
        return origins;
    }

    public void setOrigins(String origins) {
        this.origins = origins;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }

    public String getCookTime() {
        return cookTime;
    }

    public void setCookTime(String cookTime) {
        this.cookTime = cookTime;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public String getImgDirectory() {
        return imgDirectory;
    }

    public void setImgDirectory(String imgDirectory) {
        this.imgDirectory = imgDirectory;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public UUID getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getEphitet() {
        return ephitet;
    }

    public void setEphitet(String ephitet) {
        this.ephitet = ephitet;
    }

    public Integer getPrize() {
        return prize;
    }

    public void setPrize(Integer prize) {
        this.prize = prize;
    }
}
