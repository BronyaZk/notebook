import { httpClient } from './httpClient';

class AuthService {
  constructor() {
    this.currentUser = null;
    this.userId = null;
  }

  // 用户注册
  async register(username, password) {
    try {
      const response = await httpClient.post('/users/register', {
        username,
        password
      });
      
      if (response.data.code === 200) {
        // 注册成功后自动登录
        return await this.login(username, password);
      }
      
      throw new Error(response.data.message || '注册失败');
    } catch (error) {
      console.error('注册失败:', error);
      throw error;
    }
  }

  // 用户登录
  async login(username, password) {
    try {
      console.log('发送登录请求到:', '/users/login');
      console.log('请求数据:', { username, password });
      
      const response = await httpClient.post('/users/login', {
        username,
        password
      });
      
      console.log('登录响应:', response);
      
      if (response.data.code === 200) {
        const userData = response.data.data;
        console.log('用户数据:', userData);
        
        this.currentUser = {
          id: userData.userId,
          username: userData.username
        };
        this.userId = userData.userId;
        
        // 保存到本地存储
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        localStorage.setItem('userId', this.userId);
        
        console.log('用户信息已保存到localStorage');
        return this.currentUser;
      }
      
      throw new Error(response.data.message || '登录失败');
    } catch (error) {
      console.error('认证服务登录失败:', error);
      throw error;
    }
  }

  // 用户登出
  logout() {
    this.currentUser = null;
    this.userId = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userId');
  }

  // 获取当前用户
  getCurrentUser() {
    if (!this.currentUser) {
      const savedUser = localStorage.getItem('currentUser');
      if (savedUser) {
        this.currentUser = JSON.parse(savedUser);
        this.userId = this.currentUser.id;
      }
    }
    return this.currentUser;
  }

  // 获取用户ID
  getUserId() {
    if (!this.userId) {
      this.userId = localStorage.getItem('userId');
    }
    return this.userId;
  }

  // 检查是否已登录
  isLoggedIn() {
    return !!this.getCurrentUser();
  }

  // 获取认证头
  getAuthHeaders() {
    const userId = this.getUserId();
    return userId ? { 'X-User-Id': userId } : {};
  }
}

export const authService = new AuthService(); 