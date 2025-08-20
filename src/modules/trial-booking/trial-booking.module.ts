import { Module } from '@nestjs/common';
import { TrialBookingController } from './trial-booking.controller';
import { TrialBookingService } from './trial-booking.service';

@Module({
  controllers: [TrialBookingController],
  providers: [TrialBookingService]
})
export class TrialBookingModule {}
