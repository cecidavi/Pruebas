import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);

  form = this.fb.group({
    username: [''],
    password: ['']
  });

login() {
  const { username, password } = this.form.value;
  if (!username || !password) return;

  this.auth.login(username, password).subscribe({
    next: tokens => {
      this.auth.saveTokens(tokens);
      location.href = '/empleados'; // redirige a la lista de empleados
    },
    error: err => alert('Error de login: ' + (err.error?.detail || ''))
  });
}
}
