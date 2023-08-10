package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.Entity.Booking;
import com.Petit.Petitpatisserie.Repositories.BookingRepo;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepo bookingRepo;
    
    public void newBooking(Booking booking){
        Booking newBooking = new Booking(
               booking.getFullname(),
               booking.getEmail(),
               booking.getBirthday(),
               booking.getDiners(),
               booking.getDni(),
               booking.getCellphone(),
               booking.getHour(),
               booking.getPlace(),
               booking.getItsCeliac(),
               booking.getItsChildren(),
               booking.getNumberOfChildren(),
               booking.getItsParty(),
               booking.getPartyReason()
        );
        
        
        if (newBooking.getItsChildren().equals("no")){
            newBooking.setNumberOfChildren("0");
        }
        if (newBooking.getItsParty().equals("no")){
            newBooking.setPartyReason("no reason");
        }
        
        bookingRepo.save(newBooking);
    }
    
    public boolean searchByDni(String dni){
        Optional<Booking> bookingResponse = bookingRepo.searchByDni(dni);
        return bookingResponse.isPresent();
    }
}
