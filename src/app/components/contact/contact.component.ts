import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
  contactForm: FormGroup;
  isSubmitted = false;
  isLoading = false;
  submitSuccess = false;
  submitError = false;

  langService = inject(LanguageService);

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(3)]],
      message: ['', [Validators.required, Validators.minLength(10)]],
      'bot-field': [''],
    });
  }

  get f() { return this.contactForm.controls; }

  get t() {
    const isEs = this.langService.lang() === 'es';
    return {
      title: isEs ? 'Contacto' : 'Contact',
      subtitle: isEs
        ? 'Si tenés un proyecto en mente, contactame y conversemos.'
        : 'If you have a project in mind, get in touch and let\'s talk.',
      linkedinTitle: 'LinkedIn',
      linkedinCta: isEs ? 'Ver perfil' : 'View profile',
      responseTitle: isEs ? 'Respuesta' : 'Response',
      responseMeta: isEs ? 'Respondo a la brevedad.' : 'I reply as soon as possible.',
      formTitle: isEs ? 'Enviame un mensaje' : 'Send me a message',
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
      successTitle: isEs ? 'Mensaje enviado correctamente' : 'Message sent successfully',
      successMsg: isEs
        ? 'Gracias por tu mensaje. Ya lo recibí y voy a revisarlo a la brevedad.'
        : 'Thanks for reaching out. Your message has been received and I will review it shortly.',
      successAction: isEs ? 'Enviar otro mensaje' : 'Send another message',
      errorMsg: isEs ? 'Hubo un problema al enviar el mensaje. Intenta nuevamente.' : 'There was a problem sending your message. Please try again.',
      honeypot: isEs ? 'No completar este campo' : 'Do not fill out this field',
    };
  }

  private encode(data: Record<string, string>): string {
    return new URLSearchParams(data).toString();
  }

  resetFormState(): void {
    this.contactForm.reset();
    this.isSubmitted = false;
    this.isLoading = false;
    this.submitSuccess = false;
    this.submitError = false;
  }

  async onSubmit(): Promise<void> {
    this.isSubmitted = true;
    this.submitError = false;

    if (this.contactForm.invalid) {
      return;
    }

    this.isLoading = true;

    const { name, email, subject, message, ['bot-field']: botField } = this.contactForm.getRawValue();
    const payload = {
      'form-name': 'contact',
      'bot-field': botField ?? '',
      name: name ?? '',
      email: email ?? '',
      subject: subject ?? '',
      message: message ?? '',
    };

    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: this.encode(payload),
      });

      this.contactForm.reset();
      this.isSubmitted = false;
      this.submitSuccess = true;
    } catch {
      this.submitError = true;
    } finally {
      this.isLoading = false;
    }
  }
}
