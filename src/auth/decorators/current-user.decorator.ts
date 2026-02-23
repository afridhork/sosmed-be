import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import type { AuthUserPayload } from '../auth.types';

type GqlContext = { req?: { user?: AuthUserPayload } };

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthUserPayload | null => {
    const ctx = GqlExecutionContext.create(context);
    const gqlContext: GqlContext = ctx.getContext();
    return gqlContext.req?.user ?? null;
  },
);
