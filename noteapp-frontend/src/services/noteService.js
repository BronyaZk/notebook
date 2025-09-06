import { httpClient } from './httpClient';
import { authService } from './authService';

class NoteService {
  constructor() {
    this.baseUrl = '/notes';
  }

  // 获取认证头
  getAuthHeaders() {
    return authService.getAuthHeaders();
  }

  // 创建笔记
  async createNote(title, content) {
    try {
      const response = await httpClient.post(this.baseUrl, {
        title,
        content
      }, {
        headers: this.getAuthHeaders()
      });
      
      if (response.data.code === 200) {
        return response.data.data;
      }
      
      throw new Error(response.data.message || '创建笔记失败');
    } catch (error) {
      console.error('创建笔记失败:', error);
      throw error;
    }
  }

  // 更新笔记
  async updateNote(id, title, content) {
    try {
      const response = await httpClient.put(this.baseUrl, {
        id,
        title,
        content
      }, {
        headers: this.getAuthHeaders()
      });
      
      if (response.data.code === 200) {
        return response.data.data;
      }
      
      throw new Error(response.data.message || '更新笔记失败');
    } catch (error) {
      console.error('更新笔记失败:', error);
      throw error;
    }
  }

  // 删除笔记
  async deleteNote(id) {
    try {
      const response = await httpClient.delete(`${this.baseUrl}/${id}`, {
        headers: this.getAuthHeaders()
      });
      
      if (response.data.code === 200) {
        return true;
      }
      
      throw new Error(response.data.message || '删除笔记失败');
    } catch (error) {
      console.error('删除笔记失败:', error);
      throw error;
    }
  }

  // 获取用户所有笔记
  async getUserNotes() {
    try {
      const response = await httpClient.get(this.baseUrl, {
        headers: this.getAuthHeaders()
      });
      
      if (response.data.code === 200) {
        return response.data.data;
      }
      
      throw new Error(response.data.message || '获取笔记失败');
    } catch (error) {
      console.error('获取笔记失败:', error);
      throw error;
    }
  }

  // 根据ID获取笔记
  async getNoteById(id) {
    try {
      const response = await httpClient.get(`${this.baseUrl}/${id}`, {
        headers: this.getAuthHeaders()
      });
      
      if (response.data.code === 200) {
        return response.data.data;
      }
      
      throw new Error(response.data.message || '获取笔记失败');
    } catch (error) {
      console.error('获取笔记失败:', error);
      throw error;
    }
  }

  // 提炼笔记（DeepSeek）
  async summarizeNote(id) {
    try {
      const response = await httpClient.post(`${this.baseUrl}/${id}/summarize`, null, {
        headers: this.getAuthHeaders()
      });
      if (response.data.code === 200) {
        return response.data.data;
      }
      throw new Error(response.data.message || '提炼失败');
    } catch (error) {
      console.error('提炼失败:', error);
      throw error;
    }
  }
}

export const noteService = new NoteService();

