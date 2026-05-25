import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  langService = inject(LanguageService);

  get t() {
    const isEs = this.langService.lang() === 'es';
    return {
      title: isEs ? 'Sobre mí' : 'About Me',
      summary: isEs
        ? 'Desarrollador Full Stack con 3+ años de experiencia construyendo sistemas médicos y administrativos de alto impacto. Especializado en Node.js, TypeScript, Angular y SQL Server. Diseño APIs REST escalables, optimizo el rendimiento de bases de datos y automatizo procesos críticos de negocio, reduciendo incidencias en producción y mejorando la eficiencia operativa.'
        : 'Full Stack Developer with 3+ years of experience building high-impact medical and administrative systems. Specialized in Node.js, TypeScript, Angular, and SQL Server. I architect scalable REST APIs, optimize database performance, and automate critical business processes, reducing production incidents and improving operational efficiency.',
      expTitle: isEs ? 'Experiencia' : 'Experience',
      expRole: isEs ? 'Desarrollador Full Stack' : 'Full Stack Developer',
      present: isEs ? 'Presente' : 'Present',
      eduTitle: isEs ? 'Educación' : 'Education',
      coursesTitle: isEs ? 'Formación' : 'Training',
      bullets: isEs ? [
        'Desarrollé sistemas de gestión médica y administrativa end-to-end, cubriendo módulos de turnos, autorizaciones y consumos',
        'Diseñé e implementé APIs REST seguras con autenticación JWT y documentación OpenAPI/Swagger, garantizando contratos de integración claros',
        'Modelé esquemas de bases de datos relacionales y optimicé consultas SQL mediante Sequelize ORM y Stored Procedures en SQL Server',
        'Implementé lógica de negocio compleja: validaciones de reglas, gestión de flujos de estado e integraciones entre plataformas médicas',
        'Desarrollé componentes Angular con formularios dinámicos, validaciones reactivas y manejo de estados',
        'Construí sistemas de mensajería automatizada con plantillas dinámicas para WhatsApp y Email',
        'Refactoricé código legacy mejorando rendimiento, legibilidad y mantenibilidad del sistema',
        'Reduje incidentes críticos en producción mediante análisis de errores en SQL Server y resolución de bugs complejos',
        'Elaboré documentación técnica y funcional para equipos de desarrollo y usuarios finales',
        'Gestioné tareas con Jira y mantuve control de versiones con Git en flujos de trabajo colaborativos',
      ] : [
        'Built end-to-end medical and administrative management systems covering scheduling, authorizations, and consumption modules',
        'Designed and implemented secure REST APIs with JWT authentication and OpenAPI/Swagger documentation, ensuring clear integration contracts',
        'Modeled relational database schemas and optimized SQL queries using Sequelize ORM and SQL Server Stored Procedures',
        'Implemented complex business logic including rule validations, state-flow management, and cross-platform medical integrations',
        'Developed Angular components featuring dynamic reactive forms, validations, and state management',
        'Built automated messaging systems with dynamic templates for WhatsApp and Email channels',
        'Refactored legacy code to improve performance, readability, and long-term maintainability',
        'Reduced critical production incidents through systematic SQL Server error analysis and complex bug resolution',
        'Authored technical and functional documentation for development teams and end users',
        'Managed tasks and workflows via Jira; maintained version control with Git in collaborative team environments',
      ],
    };
  }
}
