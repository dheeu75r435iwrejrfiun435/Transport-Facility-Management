import { Component, Input } from '@angular/core';
import { RideService } from '../../services/ride.service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-book-ride',
  standalone: true,
  imports: [FormsModule,RouterModule],
  templateUrl: './book-ride.html',
  styleUrl: './book-ride.css'
})
export class BookRide {
  @Input() rideId: string | null=null;
  empId: string = '';
  errorMessage = '';
  successMsg = '';

  constructor(private rideService: RideService,private route: ActivatedRoute) {}

  ngOnInit() {
    if (!this.rideId) {
      this.rideId = this.route.snapshot.paramMap.get('id');
    }  }

  // goBack() {
  //   this.router.navigate(['/ride-list']);
  // }

  onBook() {
    if (!this.rideId) {
      this.errorMessage = 'No ride selected to book.';
      this.successMsg = '';
      return;
    }
    const success = this.rideService.bookRide(this.rideId, this.empId);
    if (success) {
      this.successMsg = 'Ride booked successfully!';
      this.errorMessage = '';
    } else {
      this.errorMessage = 'Booking failed. Possible causes: Already booked, you are the owner, or no seats left.';
      this.successMsg = '';
    }
  }
}
