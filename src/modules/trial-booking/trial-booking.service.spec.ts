import { Test, TestingModule } from '@nestjs/testing';
import { TrialBookingService } from './trial-booking.service';

describe('TrialBookingService', () => {
  let service: TrialBookingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrialBookingService],
    }).compile();

    service = module.get<TrialBookingService>(TrialBookingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
