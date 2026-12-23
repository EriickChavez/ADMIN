import { createWiring } from '@wiringkit/react';
import { loadWiringConfig as loadRemoteWiringConfig } from '@wiringkit/core';
import type { WiringConfig, WiringConfigCache } from '@wiringkit/core';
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

const configCache: WiringConfigCache = {
  read: () => localStorage.getItem('wiring-config'),
  write: (value) => localStorage.setItem('wiring-config', value),
};

export async function loadWiringConfig(url: string): Promise<boolean> {
  const loaded = await loadRemoteWiringConfig(url, {
    cache: configCache,
    onConfig: (config) => applyWiringConfig(config),
  });
  return loaded !== undefined;
}
