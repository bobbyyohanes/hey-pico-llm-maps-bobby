import { Controller, Post, Body } from '@nestjs/common';
import { LlmService } from '../services/llm.service';
import { MapsService } from '../services/maps.service';

class SearchDto {
  query: string;
  user_location?: string;
}

@Controller('search')
export class SearchController {
  constructor(
    private readonly llmService: LlmService,
    private readonly mapsService: MapsService,
  ) {}

  @Post()
  async search(@Body() body: SearchDto) {
    // 1. Query LLM
    const llmPrompt = `Interpret this query for place search: '${body.query}'`;
    const llmResponse = await this.llmService.queryLLM(llmPrompt);

    // 2. Query Google Maps
    const places = await this.mapsService.searchPlaces(body.query, body.user_location);

    return {
      llm_response: llmResponse,
      places,
    };
  }
}
