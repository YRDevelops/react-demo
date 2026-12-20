# React + Vite Demo (BitsRezzo Lab)

React 18 + Vite 6 single-page app built into `dist/` and served via `nginxinc/nginx-unprivileged:stable-alpine` on container port `8080`.

## Run locally
```bash
npm install
npm run dev
```

## Build & Deploy with BitsDeploy
- Framework detection: `Vite`
- Build command: `npm run build`
- Build output: `dist`
- Container port: `8080`
- Health check path: `/`
- Suggested preview hostname: `react-demo.localhost`
