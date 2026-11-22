
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';

@Component({
  imports: [CommonModule, FormsModule, RouterLink, TripCard],
  selector: 'app-trip-listing',
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html',
})
export class TripListing implements OnInit {
  // Original trip data from MongoDB
  trips: Trip[] = [];

  // Trips displayed after searching and sorting
  filteredTrips: Trip[] = [];

  // Search and sorting options
  searchTerm: string = '';
  sortOption: string = 'default';
  maxPrice: number | null = null;

  constructor(
    private tripDataService: TripData,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.tripDataService.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips = value;

        // Apply current search and sorting settings
        this.searchTrips();

        console.log('Trips loaded:', value);

        // Refresh the view after API data arrives
        this.changeDetectorRef.detectChanges();
      },
      error: (error: any) => {
        console.error('Error loading trips:', error);
      }
    });
  }

  // Search and sort travel packages
searchTrips(): void {
  const search = this.searchTerm.trim().toLowerCase();

  // Search trips by name or trip code and filter by price
  this.filteredTrips = this.trips.filter((trip) => {
    const matchesSearch =
      trip.name.toLowerCase().includes(search) ||
      trip.code.toLowerCase().includes(search);

    const price = Number(trip.perPerson);

    const matchesPrice =
      this.maxPrice === null ||
      this.maxPrice <= 0 ||
      (Number.isFinite(price) && price <= this.maxPrice);

    return matchesSearch && matchesPrice;
  });

  // Sort the matching trips
  switch (this.sortOption) {
    case 'name-asc':
      this.filteredTrips.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
      break;

    case 'name-desc':
      this.filteredTrips.sort((a, b) =>
        b.name.localeCompare(a.name)
      );
      break;

    case 'price-asc':
      this.filteredTrips.sort((a, b) =>
        Number(a.perPerson) - Number(b.perPerson)
      );
      break;

    case 'price-desc':
      this.filteredTrips.sort((a, b) =>
        Number(b.perPerson) - Number(a.perPerson)
      );
      break;
  }

  this.changeDetectorRef.detectChanges();
}

}
