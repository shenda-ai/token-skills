/**
 * API caller for token-user-system
 * Usage: <runtime> api.js <action> [args]
 *
 * Runs on: node (>=18), bun, deno
 * Zero dependencies — native fetch + JSON only
 */

const { BASE_URL, ACCESS_TOKEN } = require("./env");

// --- Args ---

const args = process.argv.slice(2);
const action = args[0];

if (!action) {
  console.error("Usage: api.js <action> [args...]");
  console.error("Actions: balance, trend, transactions, coupons, corporate-info");
  process.exit(1);
}

// --- Helpers ---

async function apiCall(method, path, body) {
  const headers = {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
    "Content-Type": "application/json",
    "Crypto-Version": "*.*.*",   // skip server-side AES decryption
    accountType: "S_",             // fixed skill identifier
    platformType: "skill",         // request source
    DeviceType: "pc",              // device type
  };

  const fetchOptions = { method, headers };

  if (body) {
    fetchOptions.body = JSON.stringify(body);
  }

  const res = await fetch(`${BASE_URL}${path}`, fetchOptions);
  const text = await res.text();

  if (res.status >= 400) {
    console.error(`HTTP ${res.status} Error:`);
    console.error(text);
    process.exit(1);
  }

  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

function formatMoney(value) {
  if (value === undefined || value === null) return "N/A";
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "N/A";
  return num.toFixed(2);
}

function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// --- Actions ---

async function balance() {
  const data = await apiCall("GET", "/console/wallet/overview");

  if (data.code !== 200) {
    console.error(`API Error: ${data.msg || JSON.stringify(data)}`);
    process.exit(1);
  }

  const vo = data.data || {};
  console.log("=== 账户余额概览 ===");
  console.log(`账户总资产:    ¥${formatMoney(vo.balance)}`);
  console.log(`可用余额:      ¥${formatMoney(vo.usableBalance)}`);
  console.log(`代金券余额:    ¥${formatMoney(vo.voucher)}`);
  console.log(`授信额度:      ¥${formatMoney(vo.creditLimit)}`);
  console.log(`待入账金额:    ¥${formatMoney(vo.pendingAmount)}`);
  console.log(`待入账笔数:    ${vo.pendingCount !== undefined ? vo.pendingCount : "N/A"}`);
}

async function trend() {
  const days = args[1] || "30";
  const data = await apiCall("GET", `/console/wallet/consumption/trend?days=${days}`);

  if (data.code !== 200) {
    console.error(`API Error: ${data.msg || JSON.stringify(data)}`);
    process.exit(1);
  }

  const list = data.data || [];
  console.log(`=== 消费趋势（近${days}天）===`);
  if (list.length === 0) {
    console.log("暂无数据");
    return;
  }
  list.forEach((item) => {
    console.log(`${item.date}  ¥${formatMoney(item.amount)}`);
  });
}

async function transactions() {
  const recordType = args[1] || "";
  const startDate = args[2] || "";
  const endDate = args[3] || "";
  let url = "/console/wallet/transaction/list";
  const params = [];
  if (recordType) params.push(`recordType=${recordType}`);
  if (startDate) params.push(`startDate=${startDate}`);
  if (endDate) params.push(`endDate=${endDate}`);
  if (params.length > 0) url += "?" + params.join("&");

  const data = await apiCall("GET", url);

  if (data.code !== 200) {
    console.error(`API Error: ${data.msg || JSON.stringify(data)}`);
    process.exit(1);
  }

  const list = data.data || [];
  console.log("=== 收支明细 ===");
  if (list.length === 0) {
    console.log("暂无数据");
    return;
  }

  // 表头
  console.log("类型 | 单号 | 时间 | 金额 | 状态");
  console.log("-".repeat(80));
  list.forEach((item) => {
    const type = item.typeName || item.recordType || "N/A";
    const orderNo = item.orderNo || "N/A";
    const time = formatDate(item.eventTime);
    const amount = `¥${formatMoney(item.amount)}`;
    const status = item.status || "N/A";
    console.log(`${type} | ${orderNo} | ${time} | ${amount} | ${status}`);
  });
}

async function coupons() {
  const data = await apiCall("GET", "/console/wallet/coupon/list");

  if (data.code !== 200) {
    console.error(`API Error: ${data.msg || JSON.stringify(data)}`);
    process.exit(1);
  }

  const vo = data.data || {};
  const count = vo.count || {};
  const list = vo.coupons || [];

  console.log("=== 我的代金券 ===");
  console.log(`未兑换: ${count.unredeemedCount || 0} | 已兑换: ${count.redeemedCount || 0} | 已作废: ${count.voidedCount || 0}`);
  console.log("-".repeat(80));

  if (list.length === 0) {
    console.log("暂无代金券");
    return;
  }

  list.forEach((item) => {
    const statusMap = { "0": "未兑换", "1": "已兑换", "2": "已作废" };
    const status = statusMap[item.status] || item.status;
    console.log(`编码: ${item.couponCode} | 面额: ¥${formatMoney(item.amount)} | 状态: ${status} | 截止: ${item.expireDeadline || "N/A"}`);
  });
}

async function corporateInfo() {
  const data = await apiCall("GET", "/console/wallet/recharge/corporate/info");

  if (data.code !== 200) {
    console.error(`API Error: ${data.msg || JSON.stringify(data)}`);
    process.exit(1);
  }

  const vo = data.data || {};
  console.log("=== 对公转账收款信息 ===");
  console.log(`户名:   ${vo.accountName || "N/A"}`);
  console.log(`开户行: ${vo.bankName || "N/A"}`);
  console.log(`账号:   ${vo.accountNo || "N/A"}`);
  console.log(`联行号: ${vo.bankCode || "N/A"}`);
}

// --- Main ---

async function main() {
  switch (action) {
    case "balance":
      await balance();
      break;
    case "trend":
      await trend();
      break;
    case "transactions":
      await transactions();
      break;
    case "coupons":
      await coupons();
      break;
    case "corporate-info":
      await corporateInfo();
      break;
    default:
      console.error(`Unknown action: ${action}`);
      console.error("Available actions: balance, trend, transactions, coupons, corporate-info");
      process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
