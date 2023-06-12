package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.Entity.Booking;
import com.Petit.Petitpatisserie.Repositories.BookingRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepo bookingRepo;
    
    public void newBooking(Booking newBooking){
        
        if (newBooking.getItsChildren().equals("no")){
            newBooking.setNumberOfChildren("0");
        }
        if (newBooking.getItsParty().equals("no")){
            newBooking.setPartyReason("no reason");
        }
        
        bookingRepo.save(newBooking);
    }
}
