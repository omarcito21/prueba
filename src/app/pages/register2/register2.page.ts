import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register2',
  templateUrl: './register2.page.html',
  styleUrls: ['./register2.page.scss'],
  standalone : false,
})
export class Register2Page {
  tipoId: string = '';
  celular: string = '';
  country: string = '';
  rol: string = '';

  constructor(private router: Router) {}

  finishRegister() {
    
    this.router.navigate(['/login']);
  }
}
