import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sameaddress } from './sameaddress';

describe('Sameaddress', () => {
  let component: Sameaddress;
  let fixture: ComponentFixture<Sameaddress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sameaddress]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sameaddress);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
