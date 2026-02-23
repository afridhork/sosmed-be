import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from './auth.constants';
import type { AuthUserPayload, JwtPayload } from './auth.types';

const SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  /** Hash password with bcrypt */
  async hashPassword(plainPassword: string): Promise<string> {
    return bcrypt.hash(plainPassword, SALT_ROUNDS);
  }

  /** Verify password against hash */
  async verifyPassword(plainPassword: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hash);
  }

  /** Generate JWT for user */
  generateToken(payload: AuthUserPayload): string {
    return this.jwtService.sign(payload as unknown as Record<string, unknown>);
  }

  /** Validate JWT and return payload (used by JWT strategy) */
  validateToken(token: string): JwtPayload | null {
    try {
      return this.jwtService.verify<JwtPayload>(token);
    } catch {
      return null;
    }
  }

  async register(email: string, password: string, name: string) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new UnauthorizedException('Email already registered');
    }
    const passwordHash = await this.hashPassword(password);
    const user = await this.prisma.user.create({
      data: { email, name, passwordHash, role: Role.USER },
    });
    const payload: AuthUserPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role as Role,
    };
    const token = this.generateToken(payload);
    return { token, user: { id: user.id, email: user.email, name: user.name } };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const valid = await this.verifyPassword(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const payload: AuthUserPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role as Role,
    };
    const token = this.generateToken(payload);
    return { token, user: { id: user.id, email: user.email, name: user.name } };
  }

  async findUserById(id: string) {
    return await this.prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, name: true },
    });
  }
}
