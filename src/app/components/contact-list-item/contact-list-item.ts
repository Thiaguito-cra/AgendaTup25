import { Component, inject, input, output } from '@angular/core';
import { Contact } from '../../interfaces/contacto';
import { ContactsService } from '../../services/contacts-services';
import { RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact-list-item',
  standalone: true, 
  imports: [RouterModule],
  templateUrl: './contact-list-item.html',
  styleUrl: './contact-list-item.scss'
})
export class ContactListItem {
  index = input.required<number>();
  contacto = input.required<Contact>();
  
  contactsService = inject(ContactsService);
  
  onDelete = output<number>(); 

  async deleteContact() {

    const result = await Swal.fire({
      title: '¿Estás seguro que queres eliminar un contacto?',
      text: "¡No podrás revertir esto despues !",
      icon: 'warning',
      showCancelButton: true,
      background: '#2c2a28', // Fondo
      color: '#e0e0e0',      // Texto
      confirmButtonColor: '#7f1d1d', // Color de peligro (rojo oscuro)
      cancelButtonColor: '#4b5563', // Color de cancelar (gris)
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      const deleted = await this.contactsService.deleteContact(this.contacto().id);
      
      if (deleted) {
        this.onDelete.emit(this.contacto().id); 
        Swal.fire({
          title: '¡Eliminado!',
          text: 'El contacto ha sido eliminado.',
          icon: 'success',
          background: '#2c2a28', 
          color: '#e0e0e0',      
          confirmButtonColor: '#807060' 
        });
      } else {
        Swal.fire({
          title: 'Error',
          text: 'Hubo un problema al eliminar el contacto.',
          icon: 'error',
          background: '#2c2a28', 
          color: '#e0e0e0',     
          confirmButtonColor: '#807060' 
        });
      }
    }
  }
}
