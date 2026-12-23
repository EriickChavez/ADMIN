import { createCopy } from '@wiringkit/core';

// Every text in the app gets a flat ID here first.
// If it is not in the admin yet, the local text below is used.
// To change it without a new app version, create the same ID
// in the admin, e.g. es.HOME_GREETING in the remote config.
export const HOME_GREETING = 'HOME_GREETING';
export const ERROR_GENERIC = 'ERROR_GENERIC';
export const ERROR_NETWORK = 'ERROR_NETWORK';
export const ERROR_SESSION = 'ERROR_SESSION';

// Add every locale your app supports.
// Every locale must have exactly the same IDs.
export const copyLocales = {
  en: {
    [HOME_GREETING]: 'Hello, {name}',
    [ERROR_GENERIC]: 'Something went wrong. Please try again.',
    [ERROR_NETWORK]: 'No connection. Check your internet.',
    [ERROR_SESSION]: 'Your session expired. Sign in again.',
  },
  es: {
    [HOME_GREETING]: 'Hola, {name}',
    [ERROR_GENERIC]: 'Algo salió mal. Inténtalo de nuevo.',
    [ERROR_NETWORK]: 'Sin conexión. Revisa tu internet.',
    [ERROR_SESSION]: 'Tu sesión expiró. Inicia sesión otra vez.',
  },
};

export const copy = createCopy(copyLocales);

// Start in the device language.
try {
  copy.setLocale(Intl.DateTimeFormat().resolvedOptions().locale);
} catch {
  // Keep the default locale.
}
