import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {

  newTrip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(
    private tripDataService: TripData,
    private router: Router
  ) {}

  public addTrip(): void {
    this.tripDataService.addTrip(this.newTrip).subscribe({
      next: () => {
        console.log('Trip added successfully');
        this.router.navigate(['/']);
      },
      error: (error: any) => {
        console.error('FULL ERROR:', error);
        console.error('SERVER ERROR:', error.error);
        console.error('STATUS:', error.status);
      }
    });
  }
}