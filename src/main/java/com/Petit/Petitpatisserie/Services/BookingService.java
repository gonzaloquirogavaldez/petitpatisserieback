package com.Petit.Petitpatisserie.Services;

import com.Petit.Petitpatisserie.DTO.BookingDTO;
import com.Petit.Petitpatisserie.Entity.Booking;
import com.Petit.Petitpatisserie.Repositories.BookingRepo;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepo bookingRepo;
    
    public void newBooking(BookingDTO bookingDTO){
        Booking newBooking = new Booking(
               bookingDTO.getFullname(),
               bookingDTO.getEmail(),
               bookingDTO.getBirthday(),
               bookingDTO.getDiners(),
               bookingDTO.getDni(),
               bookingDTO.getCellphone(),
               bookingDTO.getHour(),
               bookingDTO.getPlace(),
               bookingDTO.getItsCeliac(),
               bookingDTO.getItsChildren(),
               bookingDTO.getNumberOfChildren(),
               bookingDTO.getItsParty(),
               bookingDTO.getPartyReason()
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
