import { Component } from '@angular/core';
import { JOBS } from '../data/profile';
import { Tags } from '../tags/tags';

@Component({
  selector: 'app-experience',
  imports: [Tags],
  templateUrl: './experience.html',
})
export class Experience {
  protected readonly jobs = JOBS;
}
