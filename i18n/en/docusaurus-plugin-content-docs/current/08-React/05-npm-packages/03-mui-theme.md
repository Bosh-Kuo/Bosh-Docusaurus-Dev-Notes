---
title: "A Complete Guide to MUI Themes: From the Basics to Advanced Customization"
sidebar_label: "MUI - Theme"
description: A complete introduction to MUI (Material-UI) themes, covering the core APIs, palette, dark mode, typography, spacing, breakpoints, component customization, and advanced features such as CSS theme variables.
slug: "/React/mui-theme"
last_update:
  date: 2024-12-11
keywords: [UI Library, MUI, Theme, Material UI, React]
tags: [UI Library, React]
---

:::note[Version Information]
The basic APIs here work in **MUI v5.x** and **v6.x**. The CSS variables examples use the **v6** `createTheme` and `ThemeProvider` APIs. For styles based on props, v6 recommends putting `variants` in the relevant `styleOverrides` slot. Check the docs for your version if you're using a different release.
:::

## **Introduction** {#前言}

Keeping a React app looking consistent gets harder as it grows. Before long, colors, fonts, and spacing values are scattered across the codebase. With [MUI](https://mui.com/) (Material UI), you can define those choices in a theme and use them throughout the app.

I've collected the bits of MUI theming you're likely to reach for, from the first theme you create to more involved customization.

:::info[A Guide to the Official Documentation]
Most of this article draws on MUI's official [Theming](https://mui.com/material-ui/customization/theming/) documentation. Think of it as a quick guide to the available features and how to use them. Each section links to the relevant documentation if you want to go further.
:::


<br/>


## **Quick Start** {#快速開始}

Let's start by giving a button a custom primary color.

```jsx
import React from 'react';
import { createTheme, ThemeProvider, Button } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
    },
  },
});

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="contained" color="primary">
        Click me!
      </Button>
    </ThemeProvider>
  );
};

export default App;
```

This example shows the three basic steps in using an MUI theme:

1. **Create the theme:** Define your visual settings with `createTheme`.
2. **Provide the theme:** Pass it to child components through `ThemeProvider`.
3. **Use the theme:** MUI components automatically apply the styles defined in it.

Next, let's look at each core API in more detail.


<br/>


## **Core APIs** {#核心-api}

You'll use three APIs most often. Create a theme with `createTheme`, pass it down with `ThemeProvider`, and read it with `useTheme`.

| API | Purpose | Where to use it |
| --------------- | ------------------------ | ------------------------------------ |
| `createTheme` | Create a theme configuration object | Usually in a separate theme file |
| `ThemeProvider` | Provide the theme through React Context | At the application root or around a section that needs a different theme |
| `useTheme` | Access theme values inside a component | In any component that needs to read the theme |

### **[createTheme](https://mui.com/material-ui/customization/theming/#createtheme-options-args-theme)** {#createtheme}

`createTheme` is the main function for creating a theme. It accepts a configuration object with settings such as the palette, typography, and spacing:

```jsx
import { createTheme } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
    },
    secondary: {
      main: '#f50057',
    },
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
    fontSize: 14,
  },
  spacing: 8,
});
```

:::tip[Merging Themes]
Use the `deepmerge` utility to merge multiple theme configurations:

```jsx
import { deepmerge } from '@mui/utils';
import { createTheme } from '@mui/material/styles';

const theme = createTheme(deepmerge(baseTheme, customTheme));
```
:::

### **[ThemeProvider](https://mui.com/material-ui/customization/theming/#themeprovider)** {#themeprovider}

`ThemeProvider` passes the theme to all child components through React Context. We usually place it at the application root:

```jsx
import React from 'react';
import { ThemeProvider } from '@mui/material';
import App from './App';
import theme from './theme';

const Root = () => {
  return (
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  );
};

export default Root;
```

:::note[Nested Themes]
You can also nest multiple `ThemeProvider` components. The inner theme overrides the outer one, which is useful when a section needs its own theme:

```jsx
<ThemeProvider theme={outerTheme}>
  <Checkbox defaultChecked />  {/* Uses outerTheme */}
  <ThemeProvider theme={innerTheme}>
    <Checkbox defaultChecked />  {/* Uses innerTheme */}
  </ThemeProvider>
</ThemeProvider>
```
:::

### **[useTheme Hook](https://mui.com/material-ui/customization/theming/#accessing-the-theme-in-a-component)** {#usetheme-hook}

Use the `useTheme` hook when you need to access theme values dynamically inside a component:

```jsx
import { useTheme } from '@mui/material/styles';

function PriceTag({ price }) {
  const theme = useTheme();
  
  return (
    <span style={{ 
      color: theme.palette.primary.main,
      padding: theme.spacing(1, 2),
    }}>
      ${price}
    </span>
  );
}
```


<br/>


## **An Overview of Theme Configuration** {#主題配置變數總覽}

An MUI theme has several configuration sections, each responsible for a different aspect of the application's appearance:

| Configuration section | Purpose | Common settings |
| ------------------------------------------------------------------------- | ---------- | --------------------------------------- |
| [palette](https://mui.com/material-ui/customization/palette/) | Colors | primary, secondary, error, background colors |
| [typography](https://mui.com/material-ui/customization/typography/) | Typography | fontFamily, fontSize, heading styles |
| [spacing](https://mui.com/material-ui/customization/spacing/) | Spacing | Base spacing unit (8px by default) |
| [breakpoints](https://mui.com/material-ui/customization/breakpoints/) | Responsive breakpoints | Widths for xs, sm, md, lg, xl |
| [zIndex](https://mui.com/material-ui/customization/z-index/) | Stacking order | z-index values for modals, drawers, tooltips, and more |
| [transitions](https://mui.com/material-ui/customization/transitions/) | Transitions | duration, easing functions |
| [components](https://mui.com/material-ui/customization/theme-components/) | Component styles | defaultProps and styleOverrides for each component |

### **Custom Theme Variables** {#自訂主題變數}

You can add your own variables alongside the built-in sections. This is useful for project-specific design tokens:

```jsx
const theme = createTheme({
  status: {
    danger: orange[500],
  },
  customShadows: {
    card: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
});
```

:::warning[For TypeScript Users]
With TypeScript, extend the type definitions through [module augmentation](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation):

```tsx
declare module '@mui/material/styles' {
  interface Theme {
    status: {
      danger: string;
    };
    customShadows: {
      card: string;
    };
  }
  interface ThemeOptions {
    status?: {
      danger?: string;
    };
    customShadows?: {
      card?: string;
    };
  }
}
```
:::


<br/>


## **Palette** {#palette-調色板}

The palette is one of the most frequently customized parts of an MUI theme. It defines all the colors used in the application.

### **Default Color Categories** {#預設顏色種類}

MUI provides six semantic color categories by default, each with a specific purpose:

| Color category | Purpose | Default color |
| ----------- | ------------------ | -------- |
| `primary` | Primary actions, brand color | Blue |
| `secondary` | Secondary actions, supporting color | Purple |
| `error` | Error states, delete actions | Red |
| `warning` | Warning messages | Orange |
| `info` | Informational messages | Light blue |
| `success` | Success states | Green |

Each color category has the following properties:

```tsx
interface PaletteColor {
  light?: string;      // Light shade
  main: string;        // Main color (required)
  dark?: string;       // Dark shade
  contrastText?: string; // Contrasting text color
}
```

### **Three Ways to Configure Colors** {#三種設定顏色的方式}

**Option 1: Use MUI's Built-in Colors**

The simplest approach is to import a [color object](https://mui.com/material-ui/customization/color/) from MUI. It supplies numbered shades that MUI uses to fill in tokens such as `light`, `main`, and `dark`:

```jsx
import { createTheme } from '@mui/material/styles';
import { blue, pink } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: blue,
    secondary: pink,
  },
});
```

**Option 2: Specify Only the main Color**

If you provide only `main`, MUI calculates `light`, `dark`, and `contrastText` automatically:

```jsx
const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
    },
  },
});
```

**Option 3: Customize Every Color Value**

For precise control over each shade:

```jsx
const theme = createTheme({
  palette: {
    primary: {
      light: '#64b5f6',
      main: '#2196f3',
      dark: '#1976d2',
      contrastText: '#fff',
    },
  },
});
```

### **Adding Custom Color Categories** {#新增自訂顏色種類}

You can add project-specific color categories alongside the six defaults:

```jsx
const theme = createTheme({
  palette: {
    neutral: {
      main: '#64748B',
      contrastText: '#fff',
    },
    brand: {
      main: '#FF6B35',
      light: '#FF8F66',
      dark: '#CC5529',
      contrastText: '#000',
    },
  },
});
```

:::warning[For TypeScript Users]
When adding custom colors, extend the `Palette` and `PaletteOptions` interfaces:

```tsx
declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary'];
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
    brand?: PaletteOptions['primary'];
  }
}
```

To use these colors on Button or other components, also extend the relevant component's props:

```tsx
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
    brand: true;
  }
}
```
:::


<br/>


## **Dark Mode** {#dark-mode-深色模式}

Dark mode is a standard feature in modern applications. MUI supports both a simple static configuration and dynamic switching.

### **Basic Configuration** {#基本設定}

The simplest approach is to set `palette.mode` to `'dark'`:

```jsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />  {/* Important: adjusts the background and text colors automatically */}
      <main>This app is using dark mode</main>
    </ThemeProvider>
  );
}
```

:::tip[What CssBaseline Does]
`<CssBaseline />` sets appropriate background and text colors based on the current `palette.mode`. In dark mode, it uses a dark background and light text. I recommend including this component whenever you use dark mode.
:::

### **Switching Between Light and Dark Mode** {#動態切換-lightdark-mode}

In practice, we usually want users to be able to switch themes. Here's a complete implementation:

```tsx
import React, { createContext, useContext, useMemo, useState } from 'react';
import { ThemeProvider, createTheme, PaletteMode } from '@mui/material';
import { amber, deepOrange, grey } from '@mui/material/colors';

// 1. Create a context to manage theme switching
const ColorModeContext = createContext({ toggleColorMode: () => {} });

// 2. Generate theme settings based on the mode
const getDesignTokens = (mode: PaletteMode) => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          primary: amber,
          background: { default: '#fafafa', paper: '#fff' },
          text: { primary: grey[900], secondary: grey[700] },
        }
      : {
          primary: deepOrange,
          background: { default: '#121212', paper: '#1e1e1e' },
          text: { primary: '#fff', secondary: grey[400] },
        }),
  },
});

// 3. Create the provider component
export function ThemeContextProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<PaletteMode>('light');

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
      },
    }),
    []
  );

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
}

// 4. Use it in a component
function ThemeToggleButton() {
  const { toggleColorMode } = useContext(ColorModeContext);
  return <button onClick={toggleColorMode}>Toggle theme</button>;
}
```

### **Following the System Preference** {#跟隨系統設定}

In a client-rendered app, you can read the system preference with `window.matchMedia` to choose the initial mode. This example reads it once at startup.

```tsx
const getInitialMode = (): PaletteMode => {
  // Check for a saved preference
  const savedMode = localStorage.getItem('themeMode');
  if (savedMode === 'light' || savedMode === 'dark') return savedMode;
  
  // Otherwise, follow the system preference
  return window.matchMedia('(prefers-color-scheme: dark)').matches 
    ? 'dark' 
    : 'light';
};

const [mode, setMode] = useState<PaletteMode>(getInitialMode);
```


<br/>


## **Typography** {#typography-字型設定}

Typography defines how text appears throughout the application, including font family, size, and weight.

### **Global Font Settings** {#全域字型設定}

```jsx
const theme = createTheme({
  typography: {
    // Font family (applied to all text)
    fontFamily: [
      'Inter',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      'sans-serif',
    ].join(','),
    
    // Base font size (14px by default)
    fontSize: 14,
    
    // HTML font-size (used for rem calculations; 16px by default)
    htmlFontSize: 16,
  },
});
```

### **Typography Variants** {#typography-variants}

MUI provides 13 default typography variants, each of which can be customized independently:

| Variant | Default HTML tag | Purpose |
| -------------------- | --------------- | -------- |
| h1 ~ h6 | `<h1>` ~ `<h6>` | Headings |
| subtitle1, subtitle2 | `<h6>` | Subheadings |
| body1, body2 | `<p>` | Body text |
| button | `<span>` | Button text |
| caption | `<span>` | Captions |
| overline | `<span>` | Label text |

```jsx
const theme = createTheme({
  typography: {
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none', // Disable the default uppercase transformation
      fontWeight: 600,
    },
  },
});
```

:::tip[Disabling Uppercase Button Text]
MUI converts Button text to uppercase by default. To disable this, set `textTransform: 'none'` in `typography.button`.
:::


<br/>


## **Spacing** {#spacing-間距系統}

MUI's spacing system keeps the gaps between UI elements consistent. The default base unit is **8px**.

### **Using the spacing Function** {#使用-spacing-函數}

```jsx
const theme = createTheme();

// A single value
theme.spacing(2);      // '16px' (8 * 2)
theme.spacing(0.5);    // '4px'  (8 * 0.5)

// Multiple values (like CSS shorthand)
theme.spacing(1, 2);       // '8px 16px'
theme.spacing(1, 2, 3);    // '8px 16px 24px'
theme.spacing(1, 2, 3, 4); // '8px 16px 24px 32px'
```

### **Customizing the Base Unit** {#自訂基礎單位}

```jsx
// Use a 4px base unit instead
const theme = createTheme({
  spacing: 4,
});
theme.spacing(2); // '8px' (4 * 2)

// Use a custom function (Bootstrap style)
const remTheme = createTheme({
  spacing: (factor) => `${0.25 * factor}rem`,
});
remTheme.spacing(4); // '1rem'
```


<br/>


## **Responsive Breakpoints** {#breakpoints-響應式斷點}

MUI provides five default breakpoints for responsive layouts:

| Breakpoint | Width | Suitable devices |
| ---- | ------- | -------------------- |
| `xs` | 0px+ | Phones (portrait) |
| `sm` | 600px+ | Phones (landscape), small tablets |
| `md` | 900px+ | Tablets |
| `lg` | 1200px+ | Laptops, desktops |
| `xl` | 1536px+ | Large screens |

### **Customizing Breakpoint Values** {#自訂斷點值}

```jsx
const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 576,   // Use Bootstrap's values
      md: 768,
      lg: 992,
      xl: 1200,
    },
  },
});
```

### **Using Breakpoints in Styles** {#在樣式中使用斷點}

MUI provides several helper functions for responsive styles:

```jsx
const StyledBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  
  // Screen width < md (900px)
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(1),
  },
  
  // Screen width >= md (900px)
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(3),
  },
  
  // md <= screen width < lg
  [theme.breakpoints.between('md', 'lg')]: {
    backgroundColor: 'lightblue',
  },
  
  // Match a specific breakpoint range
  [theme.breakpoints.only('sm')]: {
    border: '1px solid red',
  },
}));
```

| Helper function | Meaning | Generated media query |
| --------------------- | ------------- | ------------------------------------------------------ |
| `up('md')` | md and up | `@media (min-width: 900px)` |
| `down('md')` | Below md | `@media (max-width: 899.95px)` |
| `between('sm', 'lg')` | Between sm and lg | `@media (min-width: 600px) and (max-width: 1199.95px)` |
| `only('md')` | Only the md range | `@media (min-width: 900px) and (max-width: 1199.95px)` |


<br/>


## **Customizing Component Styles** {#元件樣式客製化}

How far should the change reach? MUI gives us options for one component instance, a component we'll reuse, and defaults across the theme.

| Approach | Use case | Scope |
| ------------------ | ---------------------- | ---------------- |
| `sx` prop | Quick adjustments to a single component | That component instance |
| `styled()` | Reusable customized components | Wherever the component is used |
| Theme `components` | Consistent global settings | The entire application |

### **The sx Prop: Quick Style Adjustments** {#sx-prop快速樣式調整}

The `sx` prop is the quickest way to adjust styles and supports theme-aware shorthand:

```jsx
<Button
  sx={{
    // Use theme values directly
    bgcolor: 'primary.main',
    color: 'primary.contrastText',
    
    // Use the spacing function
    p: 2,        // padding: theme.spacing(2)
    mt: 1,       // marginTop: theme.spacing(1)
    
    // Responsive styles
    width: { xs: '100%', md: 'auto' },
    
    // Pseudo-classes and nested selectors
    '&:hover': {
      bgcolor: 'primary.dark',
    },
  }}
>
  Styled Button
</Button>
```

### **styled(): Creating Reusable Components** {#styled建立可重用元件}

Use `styled()` when you need a reusable customized component:

```tsx
import { styled } from '@mui/material/styles';
import Button, { ButtonProps } from '@mui/material/Button';

interface GradientButtonProps extends ButtonProps {
  gradient?: 'primary' | 'secondary';
}

const GradientButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'gradient',
})<GradientButtonProps>(({ theme, gradient = 'primary' }) => ({
  background: gradient === 'primary'
    ? `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`
    : `linear-gradient(45deg, ${theme.palette.secondary.main}, ${theme.palette.secondary.light})`,
  color: theme.palette.common.white,
  '&:hover': {
    opacity: 0.9,
  },
}));

// Usage
<GradientButton gradient="secondary">Gradient</GradientButton>
```

:::note[shouldForwardProp]
`shouldForwardProp` filters out props that shouldn't reach the underlying DOM element. Custom props such as `gradient` can produce warnings if passed to the DOM, so we need to filter them out.
:::

### **Theme components: Global Style Settings** {#theme-components全域樣式設定}

Defining component styles in the theme keeps the application consistent:

```jsx
const theme = createTheme({
  components: {
    // Component names must start with "Mui"
    MuiButton: {
      // Set default props
      defaultProps: {
        variant: 'contained',
        disableElevation: true,
      },
      // Override default styles
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
        // Target a specific variant
        containedPrimary: {
          '&:hover': {
            backgroundColor: '#1565c0',
          },
        },
      },
    },
    
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
    },
    
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: theme.spacing(2),
          boxShadow: theme.shadows[2],
        }),
      },
    },
  },
});
```

:::tip[Dynamic Styles]
A `styleOverrides` slot can take a callback that reads the `theme` and `ownerState`, which includes props and internal state. The next example shows the older pattern. MUI v6 deprecates the `ownerState` callback for prop-based styles and recommends slot-level `variants` for those cases.

```jsx
styleOverrides: {
  root: ({ theme, ownerState }) => ({
    ...(ownerState.variant === 'contained' && {
      backgroundColor: theme.palette.primary.main,
    }),
  }),
},
```
:::


<br/>


## **CSS Theme Variables (Advanced)** {#css-theme-variables進階}

MUI began experimenting with CSS theme variables in v5. The examples below use MUI v6's `createTheme({ cssVariables: true })` syntax. This has a few useful benefits:

- **Avoid dark mode flicker:** For SSR, use `InitColorSchemeScript` to set the color mode before the first paint and avoid a flash of the wrong theme.
- **Use across frameworks:** CSS variables work outside React too, including plain CSS and Web Components.
- **Easier development:** Inspect and modify theme values directly in the browser's DevTools.

### **Enabling CSS Theme Variables** {#啟用-css-theme-variables}

```jsx
const theme = createTheme({
  cssVariables: true,
});

function App() {
  return <ThemeProvider theme={theme}>...</ThemeProvider>;
}
```

Once enabled, MUI generates CSS variables in `:root`:

```css
:root {
  --mui-palette-primary-main: #1976d2;
  --mui-palette-primary-light: #42a5f5;
  --mui-palette-primary-dark: #1565c0;
  --mui-palette-background-default: #fff;
  --mui-spacing: 8px;
  /* ...more variables */
}
```

### **Using CSS Variables in Styles** {#在樣式中使用-css-變數}

Access CSS variables through `theme.vars`:

```jsx
// In styled components
const StyledCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
  borderRadius: theme.vars.shape.borderRadius,
}));

// In the sx prop (uses CSS variables automatically)
<Box sx={{ bgcolor: 'background.paper', color: 'text.primary' }} />
```

### **Using Variables in Plain CSS** {#在純-css-中使用}

CSS variables work in any CSS file. This is useful when you need theme styles outside MUI components:

```css
/* global.css */
.custom-element {
  background-color: var(--mui-palette-primary-main);
  padding: var(--mui-spacing);
  border-radius: var(--mui-shape-borderRadius);
}

/* Responsive styles */
@media (prefers-color-scheme: dark) {
  .custom-element {
    background-color: var(--mui-palette-primary-dark);
  }
}
```

### **Using Variables with Dark Mode** {#配合-dark-mode-使用}

CSS theme variables are particularly useful when combined with dark mode:

```jsx
const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'class', // Switch color schemes using classes
  },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#1976d2' },
        background: { default: '#fafafa' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#90caf9' },
        background: { default: '#121212' },
      },
    },
  },
});
```

Call `useColorScheme` from a component under the provider to switch modes. MUI keeps the class in sync with the active mode.

```jsx
import { useColorScheme } from '@mui/material/styles';

function DarkModeButton() {
  const { mode, setMode } = useColorScheme();
  if (!mode) return null;

  return <button onClick={() => setMode('dark')}>Switch to dark mode</button>;
}
```


<br/>


## **Best Practice: Organizing Theme Files** {#best-practice主題檔案組織}

As the project grows, it helps to organize theme code in its own directory:

```
src/
├── theme/
│   ├── index.ts          # Main theme export
│   ├── palette.ts        # Palette settings
│   ├── typography.ts     # Typography settings
│   ├── components.ts     # Component style overrides
│   └── breakpoints.ts    # Breakpoint settings
```

```tsx
// theme/palette.ts
export const palette = {
  primary: {
    main: '#1976d2',
    light: '#42a5f5',
    dark: '#1565c0',
  },
  // ...
};

// theme/index.ts
import { createTheme } from '@mui/material/styles';
import { palette } from './palette';
import { typography } from './typography';
import { components } from './components';

export const theme = createTheme({
  palette,
  typography,
  components,
});
```

:::tip[Theme Design Tips]
1. **Start with the design system:** Define the basic tokens, such as palette, typography, and spacing, before working on component styles.
2. **Use the Default Theme Viewer:** MUI's [Default Theme Viewer](https://mui.com/material-ui/customization/default-theme/) shows all the default values.
3. **Customize gradually:** You don't need to define everything at once. Start with the parts that need adjustment most.
4. **Stay consistent:** Use theme values rather than hardcoded values wherever possible to make maintenance easier.
:::


<br/>


## **Useful Tools** {#實用工具}

Here are a few tools for creating and adjusting MUI themes:

| Tool | Purpose |
| ------------------------------------------------------------------------------------ | -------------------------------------- |
| [**MUI Theme Creator**](https://zenoo.github.io/mui-theme-creator/) | A visual theme editor with live previews of components |
| [**Material Palette Generator**](https://m2.material.io/inline-tools/color/) | Generate a complete palette from a primary color |
| [**Default Theme Viewer**](https://mui.com/material-ui/customization/default-theme/) | Inspect all values in MUI's default theme |
| [**Figma MUI Kit**](https://www.figma.com/community/file/912837788133317724) | The official Figma design kit |


<br/>


## **Reference** {#reference}

- **[Theming](https://mui.com/material-ui/customization/theming/)** - Theme system overview
- **[Palette](https://mui.com/material-ui/customization/palette/)** - Detailed palette configuration
- **[Dark mode](https://mui.com/material-ui/customization/dark-mode/)** - Dark mode implementation guide
- **[Typography](https://mui.com/material-ui/customization/typography/)** - Typography settings
- **[Spacing](https://mui.com/material-ui/customization/spacing/)** - Spacing system
- **[Breakpoints](https://mui.com/material-ui/customization/breakpoints/)** - Responsive breakpoints
- **[Themed components](https://mui.com/material-ui/customization/theme-components/)** - Component style customization
- **[CSS theme variables](https://mui.com/material-ui/customization/css-theme-variables/overview/)** - CSS variable features
- **[Default theme viewer](https://mui.com/material-ui/customization/default-theme/)** - Default theme viewer
