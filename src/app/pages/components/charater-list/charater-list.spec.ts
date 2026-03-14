import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharaterList } from './charater-list';

describe('CharaterList', () => {
  let component: CharaterList;
  let fixture: ComponentFixture<CharaterList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharaterList],
    }).compileComponents();

    fixture = TestBed.createComponent(CharaterList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
