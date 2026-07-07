## Action: `balance`

Show account wallet overview.

```bash
${CLAUDE_SKILL_DIR}/scripts/api.js balance
```

Calls `GET /console/wallet/overview` and displays:
- 账户总资产 (balance)
- 可用余额 (usableBalance)
- 代金券余额 (voucher)
- 授信额度 (creditLimit)
- 待入账金额 (pendingAmount)
- 待入账笔数 (pendingCount)

---

## Action: `trend`

Show consumption trend for the specified period.

```bash
${CLAUDE_SKILL_DIR}/scripts/api.js trend [days]
```

Calls `GET /console/wallet/consumption/trend?days={7|30|90}`.

- `days` (optional): Number of days — must be 7, 30, or 90. Defaults to 30 if not specified.

Displays daily consumption amount for the specified period.

---

## Action: `transactions`

List wallet transaction records with optional filters.

```bash
${CLAUDE_SKILL_DIR}/scripts/api.js transactions [recordType] [startDate] [endDate]
```

Calls `GET /console/wallet/transaction/list` with query parameters.

Parameters:
- `recordType` (optional): Filter by type — `recharge`, `coupon_buy`, `coupon_redeem`
- `startDate` (optional): Start date in `yyyy-MM-dd` format
- `endDate` (optional): End date in `yyyy-MM-dd` format

Displays: type, order number, time, amount, status.

---

## Action: `coupons`

List my cash coupons.

```bash
${CLAUDE_SKILL_DIR}/scripts/api.js coupons
```

Calls `GET /console/wallet/coupon/list`.

Displays coupon statistics (unredeemed/redeemed/voided count) and coupon details.

---

## Action: `corporate-info`

Show corporate transfer bank account information.

```bash
${CLAUDE_SKILL_DIR}/scripts/api.js corporate-info
```

Calls `GET /console/wallet/recharge/corporate/info`.

Displays bank account details for corporate transfer payments.
