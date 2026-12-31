'use client';

// SignInModal: a shadcn Dialog offering Google Sign-In. Opened from the
// sidebar's locked topics / sign-in button and the concept gate. Renders the
// official Google button via GIS when configured; otherwise shows a short
// configuration hint. Radix provides the focus trap, Escape and overlay close.

import { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';

import { closeSignInModal } from '@/store/slices/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { isGoogleConfigured, FREE_TOPIC_LIMIT } from '@/lib/auth';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { largeClose } from '@/lib/styles';

export default function SignInModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.auth.signInModalOpen);
  const user = useAppSelector((state) => state.auth.user);
  const [btnEl, setBtnEl] = useState<HTMLDivElement | null>(null);
  const [gisReady, setGisReady] = useState(
    typeof window !== 'undefined' && !!window.__gisReady
  );
  const renderedFor = useRef<HTMLDivElement | null>(null);

  // Close automatically once the user is signed in.
  useEffect(() => {
    if (user && open) dispatch(closeSignInModal());
  }, [user, open, dispatch]);

  // Track GIS readiness so the Google button can render.
  useEffect(() => {
    if (gisReady) return;
    const onReady = () => setGisReady(true);
    window.addEventListener('gis-ready', onReady);
    return () => window.removeEventListener('gis-ready', onReady);
  }, [gisReady]);

  // Render the official Google button once the dialog's container exists.
  // A callback ref (btnEl state) is used because Radix mounts the content in a
  // portal after `open` flips.
  useEffect(() => {
    if (!open || !gisReady || !btnEl) return;
    if (!window.google?.accounts?.id) return;
    if (renderedFor.current === btnEl) return;
    renderedFor.current = btnEl;
    btnEl.innerHTML = '';
    try {
      window.google.accounts.id.renderButton(btnEl, {
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        shape: 'pill',
        width: 260,
      });
      window.google.accounts.id.prompt();
    } catch {
      /* ignore render failures */
    }
  }, [open, gisReady, btnEl]);

  const configured = isGoogleConfigured();

  return (
    <Dialog open={open} onOpenChange={(next) => !next && dispatch(closeSignInModal())}>
      <DialogContent className={`max-w-sm sm:rounded-2xl ${largeClose}`}>
        <DialogHeader className="items-center text-center sm:text-center">
          <span className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-8 ring-primary/5">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <DialogTitle>Unlock all topics</DialogTitle>
          <DialogDescription>
            The first {FREE_TOPIC_LIMIT} topics are free. Sign in with Google to unlock the full
            curriculum for every language.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-3">
          {configured ? (
            <>
              <div ref={setBtnEl} className="min-h-[44px]" />
              {!gisReady && (
                <p className="text-xs text-muted-foreground">Loading Google Sign-In...</p>
              )}
            </>
          ) : (
            <div className="w-full rounded-lg border border-dashed border-border bg-muted/50 p-3 text-center text-xs text-muted-foreground">
              Google Sign-In is not configured yet. Set{' '}
              <code className="inline">NEXT_PUBLIC_GOOGLE_CLIENT_ID</code> in your environment to
              enable it.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
