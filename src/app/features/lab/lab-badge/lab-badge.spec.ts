import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabBadge } from './lab-badge';

describe('LabBadge', () => {
  let component: LabBadge;
  let fixture: ComponentFixture<LabBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(LabBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
