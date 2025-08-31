export interface Ride {
  id: string;
  ownerId: string;
  vehicleType: 'Bike' | 'Car';
  vehicleNo: string;
  vacantSeats: number;
  time: string;
  pickUpPoint: string;
  destination: string;
  bookedEmployeeIds: string[];
}
