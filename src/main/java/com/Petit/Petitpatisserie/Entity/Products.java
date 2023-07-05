package com.Petit.Petitpatisserie.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import java.util.UUID;

@Entity
public class Products {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID id;
    private String title;
    private String ephitet;
    private String category;
    private String ref;
    private String imgDirectory;
    private int prize;
    private int amount;

    public String getRef() {
        return ref;
    }

    public void setRef(String ref) {
        this.ref = ref;
    }

    public int getAmount() {
        return amount;
    }

    public void setAmount(int amount) {
        this.amount = amount;
    }

    public Products() {
    }

    public Products(String title, String ephitet, String category, String ref, String imgDirectory, int prize, int amount) {
        this.title = title;
        this.ephitet = ephitet;
        this.category = category;
        this.ref = ref;
        this.imgDirectory = imgDirectory;
        this.prize = prize;
        this.amount = amount;
    }

    public String getImgDirectory() {
        return imgDirectory;
    }

    public void setImgDirectory(String imgDirectory) {
        this.imgDirectory = imgDirectory;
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

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public int getPrize() {
        return prize;
    }

    public void setPrize(int prize) {
        this.prize = prize;
    }
}
