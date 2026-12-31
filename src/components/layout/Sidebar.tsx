'use client';

// TopicSidebar — nested expandable topic tree for the active language. Expanded
// state persists in uiSlice; the current concept is marked active. Below `lg`
// it renders as a dismissible off-canvas drawer that closes on topic selection.
//
// Content gating: the first FREE_TOPIC_LIMIT routable topics are free. When the
// visitor is signed out, later topics are locked — clicking a locked item (or
// the "Sign in to unlock" button) opens the Google sign-in modal. Signing in
// unlocks everything. A small account footer shows the signed-in user.

import { useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight, Lock, LogIn, LogOut } from 'lucide-react';

import {
  toggleNode,
  setSidebarDrawerOpen,
  setExpandedNodes,
} from '@/store/slices/uiSlice';
import { openSignInModal, signOut } from '@/store/slices/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { writeStoredUser } from '@/lib/auth';
import { cn } from '@/lib/utils';
import type { NavNode } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { largeClose } from '@/lib/styles';

const rowBase =
  'flex min-h-8 flex-1 items-center rounded-md px-2 py-1 text-left text-sm motion-safe:transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

interface Gate {
  isLocked: (id: string) => boolean;
  lockedCount: number;
  routableCount: number;
}

interface TreeNodeProps {
  language: string;
  node: NavNode;
  prefix: string[];
  activePath: string;
  onNavigate: () => void;
  gate: Gate;
  locked: boolean;
}

function TreeNode({
  language,
  node,
  prefix,
  activePath,
  onNavigate,
  gate,
  locked,
}: TreeNodeProps) {
  const dispatch = useAppDispatch();
  const expandedNodes = useAppSelector((state) => state.ui.expandedNodes);

  const slugChain = node.slug ? [...prefix, node.slug] : prefix;
  const hasChildren = node.children && node.children.length > 0;
  // Only real content nodes are links. Section headers (no content) are not
  // clickable pages — clicking their row just toggles expansion.
  const isLink = node.hasContent && node.slug;
  const href = isLink ? `/${language}/${slugChain.join('/')}` : null;
  const isExpanded = !!expandedNodes[node.id];
  const isActive = href && activePath === slugChain.join('/');

  // A content node is locked when the gate says so. When a parent is locked,
  // children are locked too (propagated via `locked`).
  const isLocked = isLink ? locked || gate.isLocked(node.id) : locked;

  const handleLockedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(openSignInModal());
  };

  return (
    <li>
      <div className="flex items-center">
        {hasChildren ? (
          <button
            type="button"
            onClick={() => dispatch(toggleNode(node.id))}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? `Collapse ${node.title}` : `Expand ${node.title}`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight
              className={cn(
                'h-3.5 w-3.5 motion-safe:transition-transform',
                isExpanded && 'rotate-90'
              )}
              aria-hidden="true"
            />
          </button>
        ) : (
          <span className="inline-block h-8 w-8 shrink-0" />
        )}

        {isLink ? (
          isLocked ? (
            <button
              type="button"
              onClick={handleLockedClick}
              aria-label={`${node.title} — sign in to unlock`}
              className={cn(rowBase, 'group gap-1.5 text-muted-foreground')}
            >
              <span className="flex-1 truncate">{node.title}</span>
              <Lock
                className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100"
                aria-hidden="true"
              />
            </button>
          ) : (
            <Link
              href={href as string}
              onClick={onNavigate}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                rowBase,
                'text-foreground/80',
                isActive &&
                  'bg-primary/10 font-medium text-primary hover:bg-primary/15 hover:text-primary'
              )}
            >
              {node.title}
            </Link>
          )
        ) : hasChildren ? (
          // Section header: clicking the label toggles its children.
          <button
            type="button"
            onClick={() => dispatch(toggleNode(node.id))}
            className={cn(rowBase, 'font-semibold text-foreground')}
          >
            {node.title}
          </button>
        ) : (
          <span className="flex-1 px-2 py-1 text-sm font-medium">
            {node.title}
          </span>
        )}
      </div>

      {hasChildren && isExpanded && (
        <ul className="ml-4 mt-0.5 space-y-0.5 border-l border-border pl-2">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              language={language}
              node={child}
              prefix={slugChain}
              activePath={activePath}
              onNavigate={onNavigate}
              gate={gate}
              locked={isLocked}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

function TreeList({
  language,
  nodes,
  activePath,
  onNavigate,
  gate,
}: {
  language: string;
  nodes: NavNode[];
  activePath: string;
  onNavigate: () => void;
  gate: Gate;
}) {
  return (
    <ul className="space-y-0.5">
      {nodes.map((node) => (
        <TreeNode
          key={node.id}
          language={language}
          node={node}
          prefix={[]}
          activePath={activePath}
          onNavigate={onNavigate}
          gate={gate}
          locked={false}
        />
      ))}
    </ul>
  );
}

/**
 * Build a gate that, given the tree and free limit, knows which routable node
 * ids are locked. Routable nodes are numbered in depth-first order; the first
 * `limit` are free, the rest are locked when signed out. When signed in nothing
 * is locked. Also reports how many topics remain locked, for the CTA.
 */
function buildGate(tree: NavNode[], limit: number, signedIn: boolean): Gate {
  const lockedIds = new Set<string>();
  let routableCount = 0;
  let index = 0;

  const walk = (nodes: NavNode[]) => {
    for (const node of nodes || []) {
      // Only real content pages count toward the free/locked limit.
      if (node.hasContent && node.slug) {
        routableCount += 1;
        if (!signedIn && index >= limit) lockedIds.add(node.id);
        index += 1;
      }
      if (node.children && node.children.length) walk(node.children);
    }
  };
  walk(tree);

  const lockedCount = signedIn ? 0 : Math.max(0, routableCount - limit);
  return {
    isLocked: (id) => lockedIds.has(id),
    lockedCount,
    routableCount,
  };
}

/**
 * Collect the ids of every node along the path to the active slug (including
 * the active node itself when it has children). These are the nodes that must
 * be expanded so the current topic is revealed in the tree.
 */
function ancestorIdsForActive(
  nodes: NavNode[],
  activeSlug: string[],
  prefix: string[] = [],
  acc: string[] = []
): string[] {
  for (const node of nodes || []) {
    const chain = node.slug ? [...prefix, node.slug] : prefix;
    const chainStr = chain.join('/');
    const activeStr = activeSlug.join('/');
    // On the path to (or at) the active node.
    if (activeStr === chainStr || activeStr.startsWith(chainStr + '/')) {
      if (node.children && node.children.length) acc.push(node.id);
      if (node.children && node.children.length) {
        ancestorIdsForActive(node.children, activeSlug, chain, acc);
      }
    }
  }
  return acc;
}

export default function Sidebar({
  language,
  tree,
  activeSlug = [],
  freeLimit = 7,
}: {
  language: string;
  tree: NavNode[];
  activeSlug?: string[];
  freeLimit?: number;
}) {
  const dispatch = useAppDispatch();
  const drawerOpen = useAppSelector((state) => state.ui.sidebarDrawerOpen);
  const user = useAppSelector((state) => state.auth.user);
  const activePath = activeSlug.join('/');

  const gate = buildGate(tree, freeLimit, !!user);

  // Auto-expand the tree down to the active topic. Runs on load and whenever
  // the active topic changes (e.g. clicking "Next topic"), so the current
  // section and its subtopics are always revealed and the active tab is shown.
  useEffect(() => {
    if (!activePath) return;
    const ids = ancestorIdsForActive(tree, activeSlug);
    if (ids.length === 0) return;
    const map: Record<string, boolean> = {};
    for (const id of ids) map[id] = true;
    dispatch(setExpandedNodes(map));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePath, language]);

  const closeDrawer = () => dispatch(setSidebarDrawerOpen(false));

  const handleSignOut = () => {
    writeStoredUser(null);
    if (typeof window !== 'undefined' && window.google?.accounts?.id) {
      try {
        window.google.accounts.id.disableAutoSelect();
      } catch {
        /* ignore */
      }
    }
    dispatch(signOut());
  };

  // Account / unlock footer shown at the bottom of the side menu.
  const authFooter = user ? (
    <div className="mt-4 border-t border-border pt-3">
      <div className="flex items-center gap-2 px-1">
        {user.picture ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.picture}
            alt=""
            className="h-8 w-8 rounded-full"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
            {(user.name || user.email || '?').slice(0, 1).toUpperCase()}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          aria-label="Sign out"
          title="Sign out"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  ) : gate.lockedCount > 0 ? (
    <div className="mt-4 rounded-xl border border-border bg-muted/40 p-3">
      <Button type="button" className="h-11 w-full" onClick={() => dispatch(openSignInModal())}>
        <LogIn aria-hidden="true" />
        Sign in to unlock
      </Button>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        {gate.lockedCount} more{' '}
        {gate.lockedCount === 1 ? 'topic' : 'topics'} locked
      </p>
    </div>
  ) : null;

  const inner = (
    <nav aria-label="Topics" className="text-foreground">
      <TreeList
        language={language}
        nodes={tree}
        activePath={activePath}
        onNavigate={closeDrawer}
        gate={gate}
      />
      {authFooter}
    </nav>
  );

  return (
    <>
      {/* Desktop: static sidebar column */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pb-6 pr-3">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Topics
          </p>
          {inner}
        </div>
      </aside>

      {/* Mobile/tablet: off-canvas drawer (shadcn Sheet) */}
      <Sheet open={drawerOpen} onOpenChange={(next) => dispatch(setSidebarDrawerOpen(next))}>
        <SheetContent side="left" className={`flex w-[300px] max-w-[85vw] flex-col gap-0 p-0 sm:max-w-[85vw] ${largeClose} lg:hidden`}>
          <SheetHeader className="h-14 shrink-0 flex-row items-center space-y-0 border-b border-border px-4 pr-14 text-left">
            <SheetTitle>Topics</SheetTitle>
            <SheetDescription className="sr-only">Topics in this language</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto overscroll-contain p-3">{inner}</div>
        </SheetContent>
      </Sheet>
    </>
  );
}
