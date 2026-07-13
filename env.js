/**
 * 环境变量配置
 * 需要在 .env 或环境变量中配置：
 * - TUS_BASE_URL: 后端服务域名，例如 http://localhost:7081
 * - TUS_ACCESS_TOKEN: OpenAPI 访问令牌
 */
export const BASE_URL = process.env.TUS_BASE_URL || 'http://localhost:7081';
export const ACCESS_TOKEN = process.env.TUS_ACCESS_TOKEN || '';

export function getHeaders() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ACCESS_TOKEN}`,
    };
}
