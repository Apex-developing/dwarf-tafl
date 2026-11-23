import type { TableLayout } from '../store/settingsStore';

/**
 * The face-to-face layout stacks two player panels and two casualty strips
 * around the board, so it needs height. "Tall" is judged by the shape of the
 * screen, not by sniffing the device: a rotated tablet or a resized desktop
 * window then behaves correctly too.
 */
export const TALL_SCREEN_QUERY = '(orientation: portrait) and (min-height: 640px)';

/** Which layout to actually draw for a setting on a tall or wide screen. */
export function resolveTableLayout(setting: TableLayout, tallScreen: boolean): 'facing' | 'side' {
  if (setting === 'auto') return tallScreen ? 'facing' : 'side';
  return setting;
}
