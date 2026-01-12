import { Module } from '@nestjs/common';
import { UserModule } from './users/user.module';
import { AuthModule } from './auth/auth.module';
import { MoviesModule } from './movies/movies.module';
import { ReviewsModule } from './reviews/reviews.module';
import { RegionsModule } from './regions/regions.module';
import { PlatformsModule } from './platforms/platforms.module';
import { MovieavailabilityModule } from './movieavailability/movieavailability.module';
import { WatchlistModule } from './watchlist/watchlist.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { envValidationSchema } from './config/env.validation';
import { AppLogger } from './logger/app.logger';
import { LoggerModule } from './logger/logger.module';
@Module({
  imports: [
    UserModule,
    AuthModule,
    MoviesModule,
    ReviewsModule,
    RegionsModule,
    PlatformsModule,
    MovieavailabilityModule,
    WatchlistModule,
    PrismaModule,
    LoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
      envFilePath: '.env',
    }),
  ],
})
export class AppModule {}
