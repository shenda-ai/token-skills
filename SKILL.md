# Token User System OpenAPI Skill

本 Skill 提供对 token-user-system 项目 OpenAPI 模块的接口调用封装，用于测试和集成。

## 环境配置

在使用前，请确保设置以下环境变量：

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `TUS_BASE_URL` | 后端服务域名 | `http://localhost:7081` |
| `TUS_ACCESS_TOKEN` | OpenAPI 访问令牌 | 从系统获取的 token |

## 接口列表

### 钱包接口

#### `getWalletOverview()`
查询钱包概览信息。
- **路径**: `GET /openapi/wallet`
- **返回**: `R<WalletOverviewVo>`

### 数据看板接口

#### `getDashboardStats(params)`
获取数据看板统计卡片数据。
- **路径**: `GET /openapi/dashboard/stats`
- **参数**: 
  - `startTime` (string): 开始时间
  - `endTime` (string): 结束时间
  - 其他筛选条件
- **返回**: `R<DashboardStatsVo>`

#### `getDashboardOrders(params)`
获取调用明细列表（支持分页）。
- **路径**: `GET /openapi/dashboard/orders`
- **参数**:
  - `pageNum` (number): 页码
  - `pageSize` (number): 每页数量
  - 其他筛选条件
- **返回**: `TableDataInfo<OrderDetailVo>`

#### `getDashboardUsers(deptId?)`
获取用户下拉选项。
- **路径**: `GET /openapi/dashboard/users`
- **参数**:
  - `deptId` (number, 可选): 部门ID
- **返回**: `R<List<DashboardUserOptionVo>>`

#### `getDashboardModelStats(params)`
获取模型统计数据。
- **路径**: `GET /openapi/dashboard/model-stats`
- **参数**:
  - `startTime` (string): 开始时间
  - `endTime` (string): 结束时间
  - 其他筛选条件
- **返回**: `R<List<DashboardModelStatVo>>`

#### `getDashboardTrend(params)`
获取趋势数据。
- **路径**: `GET /openapi/dashboard/trend`
- **参数**:
  - `startTime` (string): 开始时间
  - `endTime` (string): 结束时间
  - `timeType` (string): 时间维度 (day/week/month)
- **返回**: `R<List<DashboardTrendVo>>`

## 使用示例

```javascript
import {
    getWalletOverview,
    getDashboardStats,
    getDashboardOrders,
    getDashboardUsers,
    getDashboardModelStats,
    getDashboardTrend
} from './scripts/api.js';

// 查询钱包概览
const wallet = await getWalletOverview();
console.log('钱包概览:', wallet);

// 查询统计数据
const stats = await getDashboardStats({
    startTime: '2024-01-01',
    endTime: '2024-01-31'
});
console.log('统计数据:', stats);

// 查询订单列表
const orders = await getDashboardOrders({
    pageNum: 1,
    pageSize: 10
});
console.log('订单列表:', orders);

// 查询用户下拉
const users = await getDashboardUsers();
console.log('用户列表:', users);

// 查询模型统计
const modelStats = await getDashboardModelStats({
    startTime: '2024-01-01',
    endTime: '2024-01-31'
});
console.log('模型统计:', modelStats);

// 查询趋势数据
const trend = await getDashboardTrend({
    startTime: '2024-01-01',
    endTime: '2024-01-31',
    timeType: 'day'
});
console.log('趋势数据:', trend);
```

## 目录结构

```
skills-user-system/
├── SKILL.md          # 本文件，接口文档说明
├── env.js            # 环境变量配置
└── scripts/
    └── api.js        # API 调用封装
```
