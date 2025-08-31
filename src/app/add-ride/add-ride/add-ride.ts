import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RideService } from '../../services/ride.service';
import { Ride } from '../../models/ride.model';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-ride',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,RouterModule],
  templateUrl: './add-ride.html',
  styleUrls:  ['./add-ride.css'],
})
export class AddRide {
  ride: Ride = {
    id: Math.random().toString(16).slice(2),
    ownerId: '',
    vehicleType: 'Bike',
    vehicleNo: '',
    vacantSeats: 1,
    time: '',
    pickUpPoint: '',
    destination: '',
    bookedEmployeeIds: [],
  };
  errorMessage = '';

  constructor(private rideService: RideService,
    private router: Router) {}

  onSubmit() {
    const success = this.rideService.addRide({ ...this.ride });
    // this.router.navigate(['/ride-list']);
    if (!success) {
      this.errorMessage = 'Ride already exists or invalid data.';
    } else {
      this.errorMessage = '';
      this.router.navigate(['/ride-list'],{ replaceUrl: true });
      // Optionally reset the form
    }
  }
}
