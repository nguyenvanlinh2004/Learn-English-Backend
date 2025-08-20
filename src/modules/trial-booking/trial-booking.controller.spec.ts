import { Test, TestingModule } from '@nestjs/testing';
import { TrialBookingController } from './trial-booking.controller';

describe('TrialBookingController', () => {
  let controller: TrialBookingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrialBookingController],
    }).compile();

    controller = module.get<TrialBookingController>(TrialBookingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
