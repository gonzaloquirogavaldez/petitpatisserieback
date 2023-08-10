package com.Petit.Petitpatisserie.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import java.util.UUID;

@Entity
public class Booking {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID id;
    private String fullname;
    private String email;
    private String birthday;
    private String diners; 
    private String dni;
    private String cellphone; 
    private String hour;
    private String place;
    private String itsCeliac;
    private String itsChildren;
    private String numberOfChildren;
    private String itsParty;
    private String partyReason;

    public Booking() {
    }

    public Booking(String fullname, String email, String birthday, String diners, String dni, String cellphone, String hour, String place, String itsCeliac, String itsChildren, String numberOfChildren, String itsParty, String partyReason) {
        this.fullname = fullname;
        this.email = email;
        this.birthday = birthday;
        this.diners = diners;
        this.dni = dni;
        this.cellphone = cellphone;
        this.hour = hour;
        this.place = place;
        this.itsCeliac = itsCeliac;
        this.itsChildren = itsChildren;
        this.numberOfChildren = numberOfChildren;
        this.itsParty = itsParty;
        this.partyReason = partyReason;
    }
    
    

    public UUID getId() {
        return id;
    }
    
    public String getFullname() {
        return fullname;
    }

    public void setFullname(String fullname) {
        this.fullname = fullname;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getBirthday() {
        return birthday;
    }

    public void setBirthday(String birthday) {
        this.birthday = birthday;
    }

    public String getDiners() {
        return diners;
    }

    public void setDiners(String diners) {
        this.diners = diners;
    }

    public String getDni() {
        return dni;
    }

    public void setDni(String dni) {
        this.dni = dni;
    }

    public String getCellphone() {
        return cellphone;
    }

    public void setCellphone(String cellphone) {
        this.cellphone = cellphone;
    }

    public String getHour() {
        return hour;
    }

    public void setHour(String hour) {
        this.hour = hour;
    }

    public String getPlace() {
        return place;
    }

    public void setPlace(String place) {
        this.place = place;
    }

    public String getItsCeliac() {
        return itsCeliac;
    }

    public void setItsCeliac(String itsCeliac) {
        this.itsCeliac = itsCeliac;
    }

    public String getItsChildren() {
        return itsChildren;
    }

    public void setItsChildren(String itsChildren) {
        this.itsChildren = itsChildren;
    }

    public String getNumberOfChildren() {
        return numberOfChildren;
    }

    public void setNumberOfChildren(String numberOfChildren) {
        this.numberOfChildren = numberOfChildren;
    }

    public String getItsParty() {
        return itsParty;
    }

    public void setItsParty(String itsParty) {
        this.itsParty = itsParty;
    }

    public String getPartyReason() {
        return partyReason;
    }

    public void setPartyReason(String partyReason) {
        this.partyReason = partyReason;
    }

    
    
}
