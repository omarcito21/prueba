import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal } from '@ionic/angular';

interface EventForm {
  name: string;
  date: string;
  location: string;
  description: string;
  image?: File;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  @ViewChild('modal') modal!: IonModal;
  
  selectedSegment: string = 'all';
  eventForm: EventForm = {
    name: '',
    date: '',
    location: '',
    description: ''
  };

  constructor() { }

  ngOnInit() {
  }

  async openNewEventModal() {
    if (this.modal) {
      await this.modal.present();
    }
  }

  // Función para manejar la subida de imágenes
  async uploadImage(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.eventForm.image = input.files[0];
      // Aquí podrías agregar previsualización de la imagen si lo deseas
      console.log('Imagen seleccionada:', this.eventForm.image.name);
    }
  }

  // Función para crear un nuevo evento
  async createEvent(event: Event) {
    event.preventDefault();
    try {
      // Aquí iría la lógica para enviar el evento al backend
      console.log('Datos del evento a crear:', this.eventForm);
      await this.modal.dismiss();
      // Resetear el formulario
      this.eventForm = {
        name: '',
        date: '',
        location: '',
        description: ''
      };
    } catch (error) {
      console.error('Error al crear el evento:', error);
    }
  }

  // Función para manejar el cambio de segmento
  segmentChanged(event: CustomEvent) {
    this.selectedSegment = event.detail.value;
    // Aquí podrías agregar la lógica para filtrar los eventos
    console.log('Segmento seleccionado:', this.selectedSegment);
  }

  // Función para manejar la búsqueda
  handleSearch(event: CustomEvent) {
    const query = event.detail.value.toLowerCase();
    // Aquí podrías agregar la lógica para filtrar los eventos por búsqueda
    console.log('Búsqueda:', query);
  }
}
