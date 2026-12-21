import { createWiring } from '@wiringkit/react';
import { fetchWiringConfig } from '@wiringkit/core';
import type { WiringConfig } from '@wiringkit/core';
import { copy } from './copy';
import { flags } from './flags';

const wiring = createWiring({ copy, flags });

export const {
  WiringProvider,
  useWiring,
  useCopy,
  useLocale,
  useFeatureFlag,
  useErrorTranslator,
  useUmbrella,
} = wiring;

export function applyWiringConfig(config: WiringConfig): void {
  copy.applyOverrides(config.copy);
  flags.applyOverrides(config.flags);
}

export async function loadWiringConfig(url: string): Promise<boolean> {
  const config = await fetchWiringConfig(url);
  if (config === undefined) {
    return false;
  }

  applyWiringConfig(config);
  return true;
}
