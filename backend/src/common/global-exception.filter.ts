import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import { ZodError } from 'zod';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(GlobalExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message: any = 'Internal server error';

        // Handle HTTP exceptions
        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const res = exception.getResponse();
            message =
                typeof res === 'string'
                    ? res
                    : (res as any).message || exception.message;
        }
        // Handle Zod validation errors
        else if (exception instanceof ZodError) {
            status = HttpStatus.BAD_REQUEST;
            message = exception?.issues?.map(err => ({
                field: err.path.join('.'),
                error: err.message,
            }));
        }
        // Handle generic errors
        else if (exception instanceof Error) {
            message = exception.message;
        }

        // Log the error for monitoring
        this.logger.error(
            `Status: ${status} | Path: ${request.url} | Message: ${JSON.stringify(message)}`,
        );

        response.status(status).json({
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            message,
        });
    }
}