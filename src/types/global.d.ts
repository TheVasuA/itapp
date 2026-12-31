// Global ambient declarations for browser globals the app relies on that are
// not part of the standard DOM lib — chiefly Google Identity Services (GIS),
// loaded at runtime via a script tag.

export {};

interface GoogleIdConfig {
  client_id: string;
  callback: (response: { credential?: string }) => void;
  auto_select?: boolean;
  cancel_on_tap_outside?: boolean;
}

interface GoogleIdButtonOptions {
  type?: string;
  theme?: string;
  size?: string;
  text?: string;
  shape?: string;
  width?: number | string;
  [key: string]: unknown;
}

interface GoogleAccountsId {
  initialize: (config: GoogleIdConfig) => void;
  renderButton: (parent: HTMLElement, options: GoogleIdButtonOptions) => void;
  prompt: (listener?: (notification: unknown) => void) => void;
  disableAutoSelect: () => void;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: GoogleAccountsId;
      };
    };
    /** Set by AuthProvider once GIS is initialized so the modal can render. */
    __gisReady?: boolean;
  }
}
