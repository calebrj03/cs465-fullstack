import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-edit-trip',
  styleUrl: './edit-trip.css',
  templateUrl: './edit-trip.html',
})
export class EditTrip implements OnInit {

  trip: Trip = {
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
    private route: ActivatedRoute,
    private router: Router,
    private tripDataService: TripData,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const tripCode = this.route.snapshot.paramMap.get('tripCode');

    if (tripCode) {
      this.tripDataService.getTrip(tripCode).subscribe({
        next: (value: Trip[]) => {
          if (value.length > 0) {
            this.trip = value[0];
            console.log('Trip loaded for editing:', this.trip);
            this.changeDetectorRef.detectChanges();
          }
        },
        error: (error: any) => {
          console.error('Error loading trip:', error);
        }
      });
    }
  }

  public updateTrip(): void {
    this.tripDataService.updateTrip(this.trip).subscribe({
      next: () => {
        console.log('Trip updated successfully');
        this.router.navigate(['/']);
      },
      error: (error: any) => {
        console.error('Error updating trip:', error);
      }
    });
  }
}