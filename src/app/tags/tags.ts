import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tags',
  template: `
    <ul class="mt-4 flex flex-wrap gap-2" aria-label="Tools and skills used">
      @for (tag of tags(); track tag) {
        <li class="rounded bg-blush px-2.5 py-1 text-sm font-medium text-berry-dark">{{ tag }}</li>
      }
    </ul>
  `,
})
export class Tags {
  readonly tags = input.required<string[]>();
}
