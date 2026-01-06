import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  router = inject(Router);

  loginobj = {
    username: '',
    password: '',
  }

  loginPage() {
    if (this.loginobj.username != "" && this.loginobj.password != "") {
      this.router.navigateByUrl("/search");
      alert("Login Successfull");
    }

    else {
      alert("Invalid id Password Enter");
    }
  }


}
