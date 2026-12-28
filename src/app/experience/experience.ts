import { Component } from '@angular/core';
import { JOBS } from '../data/profile';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
})
export class Experience {
  protected readonly jobs = JOBS;
}
