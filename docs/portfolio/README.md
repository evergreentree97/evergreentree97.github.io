# Portfolio documentation

These documents describe the current implementation, including the approved hero layout and motion and the behavior-preserving performance changes. Source files own rendered content and runtime values; Git history and the deployment workflow establish what has shipped.

| Scope | Reference |
| --- | --- |
| Selected introduction, contribution boundaries and public assets | [content.md](content.md) |
| Section order and implementation ownership | [structure.md](structure.md) |
| Current visual values | [DESIGN.md](../../DESIGN.md) |
| Prerendering, lossless images and frame/layout work | [performance.md](performance.md) |
| Development, checks and GitHub Pages deployment | [Repository README](../../README.md) |

The latest user request takes precedence. Preserve the selected introduction and accurate contribution scope. Superseded prompts, exploratory studies and chronological review documents have been removed from the repository. Do not recreate them as current instructions.

Run `npm run check` for code, asset or dependency changes. For documentation-only edits, check paths, links and agreement with the owning source; changes to the selected introduction or public-asset guide also need `npm run check:content`. Visual and interaction changes require desktop/mobile inspection. Verify rendering and delivery changes with `npm run build` and `npm run preview`, because development mode does not serve the prerendered HTML. When deployment is requested, confirm the matching commit in the successful `main` [workflow](https://github.com/evergreentree97/evergreentree97.github.io/actions/workflows/deploy.yml) and the [public site](https://evergreentree97.github.io/).
