import { Module } from '@nestjs/common';
import { SearchController } from './controllers/search.controller';
import { LlmService } from './services/llm.service';
import { MapsService } from './services/maps.service';

@Module({
  imports: [],
  controllers: [SearchController],
  providers: [LlmService, MapsService],
})
export class AppModule {}
