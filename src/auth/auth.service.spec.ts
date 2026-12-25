import { describe, it, expect, vi } from 'vitest';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service.js';

describe('AuthService.login', () => {
  it('rejects an unknown email', async () => {
    const prisma = { user: { findUnique: vi.fn().mockResolvedValue(null) } };
    const jwt = { signAsync: vi.fn() };
    const service = new AuthService(prisma as any, jwt as any);

    await expect(
      service.login({ email: 'nobody@x.com', password: 'whatever123' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
