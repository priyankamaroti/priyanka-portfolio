import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <h2 id="about-title" class="section-title">About</h2>
      <div class="space-y-4 text-lg">
        <p>
          I'm a computer science graduate in Hyderabad, working as a Software Developer Intern at
          Unifive Technology. I build reusable Angular and TypeScript components for AI Kaksha, a
          school management platform.
        </p>
        <p>
          Before that I worked in product operations at Osmosys, where I tracked down defects and
          checked data across seven product modules, and trained machine learning models as an
          intern at IIT Guwahati. That's why I care about whether the numbers on a screen are right,
          as well as how the screen works.
        </p>
        <p>I'm looking for software development and data analyst roles.</p>
      </div>
    </section>
  `,
})
export class About {}
