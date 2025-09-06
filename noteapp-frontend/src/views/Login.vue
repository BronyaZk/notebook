<template>
  <div class="login-container">
    <div class="login-card">
      <h1 class="login-title">{{ isLogin ? '用户登录' : '用户注册' }}</h1>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <input 
            v-model="username"
            type="text" 
            class="form-control" 
            placeholder="用户名" 
            required
            @input="clearError"
          />
        </div>
        <div class="form-group">
          <input 
            v-model="password"
            type="password" 
            class="form-control" 
            placeholder="密码" 
            required
            @input="clearError"
          />
        </div>
        
        <!-- 错误信息显示 -->
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
        
        <!-- 成功信息显示 -->
        <div v-if="successMessage" class="success-message">
          {{ successMessage }}
        </div>
        
        <button 
          type="submit" 
          class="login-btn" 
          :disabled="loading"
          @click="handleSubmit"
        >
          {{ loading ? (isLogin ? '登录中...' : '注册中...') : (isLogin ? '登 录' : '注 册') }}
        </button>
      </form>
      
      <!-- 切换登录/注册 -->
      <div class="switch-mode">
        <span @click="switchMode" class="switch-link">
          {{ isLogin ? '没有账号？点击注册' : '已有账号？点击登录' }}
        </span>
      </div>
      
      <!-- 演示账号信息 -->
      <div class="divider"></div>
      <div class="demo-info">
        <p style="text-align: center; color: #909399; font-size: 12px; margin-bottom: 10px;">
          测试账号
        </p>
        <div style="text-align: center; color: #909399; font-size: 12px;">
          <div>用户名：admin 密码：123456</div>
          <div>用户名：test 密码：123456</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { authService } from '@/services';

export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: '',
      loading: false,
      errorMessage: '',
      successMessage: '',
      isLogin: true
    }
  },
  methods: {
    // 处理表单提交
    handleSubmit() {
      console.log('表单提交被触发');
      console.log('当前模式:', this.isLogin ? '登录' : '注册');
      
      if (this.isLogin) {
        this.handleLogin();
      } else {
        this.handleRegister();
      }
    },
    
    // 切换登录/注册模式
    switchMode() {
      this.isLogin = !this.isLogin;
      this.clearError();
      this.username = '';
      this.password = '';
    },
    
    async handleLogin() {
      console.log('开始登录流程...');
      console.log('用户名:', this.username);
      console.log('密码:', this.password);
      
      if (!this.username || !this.password) {
        this.errorMessage = '请输入用户名和密码';
        return;
      }
      
      this.loading = true;
      this.errorMessage = '';
      
      try {
        console.log('调用authService.login...');
        const result = await authService.login(this.username, this.password);
        
        // 登录成功
        console.log('登录成功:', result);
        
        // 显示登录成功消息
        this.successMessage = '登录成功！正在跳转...';
        this.errorMessage = '';
        
        // 延迟跳转，让用户看到成功消息
        setTimeout(() => {
          this.$router.push('/home');
        }, 1000);
        
      } catch (error) {
        console.error('登录错误详情:', error);
        console.error('错误类型:', typeof error);
        console.error('错误消息:', error.message);
        console.error('错误响应:', error.response);
        
        if (error.response) {
          // 服务器响应了错误状态码
          this.errorMessage = `登录失败: ${error.response.data?.message || error.response.statusText || '服务器错误'}`;
        } else if (error.request) {
          // 请求已发出但没有收到响应
          this.errorMessage = '无法连接到服务器，请检查后端服务是否启动';
        } else {
          // 其他错误
          this.errorMessage = error.message || '登录失败，请检查用户名和密码';
        }
      } finally {
        this.loading = false;
      }
    },
    
    async handleRegister() {
      if (!this.username || !this.password) {
        this.errorMessage = '请输入用户名和密码';
        return;
      }
      
      if (this.password.length < 6) {
        this.errorMessage = '密码长度至少6位';
        return;
      }
      
      this.loading = true;
      this.errorMessage = '';
      
      try {
        const result = await authService.register(this.username, this.password);
        
        // 注册成功
        console.log('注册成功:', result);
        
        // 显示注册成功消息
        this.successMessage = '注册成功！正在自动登录...';
        this.errorMessage = '';
        
        // 延迟跳转，让用户看到成功消息
        setTimeout(() => {
          this.$router.push('/home');
        }, 1500);
        
      } catch (error) {
        console.error('注册错误:', error);
        this.errorMessage = error.message || '注册失败，请稍后重试';
      } finally {
        this.loading = false;
      }
    },
    
    // 清除错误信息
    clearError() {
      this.errorMessage = '';
      this.successMessage = '';
    }
  }
}
</script>

<style scoped>
/* 基础样式 */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", Arial, sans-serif;
  color: #333;
  /* 背景图设置 */
  background: url('http://58.250.74.98:17730/static/img/background.68ff496.png') no-repeat center center fixed;
  background-size: cover;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 登录卡片容器 */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
  padding: 20px;
  min-height: 100vh;
  background: url('http://58.250.74.98:17730/static/img/background.68ff496.png') no-repeat center center fixed;
  background-size: cover;
}

/* 登录卡片 */
.login-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
  padding: 40px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

/* 标题 */
.login-title {
  font-size: 24px;
  color: #333;
  text-align: center;
  margin-bottom: 30px;
  font-weight: 500;
  position: relative;
  padding-bottom: 15px;
}

.login-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: #409eff;
  border-radius: 3px;
}

/* 表单元素样式 */
.form-group {
  margin-bottom: 24px;
  position: relative;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  color: #606266;
  font-weight: 500;
}

.form-control {
  width: 100%;
  height: 40px;
  padding: 0 15px;
  font-size: 14px;
  color: #606266;
  background-color: #fff;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  transition: border-color 0.2s;
}

.form-control:focus {
  outline: none;
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

/* 切换模式链接 */
.switch-mode {
  text-align: center;
  margin-top: 20px;
}

.switch-link {
  color: #409eff;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;
}

.switch-link:hover {
  color: #66b1ff;
}

/* 错误信息 */
.error-message {
  color: #f56c6c;
  font-size: 14px;
  text-align: center;
  margin-bottom: 20px;
  padding: 8px 12px;
  background: #fef0f0;
  border: 1px solid #fbc4c4;
  border-radius: 4px;
}

/* 成功信息 */
.success-message {
  color: #67c23a;
  font-size: 14px;
  text-align: center;
  margin-bottom: 20px;
  padding: 8px 12px;
  background: #f0f9ff;
  border: 1px solid #b3d8ff;
  border-radius: 4px;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 42px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.login-btn:hover:not(:disabled) {
  background: #66b1ff;
  box-shadow: 0 2px 12px rgba(64, 158, 255, 0.3);
}

.login-btn:active:not(:disabled) {
  background: #3a8ee6;
}

.login-btn:disabled {
  background: #a0cfff;
  cursor: not-allowed;
  box-shadow: none;
}

/* 页脚 */
.footer {
  text-align: center;
  padding: 20px;
  color: #999;
  font-size: 12px;
  background: rgba(255, 255, 255, 0.7);
  margin-top: auto;
}

.divider {
  height: 1px;
  background: #ebeef5;
  margin: 15px 0;
}

.demo-info {
  margin-top: 15px;
}

/* 响应式调整 */
@media (max-width: 480px) {
  .login-card {
    padding: 30px 20px;
    max-width: 95%;
  }
  
  .login-title {
    font-size: 20px;
    margin-bottom: 25px;
  }
}
</style> 