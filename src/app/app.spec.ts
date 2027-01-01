import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

async function open(url: string): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    providers: [provideRouter(routes, withComponentInputBinding())],
  });
  const harness = await RouterTestingHarness.create(url);
  return harness.routeNativeElement!.parentElement!;
}

const firstProject = (page: HTMLElement) => page.querySelector('#projects h3')?.textContent;

describe('Portfolio', () => {
  it('puts software projects first by default', async () => {
    expect(firstProject(await open('/'))).toContain('telemetry');
  });

  it('puts data projects first when the link asks for them', async () => {
    expect(firstProject(await open('/?for=data'))).toContain('Obesity');
  });

  it('sends old page addresses to the single page', async () => {
    expect((await open('/experience')).querySelector('#experience')).toBeTruthy();
  });

  it('links the telemetry project to its code and demo', async () => {
    const project = (await open('/')).querySelector('#projects article');
    const links = [...project!.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    expect(links).toEqual([
      'https://github.com/priyankamaroti/device-health-telemetry',
      'https://device-health-a145e.web.app/',
    ]);
  });

  it('has no empty links', async () => {
    const links = [...(await open('/')).querySelectorAll('a')];
    expect(links.length).toBeGreaterThan(0);
    expect(links.every((link) => !['', '#', null].includes(link.getAttribute('href')))).toBe(true);
  });
});
