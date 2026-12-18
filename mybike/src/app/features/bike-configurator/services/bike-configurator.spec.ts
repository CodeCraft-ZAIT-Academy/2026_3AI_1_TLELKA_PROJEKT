import { TestBed } from '@angular/core/testing';
import { BikeConfigurator } from './bike-configurator';

describe('BikeConfigurator', () => {
  let service: BikeConfigurator;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BikeConfigurator);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
