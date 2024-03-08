import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MapService {

  constructor(private http: HttpClient) { }

  location(location: any) {
    const [lat,long]= location;
    return this.http.get<any>(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${long}&format=json`);
  }

  getPlace(place: any) {
    const ubicacion= place.replace(/,\s*/g, ',').replace(/\s+/g, '+');
    return this.http.get<any>(`https://nominatim.openstreetmap.org/search?q=${ubicacion}&format=json&limit=1&addressdetails=1`);
  }
}
