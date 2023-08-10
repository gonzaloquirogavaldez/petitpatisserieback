package com.Petit.Petitpatisserie.Utils;

import com.Petit.Petitpatisserie.Entity.MyUser;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import java.util.Date;
import org.springframework.beans.factory.annotation.Value;


public class JwtUtility {
    
    private static final long EXPIRE_DURATION = 24*60*60*1000; //24 hours
    
    @Value("${app.jwt.secret}")
    private String SECRET_KEY;
   
    
    /* Creates a JSON Web Token with the following details:
        -Subject its a combination of the userID + username
        -Issuer name is PetitPatisserieSoftwareFactory
        -The token is issued at the current date and time
        -The token should expire after 24 hours
        -The token is signed ussing a secret_key specify in application.properties
    */
    public String generateAccessToken(MyUser user){
        return Jwts.builder()
                .setSubject(String.format("%s, %s", user.getId(), user.getUsername()))
                .setIssuer("PetitPatisserieSoftwareFactory")
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRE_DURATION))
                .signWith(SignatureAlgorithm.HS512, SECRET_KEY)
                .compact();
        
    }
}
