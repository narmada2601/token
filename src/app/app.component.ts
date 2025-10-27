import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  email: string = '';
  password: string = '';
  message: string = '';
  success: boolean = false;

  constructor(private http: HttpClient) {}

  onSubmit(): void {
    this.http.post<{ message: string; token: string }>('https://localhost:5059/api/auth/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        this.success = true;
        this.message = res.message;
        localStorage.setItem('jwtToken', res.token);
      },
      error: () => {
        this.success = false;
        this.message = 'Login failed: invalid credentials.';
      }
    });
  }
}
