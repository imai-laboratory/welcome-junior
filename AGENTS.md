# Project notes

- Use the pnpm version pinned in `mise.toml` and `package.json`.
- This project uses Vite+ for the Vite toolchain. Run `pnpm dev` for development, `pnpm build` to build, and `pnpm exec vp check` for type, lint, and format checks.
- `vite.config.js` copies `public/past_images/**/*` to `dist/images` to preserve existing `/images/...` URLs used by related sites. Preserve this mapping when changing static asset handling.
