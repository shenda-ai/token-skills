# Setup

## Configuration

Configuration is loaded in the following priority order (higher overrides lower):

1. **Environment variables** (highest priority, recommended)
2. **Skill directory `.env`** (next to SKILL.md)
3. **Project root `.env`** — project-level config

Required variables — recommended to export in your shell profile:

```bash
export TUS_BASE_URL=http://localhost:7081
export TUS_ACCESS_TOKEN=eyJhbGciOiJIUzUxMiJ9...
```

Alternatively, create a `.env` file (make sure it's in `.gitignore`). Environment variables are preferred over `.env` files because `.env` files risk accidental commits even with `.gitignore` in place. If you do use `.env`, never commit it to version control.

## Mental Model

This skill uses a single JavaScript script `scripts/api.js` to handle all token-user-system console wallet operations.

Management API calls:

```bash
${CLAUDE_SKILL_DIR}/scripts/api.js <action> [args...]
```

## Authentication

Every API request uses JWT Bearer token auth:

```text
Authorization: Bearer <TUS_ACCESS_TOKEN>
```

The token is passed via the `Authorization` header. No `New-Api-User` header is required.

## Error Handling

- If the API returns a non-success response, display the error message clearly
- If authentication fails (401/403), suggest checking the `TUS_ACCESS_TOKEN`
- If the script returns `[CONFIG_MISSING]`, stop retrying and tell the user to set the required environment variables or `.env` values first
