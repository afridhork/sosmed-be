import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import type { JwtPayload } from '../auth.types';
import type { AuthUserPayload } from '../auth.types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey:
        config.get<string>('JWT_SECRET') ?? 'change-me-in-production',
      passReqToCallback: false,
    });
  }

  validate(payload: JwtPayload): AuthUserPayload {
    const user: AuthUserPayload = {
      sub: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    };
    return user;
  }
}
