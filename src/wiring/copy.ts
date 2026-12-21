import { createCopy } from '@wiringkit/core';

// Add every locale your app supports. Missing texts fall back to English.
export const copy = createCopy({
  en: {
    home: {
      greeting: 'Hello, {name}',
    },
    errors: {
      generic: 'Something went wrong. Please try again.',
      network: 'No connection. Check your internet.',
      session: 'Your session expired. Sign in again.',
    },
  },
  es: {
    home: {
      greeting: 'Hola, {name}',
    },
    errors: {
      generic: 'Algo salió mal. Inténtalo de nuevo.',
      network: 'Sin conexión. Revisa tu internet.',
      session: 'Tu sesión expiró. Inicia sesión otra vez.',
    },
  },
});

// Start in the device language.
try {
  copy.setLocale(Intl.DateTimeFormat().resolvedOptions().locale);
} catch {
  // Keep the default locale.
}
