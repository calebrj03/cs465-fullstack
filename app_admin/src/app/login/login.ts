import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onLogin(): void {
    this.errorMessage = '';

    const credentials = {
      email: this.email,
      password: this.password
    };

    this.http.post<{ token: string }>(
      'http://localhost:3000/api/login',
      credentials
    ).subscribe({
      next: (response) => {
        // Store the JWT token
        sessionStorage.setItem('travlr-token', response.token);

        // Redirect to the trip listing
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.errorMessage = 'Invalid email or password.';
      }
    });
  }
}