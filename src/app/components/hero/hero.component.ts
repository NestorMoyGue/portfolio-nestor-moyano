import {
  Component, ElementRef, ViewChild,
  inject, effect, OnDestroy, Injector
} from '@angular/core';
import { CommonModule } from '@angular/common';
import Typed from 'typed.js';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent implements OnDestroy {
  @ViewChild('typedElement', { static: true }) typedElement!: ElementRef;
  private typed: Typed | null = null;

  langService = inject(LanguageService);
  private injector = inject(Injector);

  constructor() {
    effect(() => {
      const lang = this.langService.lang();
      this.initTyped(lang);
    }, { injector: this.injector });
  }

  ngOnDestroy(): void {
    this.typed?.destroy();
  }

  private initTyped(lang: 'es' | 'en'): void {
    if (!this.typedElement) return;
    this.typed?.destroy();
    this.typedElement.nativeElement.innerHTML = '';
    const text = lang === 'es' ? 'Hola, soy Néstor Moyano' : "Hi, I'm Néstor Moyano";
    this.typed = new Typed(this.typedElement.nativeElement, {
      strings: [text],
      typeSpeed: 35,
      showCursor: true,
      cursorChar: '|',
      loop: false,
    });
  }

  get t() {
    const isEs = this.langService.lang() === 'es';
    return {
      subtitle: isEs ? 'Desarrollador Full Stack · Node.js · Angular · TypeScript'
        : 'Full Stack Developer · Node.js · Angular · TypeScript',
      ctaAbout: isEs ? 'Conocer mi perfil' : 'View Profile',
      ctaContact: isEs ? 'Contactarme' : 'Contact Me',
      ctaLinkedIn: isEs ? 'Ver LinkedIn' : 'View LinkedIn',
      available: isEs ? 'Disponible para nuevas oportunidades' : 'Open to new opportunities',
    };
  }
}
