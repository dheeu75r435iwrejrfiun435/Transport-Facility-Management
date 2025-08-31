import { Injectable } from '@angular/core';
import { Ride } from '../models/ride.model';
@Injectable({ providedIn: 'root' })
export class RideService {
  private rides: Ride[] = [];

  getRides(): Ride[] {
    return this.rides;
  }

  addRide(ride: Ride): boolean {
    const exists = this.rides.some(r =>
      r.ownerId === ride.ownerId &&
      r.time === ride.time &&
      r.vehicleNo === ride.vehicleNo
    );
    if (exists) return false;
    this.rides.push({ ...ride, bookedEmployeeIds: [] });
    return true;
  }

  bookRide(rideId: string, empId: string): boolean {
    const ride = this.rides.find(r => r.id === rideId);
    if (
      !ride ||
      ride.vacantSeats === 0 ||
      ride.ownerId === empId ||
      ride.bookedEmployeeIds.includes(empId)
    ) return false;
    ride.bookedEmployeeIds.push(empId);
    ride.vacantSeats--;
    return true;
  }

  filterRides(time: string, vehicleType?: string): Ride[] {
    const inputTime = new Date(`1970-01-01T${time}:00`);
    return this.rides.filter(r => {
      const rideTime = new Date(`1970-01-01T${r.time}:00`);
      const withinBuffer =
        Math.abs(inputTime.getTime() - rideTime.getTime()) <= 3600000;
      const matchesType = vehicleType ? r.vehicleType === vehicleType : true;
      return withinBuffer && matchesType && r.vacantSeats > 0;
    });
  }
}
