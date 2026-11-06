'use client';

// ConceptGate: client-side content gate for a single concept page. If the
// topic is beyond the free limit and the visitor is signed out, the concept
// body is replaced with a sign-in prompt. Signed-in users (or free topics)
// see the children normally.
//
// `locked` is computed on the server from the topic's position in the tree;
// this component only reacts to the current auth state.

import type { ReactNode } from 'react';
import { Lock, LogIn } from 'lucide-react';

import { openSignInModal } from '@/store/slices/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { FREE_TOPIC_LIMIT } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ConceptGate({ locked, children }: { locked: boolean; children: ReactNode }) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const hydrated = useAppSelector((state) => state.auth.hydrated);

  if (!locked || user) return <>{children}</>;

  // Render the real content on the server and before hydration so crawlers and
  // the initial paint always see it (SEO). Only after hydration confirms a
  // signed-out visitor is it replaced with the sign-in prompt.
  if (!hydrated) return <>{children}</>;

  return (
    <Card className="relative mt-8 overflow-hidden">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <CardContent className="relative flex flex-col items-center p-10 text-center">
        <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-8 ring-primary/5">
          <Lock className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="text-xl font-semibold">This topic is locked</h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          The first {FREE_TOPIC_LIMIT} topics are free. Sign in with Google to unlock this topic
          and the full curriculum for every language.
        </p>
        <Button type="button" className="mt-6 h-11" onClick={() => dispatch(openSignInModal())}>
          <LogIn aria-hidden="true" />
          Sign in with Google
        </Button>
      </CardContent>
    </Card>
  );
}
