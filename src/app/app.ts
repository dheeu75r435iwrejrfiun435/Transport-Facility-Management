import { CommonModule } from '@angular/common';
import { Component,signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AddRide } from "./add-ride/add-ride/add-ride";
import { RideList } from "./ride-list/ride-list/ride-list";
import { BookRide } from "./book-ride/book-ride/book-ride";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private router: Router) {}

  selectedRideId: string | null = null;

  onRideSelected(rideId: string) {
    this.selectedRideId = rideId;
  }

  onBookingCompleted() {
    this.selectedRideId = null;
  }

  onRideAdded() {
    this.router.navigate(['/ride-list']);
  }

  // Called when a ride is selected and booking confirmed
  onBookingConfirmed(rideId: string) {
    this.router.navigate(['/book-ride', rideId]);
  }

}
