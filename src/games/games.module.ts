import { Module } from '@nestjs/common';
import { TeamsModule } from '../teams/teams.module';
import { GamesService } from './games.service';

@Module({
  imports: [TeamsModule],
  providers: [GamesService],
  exports: [GamesService],
})
export class GamesModule {}
