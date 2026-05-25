import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

interface Skill {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  langService = inject(LanguageService);

  skills: Skill[] = [
    { name: 'Node.js',     icon: 'devicon-nodejs-plain colored' },
    { name: 'TypeScript',  icon: 'devicon-typescript-plain colored' },
    { name: 'Python',      icon: 'devicon-python-plain colored' },
    { name: 'SQL Server',  icon: 'devicon-microsoftsqlserver-plain colored' },
    { name: 'Angular',     icon: 'devicon-angularjs-plain colored' },
    { name: 'JavaScript',  icon: 'devicon-javascript-plain colored' },
    { name: 'HTML',        icon: 'devicon-html5-plain colored' },
    { name: 'CSS',         icon: 'devicon-css3-plain colored' },
    { name: 'GitHub',      icon: 'devicon-github-original colored' },
    { name: 'Jira',        icon: 'devicon-jira-plain colored' },
  ];

  get title(): string {
    return this.langService.lang() === 'es' ? 'Habilidades' : 'Skills';
  }
}
