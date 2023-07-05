package com.Petit.Petitpatisserie.Configuration;

import com.Petit.Petitpatisserie.Services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;

@EnableWebSecurity
@Configuration
public class SecurityConfig {

    @Autowired
    private UserService userService;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http.authorizeHttpRequests(
                (authz) -> authz
                        .requestMatchers("/adminTools", "/sendAdminData").hasAuthority("ADMIN")
                        .anyRequest().permitAll()
        );

        http.sessionManagement(
                (session) -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
        );

        http.formLogin(
                (login) -> login
                        .loginPage("/user/login").loginProcessingUrl("/user/loginData")
        );

        http.logout(
                (logout) -> logout
                        .logoutUrl("/user/logout")
        );

        http.exceptionHandling(
                (exception) -> exception
                        .accessDeniedPage("/error?Authorities=false")
        );
        
        http.csrf().ignoringRequestMatchers("/products/**");
        

        return http.build();
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider auth = new DaoAuthenticationProvider();
        auth.setUserDetailsService(userService);
        auth.setPasswordEncoder(userService.bCryptPasswordEncoder());
        return auth;
    }
}
