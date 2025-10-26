import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CardsModule } from './cards/cards.module';
import { CitiesModule } from './cities/cities.module';
import { TypesModule } from './types/types.module';


@Module({
  imports: [CardsModule, CitiesModule, TypesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
