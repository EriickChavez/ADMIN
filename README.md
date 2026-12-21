# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## WiringKit

Texts and feature flags can be changed from the superadmin panel
without shipping a new version. The integration lives in
`src/wiring`:

| File | What it holds |
| --- | --- |
| `copy.ts` | Every app text, per locale. English is the default |
| `flags.ts` | Feature flags and their in-code defaults |
| `index.ts` | `createWiring`, hooks and `loadWiringConfig` |

On startup `src/main.tsx` loads the remote config from the API and
applies it over the in-code defaults:

```ts
void loadWiringConfig(`${API_URL}/wiring-config`);
```

If the endpoint cannot be reached, the defaults keep working. The
backend side (table and endpoints) is documented in the
[WiringKit backend manual](https://github.com/EriickChavez/wiringkit#backend-manual),
and the editor is `@wiringkit/panel`, embedded in superadmin-panel.

### Copy (texts)

The device language picks the locale. A locale may be incomplete:
anything missing falls back to English. Add a text in `copy.ts`:

```ts
export const copy = createCopy({
  en: { home: { greeting: 'Hello, {name}' } },
  es: { home: { greeting: 'Hola, {name}' } },
});
```

Use it in a component:

```tsx
const copy = useCopy();
<h1>{formatCopy(copy.home.greeting, { name: firstName })}</h1>
```

From the panel, the same text is edited as `en.home.greeting` and
`es.home.greeting`. Placeholders like `{name}` must exist in every
locale; the panel flags rows where one is missing.

### Feature flags

Define the flag and its default in `flags.ts`:

```ts
export const flags = createFeatureFlags({
  showChecklist: true,
});
```

Gate UI with the hook:

```tsx
const showChecklist = useFeatureFlag('showChecklist');
{showChecklist && <Checklist steps={steps} />}
```

The panel toggles it remotely; the in-code value is only the default
used before the config loads or if it fails.
