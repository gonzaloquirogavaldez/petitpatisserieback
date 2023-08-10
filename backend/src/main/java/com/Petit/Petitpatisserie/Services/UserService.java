package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.Entity.MyUser;
import com.Petit.Petitpatisserie.Entity.Roles;
import com.Petit.Petitpatisserie.Repositories.RolesRepository;
import com.Petit.Petitpatisserie.Repositories.UserRepository;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RolesRepository rolRepository;

    public ArrayList<MyUser> viewAll() {
        ArrayList<MyUser> allUsers = new ArrayList<>(userRepository.findAll());
        return allUsers;
    }

    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder() {
        return new BCryptPasswordEncoder();
    }

    ;
    
    
    public void updateUser(MyUser updateUser, MyUser oldUser) {

        if (updateUser.getEmail() != null) {
            oldUser.setEmail(updateUser.getEmail());
        }
        if (updateUser.getPassword() != null) {
            oldUser.setPassword(updateUser.getPassword());
        }
        if (updateUser.getUsername() != null) {
            oldUser.setUsername(updateUser.getUsername());
        }

        userRepository.save(oldUser);
    }

    public MyUser saveUser(MyUser newUser) throws Exception {
        try {
            MyUser auxUser = new MyUser(
                    newUser.getUsername(),
                    bCryptPasswordEncoder().encode(newUser.getPassword()),
                    newUser.getEmail(),
                    Arrays.asList(checkRoles()));
            return userRepository.save(auxUser);
        } catch (Exception e) {
            throw new Exception("No se pudo crear el nuevo usuario. Intente nuevamente más tarde");
        }
    }

    public MyUser findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public MyUser findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public MyUser findById(UUID id) {
        return userRepository.findById(id).get();
    }

    public void deleteUserById(UUID id) {
        userRepository.deleteById(id);
    }

    public Roles checkRoles() throws Exception {
        Optional<List<Roles>> responseRoles = Optional.ofNullable(rolRepository.findAll());

        if (responseRoles.isPresent()) {
            List<Roles> allRoles = responseRoles.get();
            if (allRoles.isEmpty()) {
                return new Roles("ADMIN");
            }
            return new Roles("USER");
        }
        throw new Exception("Error in register");
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        Optional<MyUser> userResponse = Optional.ofNullable(userRepository.findByUsername(username));
        if (userResponse.isPresent()) {
            MyUser user = userResponse.get();
            return new User(user.getUsername(), user.getPassword(), mapAuthoritiesToRoles(user.getRol()));
        }
        throw new UsernameNotFoundException("Usuario o contraseña invalidos");
    }

    private Collection<? extends GrantedAuthority> mapAuthoritiesToRoles(Collection<Roles> roles) {
        return roles.stream().map(role -> new SimpleGrantedAuthority(role.getName())).collect(Collectors.toList());
    }
}
