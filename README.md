# token-skills

Skills for [models.ipsunion.com](https://models.ipsunion.com/) — AI open platform token management and billing system.

Provides wallet management operations (balance, consumption trend, transaction records, coupons, etc.) for the console app.

## Installation

Use `npx` to install:

```bash
npx skills add https://github.com/shenda-ai/token-skills --skill token-user-system
```

Or install globally:

```bash
npx skills add https://github.com/shenda-ai/token-skills --skill token-user-system -g
```

## Configuration

Set the following two variables before using the skill. **Recommended: export as environment variables** (e.g. in your shell profile):

```bash
export TUS_BASE_URL=http://localhost:7081
export TUS_ACCESS_TOKEN=eyJhbGciOiJIUzUxMiJ9...
```

Alternatively, you can create a `.env` file in the project root or the skill directory. Make sure `.env` is in your `.gitignore`.

- `TUS_BASE_URL` — Backend base URL (console app, port 7081)
- `TUS_ACCESS_TOKEN` — JWT access token (obtained after logging into the console web UI)

## Usage

| Action | Usage | Description |
| ------ | ----- | ----------- |
| `balance` | `node api.js balance` | Show account wallet overview |
| `trend` | `node api.js trend [days]` | Show consumption trend (7/30/90 days) |
| `transactions` | `node api.js transactions [type] [startDate] [endDate]` | List wallet transaction records |
| `coupons` | `node api.js coupons` | List my cash coupons |
| `corporate-info` | `node api.js corporate-info` | Show corporate transfer bank info |

### Examples

```bash
# Check balance
node api.js balance

# Consumption trend for last 7 days
node api.js trend 7

# Transaction records (all types, last 30 days)
node api.js transactions

# Transaction records filtered by type
node api.js transactions recharge 2025-01-01 2025-01-31

# List coupons
node api.js coupons

# Corporate transfer bank info
node api.js corporate-info
```

## Requirements

One of the following JS runtimes (the skill auto-detects):

- [Node.js](https://nodejs.org) >= 18
- [Bun](https://bun.sh)
- [Deno](https://deno.land)

## License

MIT
