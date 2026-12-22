import { lazy, type ComponentType } from 'react';

const RELOAD_KEY = 'silent-orbit-chunk-reload';

/**
 * React.lazy plus a preload. After a new deploy an open tab can ask for a chunk that no longer exists:
 * reload once to pick up the new build, and never take the page down if that fails.
 */
export function lazyOverlay<P extends object>(load: () => Promise<ComponentType<P>>) {
  const Component = lazy(async () => {
    try {
      const loaded = await load();
      return { default: loaded };
    } catch {
      let retried = true;
      try {
        retried = window.sessionStorage.getItem(RELOAD_KEY) === '1';
        window.sessionStorage.setItem(RELOAD_KEY, '1');
      } catch {
        // Storage blocked: skip the reload rather than risk a loop
      }
      if (!retried) {
        window.location.reload();
      }
      return { default: (() => null) as ComponentType<P> };
    }
  });
  return { Component, preload: () => void load().catch(() => undefined) };
}
