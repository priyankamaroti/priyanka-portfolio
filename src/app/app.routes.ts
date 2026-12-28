import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { Home } from './home/home';

/** Keeps links to the old separate pages working by sending them to the matching section. */
const toSection = (path: string, fragment: string) => ({
  path,
  redirectTo: () => inject(Router).createUrlTree(['/'], { fragment }),
});

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home },
  toSection('experience', 'experience'),
  toSection('projects', 'projects'),
  toSection('skills', 'skills'),
  toSection('education', 'education'),
  toSection('contact', 'contact'),
  { path: '**', redirectTo: '' },
];
