import { Component, inject } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Auth } from '../../services/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-logged-layout',
  standalone: true, 
  imports: [RouterOutlet, RouterModule],
  templateUrl: './logged-layouts.html',
  styleUrl: './logged-layouts.scss'
})
export class LoggedLayout {
  authService = inject(Auth);

  logout() {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "Serás redirigido a la página de inicio de sesión.",
      icon: "warning",
      showCancelButton: true,
      background: '#2c2a28', 
      color: '#e0e0e0', 
      confirmButtonColor: "#7f1d1d", 
      cancelButtonColor: "#4b5563",
      confirmButtonText: "Sí, cerrar sesión",
      cancelButtonText: "Cancelar"
    }).then((result) => {
      if (result.isConfirmed) {
        this.authService.logout();

        Swal.fire({
          title: "¡Sesión cerrada!",
          text: "Has cerrado sesión exitosamente.",
          icon: "success",
          background: '#2c2a28', 
          color: '#e0e0e0',      
          confirmButtonColor: '#807060' 
        });
      }
    });
  }
}
