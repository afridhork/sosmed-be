import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import type { Request } from 'express';
import { ROLES_KEY } from '../auth.constants';
import type { Role } from '../auth.constants';
import type { AuthUserPayload } from '../auth.types';

/**
 * Role-based access control: allow only if user has one of the required roles.
 * Use with @Roles(Role.ADMIN) and @UseGuards(JwtAuthGuard, RolesGuard).
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles?.length) return true;

    type GqlContext = { req: Request & { user?: unknown } };

    const ctx = GqlExecutionContext.create(context);
    const gqlContext: GqlContext = ctx.getContext();
    const user = gqlContext.req?.user as AuthUserPayload | undefined;
    if (!user) return false;

    const hasRole = requiredRoles.includes(user.role);
    if (!hasRole) throw new ForbiddenException('Insufficient permissions');
    return true;
  }
}
