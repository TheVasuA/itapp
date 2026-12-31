// Shared Tailwind class strings layered on top of the stock shadcn/ui
// components (which are installed by the shadcn CLI and kept unmodified).

/** Green tinted pill: use with <Badge variant="outline">. */
export const badgeSoft = 'border-primary/20 bg-primary/10 font-medium text-primary';

/** Neutral grey pill: use with <Badge variant="outline">. */
export const badgeMuted = 'border-transparent bg-muted font-medium text-muted-foreground';

/** Brings a stock Button up to the 44px minimum tap target. */
export const tap = 'h-11';
export const tapIcon = 'h-11 w-11';

/**
 * Enlarges the stock Sheet/Dialog close button (the content's last child,
 * 16px by default) to a 44px tap target. Pass on SheetContent/DialogContent.
 */
export const largeClose =
  '[&>button:last-child]:inline-flex [&>button:last-child]:h-11 [&>button:last-child]:w-11 [&>button:last-child]:items-center [&>button:last-child]:justify-center [&>button:last-child]:rounded-lg [&>button:last-child]:right-1.5 [&>button:last-child]:top-1.5 [&>button:last-child:hover]:bg-muted';
