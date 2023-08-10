package com.Petit.Petitpatisserie.Dispatcher;

import com.Petit.Petitpatisserie.Entity.MyUser;
import com.Petit.Petitpatisserie.Services.UserService;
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
public class UserController {
    
    @Autowired
    private UserService userService;
    
    
    @GetMapping("/user/viewAll")
    public ArrayList<MyUser> viewAllUsers(){
        return userService.viewAll();
    }
    
    @PostMapping("/user/register")
    public ResponseEntity<?> registerUser(@RequestBody MyUser newUser) throws Exception{
        try {
            if (newUser == null){return new ResponseEntity("El usuario no pudo ser creado", HttpStatus.BAD_REQUEST);}
            if (newUser.getPassword().length() < 6){
                return new ResponseEntity("La contraseña no es valida", HttpStatus.BAD_REQUEST);
            }
            Optional<MyUser> responseUserEmail = Optional.ofNullable(userService.findByEmail(newUser.getEmail()));
            Optional<MyUser> responseUserUsername = Optional.ofNullable(userService.findByUsername(newUser.getUsername()));
            if (responseUserEmail.isPresent() || responseUserUsername.isPresent()){
                return new ResponseEntity("El email o nombre de usuario ya se encuentra asociado a una cuenta", HttpStatus.BAD_REQUEST);
            } else {
                userService.saveUser(newUser);
                return new ResponseEntity("Te has registrado correctamente", HttpStatus.ACCEPTED);
            }
        } catch(Exception e){
            throw e;
        }
    }
    
    @DeleteMapping("/user/delete")
    public ResponseEntity<?> deleteUser(@RequestParam("id") UUID id){
        try {
            Optional<MyUser> responseUser = Optional.ofNullable(userService.findById(id));
            if (responseUser.isPresent()){
                userService.deleteUserById(id);
                return new ResponseEntity<>("El usuario fue eliminado correctamente", HttpStatus.ACCEPTED);
            }
            return new ResponseEntity<>("El usuario no existe", HttpStatus.BAD_REQUEST);
        } catch (Exception e){
            throw e;
        }
    }
    
    @PutMapping("/user/update")
    public ResponseEntity<?> updateUser(@RequestBody MyUser updateUser){
        try {
            if(updateUser == null || updateUser.getId() == null){
                return new ResponseEntity<>("El usuario debe existir", HttpStatus.BAD_REQUEST);
            }
            
            Optional<MyUser> responseUser = Optional.ofNullable(userService.findById(updateUser.getId()));
            if (responseUser.isPresent()){
                userService.updateUser(updateUser, responseUser.get());
                return new ResponseEntity<>("Usuario actualizado con exito", HttpStatus.ACCEPTED);
            }
            return new ResponseEntity<>("Usuario no encontrado", HttpStatus.BAD_REQUEST);
            
            
        } catch (Exception e){
            throw e;
        }
    }
}
