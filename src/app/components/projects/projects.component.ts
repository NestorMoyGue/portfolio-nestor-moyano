import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  langService = inject(LanguageService);

  get t() {
    const isEs = this.langService.lang() === 'es';
    return {
      title:       isEs ? 'Proyectos'   : 'Projects',
      subtitle:    isEs
        ? 'Proyectos personales en desarrollo. Vuelve pronto para verlos en detalle.'
        : 'Personal projects in development. Check back soon to see them in detail.',
      inProgress:  isEs ? 'En desarrollo' : 'In Progress',
      comingSoon:  isEs ? 'Próximamente'  : 'Coming Soon',
      p1Title:     isEs ? 'API REST – Sistema de Gestión'    : 'REST API – Management System',
      p1Desc:      isEs
        ? 'API robusta con Node.js, autenticación JWT, documentación OpenAPI/Swagger y SQL Server.'
        : 'Robust API with Node.js, JWT authentication, OpenAPI/Swagger docs, and SQL Server.',
      p2Title:     isEs ? 'Dashboard SPA – Angular'           : 'SPA Dashboard – Angular',
      p2Desc:      isEs
        ? 'Panel de administración con Angular, formularios dinámicos y visualización de datos.'
        : 'Admin panel with Angular, dynamic forms, and data visualization.',
    };
  }
}
