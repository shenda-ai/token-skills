---
name: token-user-system
description: Assistant for token-user-system (用户系统), an AI open platform token management and billing system. Use when the user asks about account balance, wallet overview, consumption trend, transaction records, coupons, or any API usage related to the token-user-system backend.
---

# SKILL: token-user-system

token-user-system is an AI open platform token management and billing system built with Spring Boot 2.7 + Spring Cloud Alibaba.

## Environment Setup

This skill requires two environment variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `TUS_BASE_URL` | Backend base URL (console app) | `http://localhost:7081` |
| `TUS_ACCESS_TOKEN` | JWT access token (with Bearer prefix) | `eyJhbGciOiJIUzUxMiJ9...` |

You can set them via environment variables or a `.env` file in the skill directory or project root.

## How to Execute

1. **First invocation only** — read `${CLAUDE_SKILL_DIR}/docs/setup.md` for configuration, auth headers, and runtime detection.
2. Match the action from the table below.
3. Read the corresponding doc file for detailed steps.
4. If no arguments or unrecognized action, show the help table below.
5. If the user asks about token-user-system (what it is, how to use a command, or any API usage question) — read `${CLAUDE_SKILL_DIR}/docs/help.md` and follow the instructions there.

## Actions

| Action | Description | Details |
|--------|-------------|---------|
| `balance` | Show account wallet overview | `docs/actions-wallet.md` |
| `trend` | Show consumption trend (7/30/90 days) | `docs/actions-wallet.md` |
| `transactions` | List wallet transaction records | `docs/actions-wallet.md` |
| `coupons` | List my cash coupons | `docs/actions-wallet.md` |
| `corporate-info` | Show corporate transfer bank info | `docs/actions-wallet.md` |

## Response Format

The API returns responses in this format:

```json
{
  "code": 200,
  "msg": "操作成功",
  "data": { ... }
}
```

## Authentication

The skill sends a standard Bearer token plus fixed headers so the server skips parameter encryption (AES key is not needed client-side):

```text
Authorization: Bearer <TUS_ACCESS_TOKEN>
Crypto-Version: *.*.*      # tells server to skip AES decryption
accountType: S_             # skill identifier
platformType: skill          # request source
DeviceType: pc               # device type
```

Platform headers are sent automatically; no extra configuration required.
