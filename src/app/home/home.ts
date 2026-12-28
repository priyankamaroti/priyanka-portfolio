import { Component, computed, input } from '@angular/core';
import { Contact } from '../contact/contact';
import { Focus } from '../data/profile';
import { Experience } from '../experience/experience';
import { Hero } from '../hero/hero';
import { Projects } from '../projects/projects';
import { SignalDemo } from '../signal-demo/signal-demo';
import { Skills } from '../skills/skills';

@Component({
  selector: 'app-home',
  imports: [Hero, SignalDemo, Projects, Experience, Skills, Contact],
  template: `
    <main>
      <app-hero [focus]="focus()" />
      <app-signal-demo />
      <app-projects [focus]="focus()" />
      <app-experience />
      <app-skills [focus]="focus()" />
    </main>
    <app-contact />
  `,
})
export class Home {
  /** Filled in by the router from the address, so /?for=data puts data work first. */
  readonly for = input<string>();
  protected readonly focus = computed<Focus>(() => (this.for() === 'data' ? 'data' : 'software'));
}
