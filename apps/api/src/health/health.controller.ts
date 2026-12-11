import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller()
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  root() {
    return {
      service: 'neptune-quest-dxp-api',
      message: 'Neptune Quest DXP API — use /health or /api/v1/*',
      admin: 'http://localhost:5174/',
      links: {
        health: '/health',
        ready: '/ready',
        login: 'POST /api/v1/auth/login',
        me: 'GET /api/v1/auth/me',
      },
    };
  }

  @Get('health')
  async health() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return {
        status: 'OK',
        service: 'neptune-quest-dxp-api',
        database: 'up',
        timestamp: new Date().toISOString(),
      };
    } catch {
      return {
        status: 'DEGRADED',
        service: 'neptune-quest-dxp-api',
        database: 'down',
        timestamp: new Date().toISOString(),
      };
    }
  }

  @Get('ready')
  async ready() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { ready: true };
    } catch {
      return { ready: false, reason: 'database unavailable' };
    }
  }
}
