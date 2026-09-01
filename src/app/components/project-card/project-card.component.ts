import { Component, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../../interfaces/project.interface';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss'
})
export class ProjectCardComponent {
  projectData: InputSignal<Project> = input.required<Project>();
  routePrefix = input('projects');

  projectSlug(): string {
    return this.projectData().slug ?? this.projectData().title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
}
