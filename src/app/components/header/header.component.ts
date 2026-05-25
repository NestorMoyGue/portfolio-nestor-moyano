import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  langService = inject(LanguageService);
  menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update(v => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  get t() {
    const isEs = this.langService.lang() === 'es';
    return {
      home: isEs ? 'Inicio' : 'Home',
      about: isEs ? 'Sobre mí' : 'About',
      skills: isEs ? 'Habilidades' : 'Skills',
      contact: isEs ? 'Contacto' : 'Contact',
      menuOpen: isEs ? 'Cerrar menú' : 'Close menu',
      menuClosed: isEs ? 'Abrir menú' : 'Open menu',
      switchLang: isEs ? 'Cambiar a inglés' : 'Switch to Spanish',
    };
  }
}
