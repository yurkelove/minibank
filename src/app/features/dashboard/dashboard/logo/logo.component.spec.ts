import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogoComponent } from './logo.component';

@Component({
  imports: [LogoComponent],
  template: `<app-logo
    [title]="hide() ? 'Show' : 'Hide'"
    [hidden]="hide()"
    (hideEventLogo)="toggle()"
  />`,
})
class HostComponent {
  hide = signal(false);
  toggle() {
    this.hide.update((c) => !c);
  }
}

describe('LogoComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows the image and "Hide" button initially', () => {
    expect(el.querySelector('img')).toBeTruthy();
    expect(el.querySelector('button')?.textContent?.trim()).toBe('Hide');
  });

  it('toggles the image on button click via output', async () => {
    el.querySelector('button')!.click();
    await fixture.whenStable();
    expect(el.querySelector('img')).toBeNull();
    expect(el.querySelector('button')?.textContent?.trim()).toBe('Show');

    el.querySelector('button')!.click();
    await fixture.whenStable();
    expect(el.querySelector('img')).toBeTruthy();
  });
});
