package com.Petit.Petitpatisserie.Repositories;

import com.Petit.Petitpatisserie.Entity.Booking;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookingRepo extends JpaRepository<Booking, UUID>{
    
}
