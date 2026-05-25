import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  email = 'nestormoyanoguevara@gmail.com';
  contactForm: FormGroup;
  isSubmitted = false;
  isLoading = false;
  submitSuccess = false;

  langService = inject(LanguageService);

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(3)]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  get f() { return this.contactForm.controls; }

  get t() {
    const isEs = this.langService.lang() === 'es';
    return {
      title: isEs ? 'Contacto' : 'Contact',
      subtitle: isEs ? '¿Tienes un proyecto en mente? Hablemos.' : 'Have a project in mind? Let\'s talk.',
      direct: isEs ? 'También puedes escribirme a:' : 'You can also reach me at:',
      linkedin: isEs ? 'O encontrarme en LinkedIn:' : 'Or connect with me on LinkedIn:',
      nameLbl: isEs ? 'Nombre *' : 'Name *',
      namePh: isEs ? 'Tu nombre completo' : 'Your full name',
      nameReq: isEs ? 'El nombre es requerido' : 'Name is required',
      nameMin: isEs ? 'Mínimo 2 caracteres' : 'Minimum 2 characters',
      emailLbl: 'Email *',
      emailPh: 'tu@email.com',
      emailReq: isEs ? 'El email es requerido' : 'Email is required',
      emailInvalid: isEs ? 'Email no válido' : 'Invalid email',
      subjectLbl: isEs ? 'Asunto *' : 'Subject *',
      subjectPh: isEs ? 'Asunto del mensaje' : 'Message subject',
      subjectReq: isEs ? 'El asunto es requerido' : 'Subject is required',
      subjectMin: isEs ? 'Mínimo 3 caracteres' : 'Minimum 3 characters',
      messageLbl: isEs ? 'Mensaje *' : 'Message *',
      messagePh: isEs ? 'Escribe tu mensaje aquí...' : 'Write your message here...',
      messageReq: isEs ? 'El mensaje es requerido' : 'Message is required',
      messageMin: isEs ? 'Mínimo 10 caracteres' : 'Minimum 10 characters',
      send: isEs ? 'Enviar mensaje' : 'Send message',
      sending: isEs ? 'Enviando...' : 'Sending...',
      successMsg: isEs ? 'Mensaje enviado. Me pondré en contacto pronto.' : 'Message sent. I\'ll get back to you soon.',
    };
  }

  onSubmit(): void {
    this.isSubmitted = true;
    if (this.contactForm.valid) {
      this.isLoading = true;
      setTimeout(() => {
        this.contactForm.reset();
        this.isSubmitted = false;
        this.isLoading = false;
        this.submitSuccess = true;
        setTimeout(() => (this.submitSuccess = false), 4000);
      }, 800);
    }
  }
}
