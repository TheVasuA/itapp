'use client';

// SidebarTrigger: opens the topic-sidebar drawer below the `lg` breakpoint.

import { PanelLeft } from 'lucide-react';

import { toggleSidebarDrawer } from '@/store/slices/uiSlice';
import { useAppDispatch } from '@/store/hooks';
import { Button } from '@/components/ui/button';

export default function SidebarTrigger() {
  const dispatch = useAppDispatch();
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => dispatch(toggleSidebarDrawer())}
      className="mb-5 h-11 hover:bg-muted hover:text-foreground lg:hidden"
    >
      <PanelLeft aria-hidden="true" />
      Topics
    </Button>
  );
}
