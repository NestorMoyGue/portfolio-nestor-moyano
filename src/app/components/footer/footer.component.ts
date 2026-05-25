import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  langService = inject(LanguageService);
  year = new Date().getFullYear();

  get rights(): string {
    return this.langService.lang() === 'es'
      ? 'Todos los derechos reservados.'
      : 'All rights reserved.';
  }
}
