import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserManegment } from './user-manegment';

describe('UserManegment', () => {
  let component: UserManegment;
  let fixture: ComponentFixture<UserManegment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserManegment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserManegment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
