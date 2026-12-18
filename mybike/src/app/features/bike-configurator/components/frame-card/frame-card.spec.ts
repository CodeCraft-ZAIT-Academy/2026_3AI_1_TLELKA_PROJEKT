import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FrameCard } from './frame-card';

describe('FrameCard', () => {
  let component: FrameCard;
  let fixture: ComponentFixture<FrameCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FrameCard],
    }).compileComponents();

    fixture = TestBed.createComponent(FrameCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
