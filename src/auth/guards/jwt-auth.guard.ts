import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GqlExecutionContext } from '@nestjs/graphql';
import type { Request } from 'express';

/**
 * Protect resolvers: only allow requests with valid JWT.
 * Use @UseGuards(JwtAuthGuard) on resolver classes or methods.
 */
type GqlContext = { req: Request & { user?: unknown } };

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext): Request & { user?: unknown } {
    const ctx = GqlExecutionContext.create(context);
    const gqlContext: GqlContext = ctx.getContext();
    return gqlContext.req;
  }

  handleRequest<TUser>(err: Error | null, user: TUser | false): TUser {
    if (err) throw err;
    if (!user) throw new UnauthorizedException('Authentication required');
    return user;
  }
}
