import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Ride } from '../../models/ride.model';
import { RideService } from '../../services/ride.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-ride-list',
  imports: [ReactiveFormsModule,FormsModule,CommonModule,RouterModule],
  templateUrl: './ride-list.html',
  styleUrl: './ride-list.css'
})
export class RideList {
  @Output() rideSelected = new EventEmitter<string>();
  rides: Ride[] = [];
  filteredRides: Ride[] = [];
  filterType: string = '';
  selectedTime: string = '';
  errorMessage: string = '';
  selectedRideId: string | null = null;
  bookingEmpId: string = '';
  bookingMessage: string = '';

  constructor(private rideService: RideService,private router: Router) {}

  ngOnInit() {
    this.loadAllRides();
  }

  loadAllRides() {
    this.rides = this.rideService.getRides();
    this.applyFilters();
  }

  // goBack() {
  //   this.router.navigate(['/add-ride']);
  // }


  /**
   * Apply filters: time buffer and vehicle type
   */
  applyFilters() {
    if (!this.selectedTime) {
      // If no time selected, show rides for current day with vacant seats > 0
      this.filteredRides = this.rides.filter((r) => r.vacantSeats > 0);
      if (this.filterType) {
        this.filteredRides = this.filteredRides.filter(
          (r) => r.vehicleType === this.filterType
        );
      }
      return;
    }

    const inputTime = new Date(`1970-01-01T${this.selectedTime}:00`);
    const bufferMs = 60 * 60 * 1000; // 60 minutes buffer in milliseconds

    this.filteredRides = this.rides.filter((r) => {
      if (r.vacantSeats <= 0) return false;
      if (this.filterType && r.vehicleType !== this.filterType) return false;

      const rideTime = new Date(`1970-01-01T${r.time}:00`);
      const diff = Math.abs(rideTime.getTime() - inputTime.getTime());
      return diff <= bufferMs;
    });
  }

  /**
   * Called when vehicle type filter changes
   */
  onFilterTypeChange(type: string) {
    this.filterType = type;
    this.applyFilters();
  }

  /**
   * Called when time filter changes
   */
  onTimeChange(time: string) {
    this.selectedTime = time;
    this.applyFilters();
  }

  /**
   * Select a ride for booking
   */
  selectRide(rideId: string) {
    this.selectedRideId = rideId;
    this.bookingEmpId = '';
    this.bookingMessage = '';
    this.errorMessage = '';
    this.rideSelected.emit(rideId);
  }

  /**
   * Book the selected ride with entered employee ID
   */
  bookSelectedRide() {
    if (!this.selectedRideId) {
      this.errorMessage = 'Please select a ride first.';
      return;
    }
    if (!this.bookingEmpId) {
      this.errorMessage = 'Please enter your Employee ID.';
      return;
    }
    const success = this.rideService.bookRide(this.selectedRideId, this.bookingEmpId);
    if (success) {
      this.bookingMessage = 'Ride booked successfully!';
      this.errorMessage = '';
      this.loadAllRides(); // reload rides & filtered list to update vacant seats
      this.router.navigate(['/book-ride', this.selectedRideId]);
    } else {
      this.errorMessage =
        'Booking failed. Possible reasons: You are the owner, already booked, or no seats available.';
      this.bookingMessage = '';
    }
  }

  /**
   * Clear selected ride and reset booking form
   */
  clearSelection() {
    this.selectedRideId = null;
    this.bookingEmpId = '';
    this.errorMessage = '';
    this.bookingMessage = '';
  }

}
