# Help & Reference

This file is the single entry point for all user questions about token-user-system wallet. Read this file, then follow the instructions below based on the question type.

---

## Type 1: Skill usage questions

Questions like "怎么查余额", "消费趋势怎么查", "收支明细怎么看" — answer directly from the content below.

### What is token-user-system?

token-user-system is an AI open platform token management and billing system. This skill provides wallet management operations for the console app (backend-console, port 7081).

### FAQ

**Q: Where do I get the TUS_ACCESS_TOKEN?**
A: Log in to the console app via the web UI, then extract the JWT token from the browser's localStorage or cookies (usually under the key `token` or `Authorization`).

**Q: What is the difference between TUS_BASE_URL and the admin backend?**
A: `TUS_BASE_URL` should point to the console app (default port 7081), not the admin app (port 7080). Wallet operations are on the console side.

**Q: I get `[CONFIG_MISSING]` — what do I do?**
A: You haven't set the required environment variables. Run:

```bash
export TUS_BASE_URL=http://localhost:7081
export TUS_ACCESS_TOKEN=your-jwt-token
```

Alternatively, add them to a `.env` file in your project root or skill directory.

**Q: What wallet operations are supported?**
A: Currently supported view operations: balance overview, consumption trend, transaction records, coupon list, and corporate transfer bank info.

---

## Type 2: API usage questions

Questions about the backend API itself (e.g., "what fields does the balance API return?") — refer to the backend Swagger docs or the source code in `backend-console/src/main/java/com/zexun/web/controller/console/ConsoleWalletController.java`.
