import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class MockAuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    // Mock user attached to request
    request.user = {
      id: 'mock-user-id',
      email: 'mock@example.com',
      role: 'admin', // This can be mocked based on the testing needs
    };
    return true; // Always allow in mock
  }
}
