import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import { verify } from 'jsonwebtoken';

export type AuthenticatedRequest = Request & { user: { id: string; email: string } };
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.headers.authorization?.replace(/^Bearer\s+/i, '');
    if (!token) throw new UnauthorizedException('Sign in to continue.');
    try { request.user = verify(token, process.env.JWT_SECRET ?? 'local-development-secret') as { id: string; email: string }; return true; }
    catch { throw new UnauthorizedException('Your session has expired. Please sign in again.'); }
  }
}
