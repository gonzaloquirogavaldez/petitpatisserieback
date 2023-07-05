package com.Petit.Petitpatisserie.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotNull;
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
    private String category;
    @NotNull
    private String ref;
    @NotNull
    private String imgDirectory;
    @NotNull
    private Integer prize;
    @NotNull
    private Integer amount;

    public String getRef() {
        return ref;
    }

    public void setRef(String ref) {
        this.ref = ref;
    }

    public Integer getAmount() {
        return amount;
    }

    public void setAmount(Integer amount) {
        this.amount = amount;
    }

    public Products() {
    }

    public Products(String title, String ephitet, String category, String ref, String imgDirectory, Integer prize, Integer amount) {
        this.title = title;
        this.ephitet = ephitet;
        this.category = category;
        this.ref = ref;
        this.imgDirectory = imgDirectory;
        this.prize = prize;
        this.amount = amount;
    }

    public void setId(UUID id) {
        this.id = id;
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

    public Integer getPrize() {
        return prize;
    }

    public void setPrize(Integer prize) {
        this.prize = prize;
    }
}
