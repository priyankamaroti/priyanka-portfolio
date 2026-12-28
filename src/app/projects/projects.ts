import { Component, computed, input } from '@angular/core';
import { byFocus, Focus, PROJECTS } from '../data/profile';
import { SignalDemo } from '../signal-demo/signal-demo';
import { Tags } from '../tags/tags';

@Component({
  selector: 'app-projects',
  imports: [SignalDemo, Tags],
  templateUrl: './projects.html',
})
export class Projects {
  readonly focus = input.required<Focus>();
  protected readonly projects = computed(() => byFocus(PROJECTS, this.focus()));
}
