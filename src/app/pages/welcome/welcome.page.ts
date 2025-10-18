import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  standalone: false,
})
export class WelcomePage {
  showMessage = false;

  constructor(private navCtrl: NavController) {}

  goToLogin() {
    this.showMessage = true;
    console.log('Entraste al login');
    // Navega después de un pequeño retraso para que el mensaje aparezca un instante
    setTimeout(() => {
      this.navCtrl.navigateForward('/login');
    }, 1000);
  }
}
