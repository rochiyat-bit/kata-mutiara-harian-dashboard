import { getServerSession } from 'next-auth';
import { authOptions } from './auth-options';
import { UnauthorizedError, ForbiddenError } from '../utils/error-handler';

export async function requireAuth() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    throw new UnauthorizedError('You must be logged in to access this resource');
  }

  return session;
}

export async function requireRole(allowedRoles: string[]) {
  const session = await requireAuth();

  if (!allowedRoles.includes(session.user.role)) {
    throw new ForbiddenError('You do not have permission to access this resource');
  }

  return session;
}

export async function requireSuperAdmin() {
  return requireRole(['super_admin']);
}

export async function requireAdmin() {
  return requireRole(['super_admin', 'admin']);
}

export async function getSession() {
  return getServerSession(authOptions);
}
