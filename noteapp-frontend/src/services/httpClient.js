import axios from 'axios';

// 创建axios实例
const httpClient = axios.create({
  baseURL: '/api', // 使用相对路径，通过Vue代理转发到后端
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器 - 自动添加用户ID头
httpClient.interceptors.request.use(
  (config) => {
    // 从localStorage获取用户ID
    const userId = localStorage.getItem('userId');
    if (userId) {
      config.headers['X-User-Id'] = userId;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 统一处理响应和错误
httpClient.interceptors.response.use(
  (response) => {
    // 直接返回响应数据
    return response;
  },
  (error) => {
    // 统一错误处理
    if (error.response) {
      // 服务器返回错误状态码
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // 未授权，清除认证信息并跳转到登录页
          localStorage.removeItem('currentUser');
          localStorage.removeItem('userId');
          if (window.location.pathname !== '/') {
            window.location.href = '/';
          }
          break;
        case 403:
          // 禁止访问
          console.error('访问被拒绝:', data);
          break;
        case 404:
          // 资源不存在
          console.error('请求的资源不存在:', data);
          break;
        case 500:
          // 服务器内部错误
          console.error('服务器内部错误:', data);
          break;
        default:
          console.error(`HTTP错误 ${status}:`, data);
      }
      
      return Promise.reject({
        status,
        message: data?.message || data?.msg || `HTTP错误 ${status}`,
        data
      });
    } else if (error.request) {
      // 请求已发出但没有收到响应
      console.error('网络错误，请检查网络连接');
      return Promise.reject({
        status: 0,
        message: '网络错误，请检查网络连接',
        data: null
      });
    } else {
      // 请求配置错误
      console.error('请求配置错误:', error.message);
      return Promise.reject({
        status: 0,
        message: error.message,
        data: null
      });
    }
  }
);

// 导出axios实例
export { httpClient };
export default httpClient; 