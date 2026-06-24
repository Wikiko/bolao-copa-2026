import { Module } from '@nestjs/common';
import { GamesModule } from '../games/games.module';
import { SettingsModule } from '../settings/settings.module';
import { TeamsModule } from '../teams/teams.module';
import { AdminAuthController } from './admin-auth.controller';
import { AdminDashboardController } from './admin-dashboard.controller';
import { AdminGamesController } from './admin-games.controller';
import { AdminPredictionsController } from './admin-predictions.controller';
import { AdminSettingsController } from './admin-settings.controller';
import { AdminGuard } from './admin.guard';

@Module({
  imports: [GamesModule, SettingsModule, TeamsModule],
  controllers: [
    AdminAuthController,
    AdminDashboardController,
    AdminSettingsController,
    AdminGamesController,
    AdminPredictionsController,
  ],
  providers: [AdminGuard],
})
export class AdminModule {}
