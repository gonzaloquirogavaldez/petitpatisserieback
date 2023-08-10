package com.Petit.Petitpatisserie.Repositories;

import com.Petit.Petitpatisserie.Entity.MyUser;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<MyUser, UUID> {

    public MyUser findByUsername(String username);
    
    public MyUser findByEmail(String email);
    
}
