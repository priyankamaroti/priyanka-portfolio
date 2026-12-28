import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { byFocus, Focus, PROJECTS } from '../data/profile';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.html',
})
export class Projects {
  readonly focus = input.required<Focus>();
  protected readonly projects = computed(() => byFocus(PROJECTS, this.focus()));
  protected readonly options: { value: Focus; label: string }[] = [
    { value: 'software', label: 'Software first' },
    { value: 'data', label: 'Data first' },
  ];
}
