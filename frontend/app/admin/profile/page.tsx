'use client';

import { ProfileForm } from '@/components/profile/profile-form';
import { ProtectedRoute } from '@/lib/auth/protected-route';

export default function AdminProfilePage() {
  return (
    <ProtectedRoute allowedRoles={['ADMIN', 'SUPERADMIN']}>
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">Manage your account and security settings</p>
        </div>
        <ProfileForm />
      </div>
    </ProtectedRoute>
  );
}
