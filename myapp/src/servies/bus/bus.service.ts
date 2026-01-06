import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ILocation, Isearchdata, IsearchSchedule } from '../../model/model';

@Injectable({
  providedIn: 'root'
})
export class BusService {

  constructor(private http: HttpClient) { }

  GetBusLocation() {
    return this.http.get("https://api.freeprojectapi.com/api/BusBooking/GetBusLocations");
  }

  SerchBus(from: string, to: string, date: string) {
    return this.http.get("https://api.freeprojectapi.com/api/BusBooking/searchBus2?fromLocation=" + from + "&toLocation=" + to + "&travelDate=" + date + "")
  }

  ScheduleBusById(scheduleId: number): Observable<IsearchSchedule> {
    return this.http.get<IsearchSchedule>("https://api.freeprojectapi.com/api/BusBooking/GetBusScheduleById?id=3292")
  }

}
