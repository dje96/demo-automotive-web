'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

import { useUser } from '@/contexts/user-context';

/**
 * Email-only sign-in (any email works — no real auth). Sets the Snowplow user_id
 * via UserProvider.login() to demonstrate anonymous → identified stitching.
 */
export default function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { login } = useUser();
  const [email, setEmail] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    login(value);
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-lg bg-background p-8 shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <p className="mono-label mb-2">NOMAD Account</p>
            <h2 className="text-h4 font-heading text-ink">Sign in to reserve</h2>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-text-muted hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-2 text-sm text-text-secondary">
          Enter your email to save configurations and manage reservations. Any email works in this demo.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="mono-label">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-md border border-border bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-ink"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
