import { useSyncExternalStore } from 'react';
import { useSettingsStore } from '../store';
import { TALL_SCREEN_QUERY, resolveTableLayout } from './resolveLayout';


function subscribe(onChange: () => void): () => void {
  const mql = window.matchMedia(TALL_SCREEN_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

const getSnapshot = () => window.matchMedia(TALL_SCREEN_QUERY).matches;

/** Live "is the screen tall?" flag; follows rotation and window resizes. */
export function useTallScreen(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** The layout two local players get right now, after resolving "auto". */
export function useResolvedTableLayout(): 'facing' | 'side' {
  const setting = useSettingsStore((s) => s.tableLayout);
  const tall = useTallScreen();
  return resolveTableLayout(setting, tall);
}
