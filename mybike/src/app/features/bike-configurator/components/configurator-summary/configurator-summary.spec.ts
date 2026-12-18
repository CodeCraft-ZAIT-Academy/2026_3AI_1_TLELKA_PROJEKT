import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfiguratorSummary } from './configurator-summary';

describe('ConfiguratorSummary', () => {
  let component: ConfiguratorSummary;
  let fixture: ComponentFixture<ConfiguratorSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfiguratorSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfiguratorSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
