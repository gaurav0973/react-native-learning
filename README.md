# Task UI App (Expo + React Native + NativeWind)

A beginner-friendly, modular React Native app built with Expo Router and NativeWind.

## 1. Run The Project

```bash
bun install
bunx expo start
```


## 2. Project Structure

```text
first-project/
├─ app/
│  ├─ _layout.tsx
│  └─ index.tsx
├─ src/
│  ├─ components/
│  │  ├─ DateSelector.tsx
│  │  ├─ FilterTabs.tsx
│  │  ├─ Header.tsx
│  │  ├─ TaskCard.tsx
│  │  └─ index.ts
│  ├─ data/
│  │  ├─ tasks.ts
│  │  └─ index.ts
│  └─ theme/
│     └─ colors.ts
├─ assets/
├─ global.css
├─ tsconfig.json
└─ package.json
```


## 3. Styling System: How It Works

This project uses **NativeWind** (Tailwind-style classes for React Native).

### Styling flow

1. Design tokens are defined in `global.css` using `@theme` variables.
2. You use those tokens in class names like `bg-surface`, `text-textPrimary`, `border-border`.
3. Shared JS constants in `src/theme/colors.ts` are used when className is not enough (for icon color, inline styles, etc.).

### Example

- `className="bg-surface border border-border"` comes from color tokens in `global.css`.
- `color={Colors.textSecondary}` in icons comes from `src/theme/colors.ts`.




