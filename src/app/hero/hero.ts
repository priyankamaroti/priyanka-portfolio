import { Component, computed, input } from '@angular/core';
import { Focus, HEADLINES, LINKS } from '../data/profile';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
})
export class Hero {
  readonly focus = input.required<Focus>();
  protected readonly headline = computed(() => HEADLINES[this.focus()]);
  protected readonly links = LINKS;
}
