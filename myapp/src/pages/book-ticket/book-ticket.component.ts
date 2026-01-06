import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BusService } from '../../servies/bus/bus.service';
import { BusBookingPassenger, Isearchdata, IsearchSchedule } from '../../model/model';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-ticket',
  standalone: true,
  imports: [DatePipe, NgClass, CommonModule, FormsModule, RouterLink],
  templateUrl: './book-ticket.component.html',
  styleUrl: './book-ticket.component.css'
})
export class BookTicketComponent {

  route = inject(ActivatedRoute);

  router = inject(Router);

  busService = inject(BusService);

  searchData!: IsearchSchedule;

  seatNoList: any[] = [];

  selectSeatArray: BusBookingPassenger[] = [];

  constructor() {
    this.route.params.subscribe((res: any) => {
      const scheduleId = res.scheduleId;
      this.SearchBusScheduleId(scheduleId);

    })
  }

  SearchBusScheduleId(scheduleId: number) {
    this.busService.ScheduleBusById(scheduleId).subscribe((res: IsearchSchedule) => {
      this.searchData = res;
      console.log(this.searchData);
      for (let index = 1; index <= this.searchData.totalSeats; index++) {
        this.seatNoList.push(index);
      }

      console.log(this.seatNoList);
    })
  }

  SelectedSeat(seatNumber: number) {

    const check = this.seatNoList.findIndex((seat) => seat.seatNo == seatNumber);
    if (check != -1) {
      this.seatNoList.splice(check, 1);
    }

    else {
      const newPassengerInfromation: BusBookingPassenger = {
        passengerId: 0,
        age: 0,
        bookingId: 0,
        passengerName: "",
        gender: "",
        seatNo: seatNumber,
      };
      this.selectSeatArray.push(newPassengerInfromation);
    }


  }

  CheckSeatSelected(seatNumber: number) {
    const check = this.seatNoList.filter((seat) => seat.seatNo === seatNumber);
    if (check == undefined) {
      return false;
    }
    else {
      return true;
    }
  }





}