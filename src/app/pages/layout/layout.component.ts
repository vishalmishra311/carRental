import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

  isMenuOpen = false;
  router = inject(Router)
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
  admin() {
    this.router.navigateByUrl('/dashboard');
  }

}
