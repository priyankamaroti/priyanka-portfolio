import { Component, computed, input } from '@angular/core';
import { byFocus, Focus, SKILLS } from '../data/profile';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
})
export class Skills {
  readonly focus = input.required<Focus>();
  protected readonly groups = computed(() => byFocus(SKILLS, this.focus()));
}
