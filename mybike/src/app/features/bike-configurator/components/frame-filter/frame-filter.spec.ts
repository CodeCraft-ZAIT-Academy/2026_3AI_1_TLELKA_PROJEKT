import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FrameFilter } from './frame-filter';

describe('FrameFilter', () => {
  let component: FrameFilter;
  let fixture: ComponentFixture<FrameFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FrameFilter],
    }).compileComponents();

    fixture = TestBed.createComponent(FrameFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
