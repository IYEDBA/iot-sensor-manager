import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  // Menu ouvert ou fermé sur téléphone
  menuOpen = signal(false);

  toggle() {
    this.menuOpen.update((open) => !open);
  }

  close() {
    this.menuOpen.set(false);
  }
}