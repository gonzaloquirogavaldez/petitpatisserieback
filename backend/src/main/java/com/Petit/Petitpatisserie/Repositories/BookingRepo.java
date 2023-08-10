package com.Petit.Petitpatisserie.Repositories;

import com.Petit.Petitpatisserie.Entity.Booking;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface BookingRepo extends JpaRepository<Booking, UUID>{

    @Query("SELECT b FROM Booking b WHERE b.dni = :dni")
    public Optional<Booking> searchByDni(@Param("dni") String dni);
    
}
