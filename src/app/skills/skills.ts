import { Component, computed, input } from '@angular/core';
import { byFocus, CERTIFICATES, Focus, SKILLS } from '../data/profile';
import { Tags } from '../tags/tags';

@Component({
  selector: 'app-skills',
  imports: [Tags],
  templateUrl: './skills.html',
})
export class Skills {
  readonly focus = input.required<Focus>();
  protected readonly certificates = CERTIFICATES;
  protected readonly groups = computed(() => byFocus(SKILLS, this.focus()));
}
