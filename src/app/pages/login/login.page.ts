import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { NavController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {

  loginForm!: FormGroup;
  email = new FormControl('', [Validators.required, Validators.email]);
  password = new FormControl('', [Validators.required, Validators.minLength(6)]);

  constructor(
    private fb: FormBuilder,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: this.email,
      password: this.password,
    });
  }

  async onlogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      const toast = await this.toastCtrl.create({
        message: 'Por favor completa todos los campos correctamente.',
        duration: 2000,
        color: 'danger',
        position: 'bottom'
      });
      await toast.present();
      return;
    }

    const toast = await this.toastCtrl.create({
      message: 'Inicio de sesión exitoso 👌',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();

    this.navCtrl.navigateRoot('/home');
  }
}

