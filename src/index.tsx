"use client";

import { createContext, useContext } from "react";
import type { ReactNode } from "react";

interface FeatureFlags {
  // Add your feature flags here
  // Add more as needed
}

const defaultFlags: FeatureFlags = {};

const FeatureFlagsContext = createContext<FeatureFlags>(defaultFlags);

export const FeatureFlagsProvider = ({
  children,
  flags = defaultFlags,
}: {
  children: ReactNode;
  flags?: Partial<FeatureFlags>;
}) => {
  const mergedFlags = { ...defaultFlags, ...flags };
  return (
    <FeatureFlagsContext.Provider value={mergedFlags}>
      {children}
    </FeatureFlagsContext.Provider>
  );
};

export const useFeatureFlags = () => {
  const context = useContext(FeatureFlagsContext);
  return context;
};

export type { FeatureFlags };

