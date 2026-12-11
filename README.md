# Madpop website

Next.js project for Madpop, maintained by Caltex.

## Development

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open http://localhost:3000. Edit `src/app/page.tsx` to start building the home page.

The project uses the App Router, TypeScript, Tailwind CSS, ESLint, and the `@/*` import alias for `src/*`.

## Validation

```sh
npm run lint
npm run build
```

## GitHub

Private repository: https://github.com/teamcaltex/madpop-website

The local `main` branch pushes to `origin/main`. This checkout uses the `teamcaltex` Git identity and a repository-local credential helper that selects the `teamcaltex` account from GitHub CLI's secure credential store.

```sh
git add .
git commit -m "Describe your change"
git push
```

If authentication expires, sign in with `gh auth login` using the Caltex Chrome profile. The helper configuration is local to this checkout; set it up separately when cloning onto another computer. Keep secrets in `.env.local`, which is ignored by Git.
