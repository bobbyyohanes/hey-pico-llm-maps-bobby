import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();

    const isHttp = exception instanceof HttpException;
    const status = isHttp
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    // Ambil message yang paling masuk akal
    const message = isHttp
      ? exception.getResponse()
      : exception.message || 'Internal server error';

    // Normalisasi message (karena HttpException kadang mengembalikan object)
    const normalized =
      typeof message === 'string' ? message : (message as any)?.message;

    res.status(status).json({
      status,
      message: normalized,
      path: req.url,
      timestamp: new Date().toISOString(),
    });
  }
}
