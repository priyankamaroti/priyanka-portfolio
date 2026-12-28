import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <h2 id="about-title" class="section-title">About</h2>
      <div class="space-y-4 text-lg">
        <p>
          I'm a computer science graduate from KIIT, based in Hyderabad. I like working where
          software and data meet: building something people can use, and making sure the information
          it shows them is right.
        </p>
        <p>
          I'm at my best tracking down a problem. I want to know why something broke, not just how
          to make the error go away. I also enjoy explaining technical things in plain language, so
          developers and everyone else can work from the same picture.
        </p>
        <p>
          Outside of code, I've been a delegate at Model United Nations, which taught me to research
          quickly, listen, and argue a point calmly.
        </p>
        <p>I'm looking for software development and data analyst roles.</p>
      </div>
    </section>
  `,
})
export class About {}
