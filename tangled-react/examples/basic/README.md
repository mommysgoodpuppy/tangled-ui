# Basic Showcase

This example renders a small slice of the Tangled UI using the React components from `@tangled/react`.

## Run with Vite

```bash
npm create vite@latest tangled-react-demo -- --template react-swc-ts
cd tangled-react-demo
npm install
npm install @tangled/react react@19.0.0-rc react-dom@19.0.0-rc
npm install -D tailwindcss
npx tailwindcss init

# Replace src/App.tsx with the contents of examples/basic/App.tsx
# and import the styles in src/main.tsx:
import "@tangled/react/styles.css";

npm run dev
```

The layout, typography, and component styles will mirror the Go + HTMX templates under `stuff/core/appview`.
