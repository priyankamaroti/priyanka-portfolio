import { Component, signal } from '@angular/core';
import { LINKS } from '../data/profile';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly links = LINKS;
  protected readonly copyLabel = signal('Copy email address');

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      this.copyLabel.set('Copied');
    } catch {
      this.copyLabel.set('Select the address to copy it');
    }
    setTimeout(() => this.copyLabel.set('Copy email address'), 2500);
  }
}
