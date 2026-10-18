import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripData {
  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // Get the JWT token from session storage
  private getAuthHeaders(): HttpHeaders {
    const token = sessionStorage.getItem('travlr-token');

    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`
    });
  }

  // GET all trips (public)
  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(
      `${this.apiBaseUrl}/trips`
    );
  }

  // GET one trip by trip code (public)
  getTrip(tripCode: string): Observable<Trip[]> {
    return this.http.get<Trip[]>(
      `${this.apiBaseUrl}/trips/${tripCode}`
    );
  }

  // POST a new trip (requires authentication)
  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(
      `${this.apiBaseUrl}/trips`,
      trip,
      {
        headers: this.getAuthHeaders()
      }
    );
  }

  // PUT an existing trip (requires authentication)
  updateTrip(trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiBaseUrl}/trips/${trip.code}`,
      trip,
      {
        headers: this.getAuthHeaders()
      }
    );
  }
}