import type { ReactNode } from 'react';
import {
  AstroSphereContext,
  useAstroSphereValue,
} from './astroSphereStore';

export function AstroSphereProvider({ children }: { children: ReactNode }) {
  const state = useAstroSphereValue();
  return (
    <AstroSphereContext.Provider value={state}>
      {children}
    </AstroSphereContext.Provider>
  );
}
