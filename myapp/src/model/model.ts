export interface ILocation {
    locationId: number
    locationName: string
    code: string
}


export class search {
    fromLocationId: string;
    toLocationId: string;
    date: string;

    constructor() {
        this.fromLocationId = "";
        this.toLocationId = "";
        this.date = "";
    }
}


export interface Isearchdata {
    availableSeats: number
    totalSeats: number
    price: number
    arrivalTime: string
    scheduleId: number
    departureTime: string
    busName: string
    busVehicleNo: string
    fromLocationName: string
    toLocationName: string
    vendorName: string
    scheduleDate: string
    vendorId: number
}

export interface IsearchSchedule {
    scheduleId: number
    vendorId: number
    busName: string
    busVehicleNo: string
    fromLocation: number
    toLocation: number
    departureTime: string
    arrivalTime: string
    scheduleDate: string
    price: number
    totalSeats: number

}


export interface IBooking {
    bookingId: number
    custId: number
    bookingDate: string
    scheduleId: number
    busBookingPassengers: BusBookingPassenger[]
}

export class BusBookingPassenger {
    passengerId: number;
    bookingId: number;
    passengerName: string;
    age: number;
    gender: string;
    seatNo: number;

    constructor() {
        this.passengerId = 0;
        this.bookingId = 0;
        this.passengerName = "";
        this.age = 0;
        this.gender = "";
        this.seatNo = 0;
    }
}
