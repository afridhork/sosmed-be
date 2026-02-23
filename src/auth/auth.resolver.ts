import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import type { AuthUserPayload } from './auth.types';
import { LoginInput } from './dto/login.input';
import { RegisterInput } from './dto/register.input';
import { AuthPayload } from './models/auth-payload.model';
import { UserModel } from './models/user.model';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthPayload, { name: 'login' })
  async login(@Args('input') input: LoginInput) {
    return this.authService.login(input.email, input.password);
  }

  @Mutation(() => AuthPayload, { name: 'register' })
  async register(@Args('input') input: RegisterInput) {
    return this.authService.register(input.email, input.password, input.name);
  }

  /** Protected: requires valid JWT (Bearer token). */
  @Query(() => UserModel, { name: 'me', nullable: true })
  @UseGuards(JwtAuthGuard)
  async me(
    @CurrentUser() user: AuthUserPayload | null,
  ): Promise<{ id: string; email: string; name: string } | null> {
    if (!user) return null;
    return this.authService.findUserById(user.sub);
  }
}
