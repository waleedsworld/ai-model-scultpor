import { useMemo } from 'react';

export type HeroVariant = 'a' | 'b';

/**
 * Reads the active landing-page A/B variant from the URL query string.
 *
 * Usage:
 *   /            -> variant "a" (default control)
 *   /?variant=b  -> variant "b" (alternate hero)
 *
 * Any value other than "b" (including a missing param) resolves to the
 * control variant, so the default experience is always well defined.
 */
export function useVariant(): HeroVariant {
  return useMemo(() => {
    if (typeof window === 'undefined') return 'a';
    const params = new URLSearchParams(window.location.search);
    return params.get('variant')?.toLowerCase() === 'b' ? 'b' : 'a';
  }, []);
}
