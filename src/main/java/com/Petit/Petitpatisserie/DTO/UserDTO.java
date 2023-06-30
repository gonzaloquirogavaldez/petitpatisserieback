package com.Petit.Petitpatisserie.DTO;

import com.Petit.Petitpatisserie.Entity.Roles;
import java.util.Collection;
import java.util.UUID;

public class UserDTO {

    private UUID id;

    private String username;
    private String password;
    private String email;
    private Collection<Roles> rol;

    public UserDTO() {
    }

    public UserDTO(String username, String password, String email, Collection<Roles> rol) {
        this.username = username;
        this.password = password;
        this.email = email;
        this.rol = rol;
    }

    public Collection<Roles> getRol() {
        return rol;
    }

    public void setRol(Collection<Roles> rol) {
        this.rol = rol;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public UUID getId() {
        return id;
    }

}
