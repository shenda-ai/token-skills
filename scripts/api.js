import { BASE_URL, getHeaders } from '../env.js';

/**
 * 封装通用请求方法
 */
async function request(path, method = 'GET', body = null) {
    const url = `${BASE_URL}${path}`;
    const options = {
        method,
        headers: getHeaders(),
    };
    if (body) {
        options.body = JSON.stringify(body);
    }
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
}

// ==================== 钱包接口 ====================

/**
 * 查询钱包概览
 * GET /openapi/wallet
 */
export async function getWalletOverview() {
    return request('/openapi/wallet');
}

// ==================== 数据看板接口 ====================

/**
 * 数据看板 - 统计卡片
 * GET /openapi/dashboard/stats
 * @param {Object} params - 查询参数
 */
export async function getDashboardStats(params = {}) {
    const query = new URLSearchParams(params).toString();
    return request(`/openapi/dashboard/stats${query ? '?' + query : ''}`);
}

/**
 * 数据看板 - 调用明细列表
 * GET /openapi/dashboard/orders
 * @param {Object} params - 查询参数
 */
export async function getDashboardOrders(params = {}) {
    const query = new URLSearchParams(params).toString();
    return request(`/openapi/dashboard/orders${query ? '?' + query : ''}`);
}

/**
 * 数据看板 - 用户下拉
 * GET /openapi/dashboard/users
 * @param {number} deptId - 部门ID（可选）
 */
export async function getDashboardUsers(deptId) {
    let path = '/openapi/dashboard/users';
    if (deptId !== undefined && deptId !== null) {
        path += `?deptId=${deptId}`;
    }
    return request(path);
}

/**
 * 数据看板 - 模型统计
 * GET /openapi/dashboard/model-stats
 * @param {Object} params - 查询参数
 */
export async function getDashboardModelStats(params = {}) {
    const query = new URLSearchParams(params).toString();
    return request(`/openapi/dashboard/model-stats${query ? '?' + query : ''}`);
}

/**
 * 数据看板 - 趋势数据
 * GET /openapi/dashboard/trend
 * @param {Object} params - 查询参数
 */
export async function getDashboardTrend(params = {}) {
    const query = new URLSearchParams(params).toString();
    return request(`/openapi/dashboard/trend${query ? '?' + query : ''}`);
}
