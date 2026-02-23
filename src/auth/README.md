# Auth Module

Integrasi auth untuk FE: hash password (bcrypt), verify, JWT generate/validate, AuthGuard, RBAC, rate limit (optional).

## Fitur

- **Hash password**: `AuthService.hashPassword()` / bcrypt
- **Verify password**: `AuthService.verifyPassword()`
- **Generate JWT**: `AuthService.generateToken()` (payload: sub, email, name, role)
- **Validate JWT**: lewat `JwtStrategy` + Passport
- **Protect resolver**: `@UseGuards(JwtAuthGuard)` pada query/mutation
- **Role-based access**: `@UseGuards(JwtAuthGuard, RolesGuard)` + `@Roles(Role.ADMIN)`
- **Rate limit**: ThrottlerModule (global, bisa disesuaikan di `AppModule`)

## Penggunaan di resolver lain

```ts
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard, RolesGuard, Roles, CurrentUser } from '../auth';
import { Role } from '../auth';

@Resolver()
export class PostResolver {
  @Query()
  @UseGuards(JwtAuthGuard)
  myPosts(@CurrentUser() user: AuthUserPayload) {
    return this.postService.findByUserId(user.sub);
  }

  @Mutation()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  deleteUser(@Args('id') id: string) {
    return this.userService.delete(id);
  }
}
```

## FE

- Login/Register kirim `Authorization: Bearer <token>` (FE sudah pakai `getAuthToken()` di Apollo link).
- Query `me` untuk ambil user saat ini (protected).
