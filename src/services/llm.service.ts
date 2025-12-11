import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class LlmService {
  private llmApiUrl = process.env.LLM_API_URL;
  private llmModelName = process.env.LLM_MODEL_NAME;

  async queryLLM(prompt: string): Promise<string> {
    try {
      const response = await axios.post(this.llmApiUrl, {
        model: this.llmModelName,
        prompt,
        max_tokens: 200,
        temperature: 0.7,
        stream: false,
      });
      return response.data?.response || '';
    } catch (err) {
      throw new HttpException('LLM request failed', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
