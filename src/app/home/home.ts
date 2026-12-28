import { Component, computed, input } from '@angular/core';
import { About } from '../about/about';
import { Contact } from '../contact/contact';
import { Focus } from '../data/profile';
import { Experience } from '../experience/experience';
import { Projects } from '../projects/projects';
import { Sidebar } from '../sidebar/sidebar';
import { Skills } from '../skills/skills';

@Component({
  selector: 'app-home',
  imports: [Sidebar, About, Experience, Projects, Skills, Contact],
  template: `
    <div class="lg:grid lg:grid-cols-[26rem_1fr]">
      <app-sidebar [focus]="focus()" />
      <main class="mx-auto w-full max-w-3xl px-5 py-12 sm:px-10 lg:py-14">
        <app-about />
        <app-experience />
        <app-projects [focus]="focus()" />
        <app-skills [focus]="focus()" />
        <app-contact />
      </main>
    </div>
  `,
})
export class Home {
  /** Filled in by the router from the address, so /?for=data puts data work first. */
  readonly for = input<string>();
  protected readonly focus = computed<Focus>(() => (this.for() === 'data' ? 'data' : 'software'));
}
