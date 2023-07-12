package com.Petit.Petitpatisserie.DTO;

public class ProductsDTO {

    private String title;
    private String ephitet;
    private String imgDirectory;
    private Integer prize;
    private Integer stock;
    private Boolean isPromotion;
    private Boolean favorite;
    private Integer starts;
    private String origins;
    private String size;
    private String cookTime;
    private String category;
    private String type;
    private String subType;

    public ProductsDTO(String title, String ephitet, String imgDirectory, Integer prize, Integer stock, Boolean isPromotion, Boolean favorite, Integer starts, String origins, String size, String cookTime, String category, String type, String subType) {
        this.title = title;
        this.ephitet = ephitet;
        this.imgDirectory = imgDirectory;
        this.prize = prize;
        this.stock = stock;
        this.isPromotion = isPromotion;
        this.favorite = favorite;
        this.starts = starts;
        this.origins = origins;
        this.size = size;
        this.cookTime = cookTime;
        this.category = category;
        this.type = type;
        this.subType = subType;
    }

    public ProductsDTO() {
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

    public String getImgDirectory() {
        return imgDirectory;
    }

    public void setImgDirectory(String imgDirectory) {
        this.imgDirectory = imgDirectory;
    }

    public Integer getPrize() {
        return prize;
    }

    public void setPrize(Integer prize) {
        this.prize = prize;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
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

    public Integer getStarts() {
        return starts;
    }

    public void setStarts(Integer starts) {
        this.starts = starts;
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

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getSubType() {
        return subType;
    }

    public void setSubType(String subType) {
        this.subType = subType;
    }

}
