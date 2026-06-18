// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import {
  type CallHandler,
  type ExecutionContext,
  HttpStatus,
  Injectable,
  type NestInterceptor,
} from '@nestjs/common';
import type { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MESSAGES } from '../constants/messages';

export interface StandardResponse<T> {
  data: T;
  message: string;
  statusCode: number;
  isError: boolean;
}

@Injectable()
export class StandardResponseInterceptor<T>
  implements NestInterceptor<T, StandardResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<StandardResponse<T>> {
    const statusCode = context.switchToHttp().getResponse().statusCode;
    return next.handle().pipe(
      map((data) => ({
        data,
        message: MESSAGES.OK_200,
        statusCode: statusCode || HttpStatus.OK,
        isError: false,
      })),
    );
  }
}
