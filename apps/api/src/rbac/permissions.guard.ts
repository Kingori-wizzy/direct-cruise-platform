import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from './permissions.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!required?.length) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user as
      | { permissions?: string[]; isSuperAdmin?: boolean }
      | undefined;

    if (!user) throw new ForbiddenException('Not authenticated');
    if (user.isSuperAdmin || user.permissions?.includes('system.superadmin')) {
      return true;
    }

    const ok = required.every((perm) => user.permissions?.includes(perm));
    if (!ok) throw new ForbiddenException('Insufficient permissions');
    return true;
  }
}
