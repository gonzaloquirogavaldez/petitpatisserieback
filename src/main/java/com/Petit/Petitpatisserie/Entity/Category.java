package com.Petit.Petitpatisserie.Entity;

import aj.org.objectweb.asm.TypeReference;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Converter;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotNull;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
public class Category {

    @Id
    @GeneratedValue(generator = "UUID")
    private UUID id;
    @NotNull
    @Column(unique = true)
    private String name;
    private UUID parentNode;
    private String childrenNodes;

    public Category() {
    }

    public Category(String name, UUID parentNode, String childrenNodes) {
        this.name = name;
        this.parentNode = parentNode;
        this.childrenNodes = childrenNodes;
    }
    
    public Category(String name){
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public UUID getId() {
        return id;
    }

    public UUID getParentNode() {
        return parentNode;
    }

    public void setParentNode(UUID parentNode) {
        this.parentNode = parentNode;
    }

    public List<UUID> getChildrenNodes() {
        return deserializatorChildrenNodes(childrenNodes);
    }
    
    public String getChildrenNodesString(){
        return this.childrenNodes;
    }

    public void setChildrenNodes(List<UUID> childrenNodes) {
        this.childrenNodes = serializatorChildrenNodes(childrenNodes);
    }

    private String serializatorChildrenNodes(List<UUID> childrenNodes) {
        try {
            if (childrenNodes == null){
                childrenNodes = new ArrayList<>();
            }
            
            String auxString = "";
            for (UUID auxNode : childrenNodes) {
                auxString = auxString + auxNode.toString() + ";";
            }
            return auxString;
        } catch (Exception e) {
            System.out.println(e);
            throw e;
        }
    }

    private List<UUID> deserializatorChildrenNodes(String childrenNodes) {
        try {
            if (childrenNodes == null){
                childrenNodes = "";
            }
            List<UUID> auxList = new ArrayList<>();
            int length = childrenNodes.length();
            String auxString = "";
            for (int i = 0; i < length; i++) {
                if (childrenNodes.charAt(i) == ';') {
                    auxList.add(UUID.fromString(auxString));
                    auxString = "";
                } else {
                    auxString = auxString + childrenNodes.charAt(i);
                }
            }
            return auxList;
        } catch (Exception e) {
            throw e;
        }
    }
}
