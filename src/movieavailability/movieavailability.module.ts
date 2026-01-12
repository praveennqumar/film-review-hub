import { Module } from '@nestjs/common';
import { MovieavailabilityService } from './movieavailability.service';
import { MovieavailabilityController } from './movieavailability.controller';

@Module({
  providers: [MovieavailabilityService],
  controllers: [MovieavailabilityController],
})
export class MovieavailabilityModule {}
