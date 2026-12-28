import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Focus, INTRO, LINKS, SECTIONS } from '../data/profile';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  readonly focus = input.required<Focus>();
  protected readonly intro = computed(() => INTRO[this.focus()]);
  protected readonly links = LINKS;
  protected readonly sections = SECTIONS;
  protected readonly active = signal(SECTIONS[0].id);

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Highlights the menu item for the section being read.
    afterNextRender(() => {
      const update = () => this.active.set(this.currentSection());
      addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => removeEventListener('scroll', update));
      update();
    });
  }

  private currentSection(): string {
    const page = document.documentElement;
    const atBottom =
      page.scrollHeight > innerHeight && scrollY + innerHeight >= page.scrollHeight - 4;
    if (atBottom) {
      return SECTIONS[SECTIONS.length - 1].id;
    }
    const passed = SECTIONS.filter(({ id }) => {
      const section = document.getElementById(id);
      return section !== null && section.getBoundingClientRect().top <= innerHeight / 3;
    });
    return (passed[passed.length - 1] ?? SECTIONS[0]).id;
  }
}
