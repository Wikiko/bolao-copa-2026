import { Module } from '@nestjs/common';
import { PublicGamesController } from './public-games.controller';
import { PublicPredictionsController } from './public-predictions.controller';

@Module({
  controllers: [PublicGamesController, PublicPredictionsController],
})
export class PublicModule {}
