import { IsNotEmpty, IsString } from 'class-validator';

export class AskDto {
  @IsString({ message: 'Query must be a string.' })
  @IsNotEmpty({ message: 'Query cannot be empty.' })
  query: string;
}
