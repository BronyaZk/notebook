<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="header-content">
        <h1 class="logo">我的笔记</h1>
        <div class="user-info">
          <span class="username">{{ username }}</span>
          <button @click="handleLogout" class="logout-btn">退出登录</button>
        </div>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <!-- 添加笔记区域 -->
      <div class="add-note-section">
        <div class="add-note-card">
          <h3>添加新笔记</h3>
          <form @submit.prevent="handleAddNote" class="add-note-form">
            <div class="form-group">
              <input
                v-model="newNote.title"
                type="text"
                class="form-control"
                placeholder="笔记标题"
                required
                maxlength="100"
              />
            </div>
            <div class="form-group">
              <textarea
                v-model="newNote.content"
                class="form-control textarea"
                placeholder="笔记内容..."
                required
                rows="4"
                maxlength="5000"
              ></textarea>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary" :disabled="addingNote">
                {{ addingNote ? '添加中...' : '添加笔记' }}
              </button>
              <button type="button" @click="clearForm" class="btn btn-secondary">
                清空
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- 笔记列表区域 -->
      <div class="notes-section">
        <div class="section-header">
          <h3>我的笔记 ({{ notes.length }})</h3>
          <div class="header-actions">
            <div class="search-box">
              <input
                v-model="searchQuery"
                type="text"
                class="search-input"
                placeholder="搜索笔记..."
              />
            </div>
            <button 
              @click="refreshNotes" 
              class="btn btn-secondary refresh-btn"
              title="刷新笔记列表"
            >
              刷新
            </button>
          </div>
        </div>

        <!-- 笔记列表 -->
        <div class="notes-grid" v-if="filteredNotes.length > 0">
          <div
            v-for="note in filteredNotes"
            :key="note.id"
            class="note-card"
          >
            <div class="note-header">
              <h4 class="note-title">{{ note.title }}</h4>
              <div class="note-actions">
                <button
                  @click="handleEditNote(note)"
                  class="btn-icon edit-btn"
                  title="编辑"
                >
                  ✏️
                </button>
                <button
                  @click="handleDeleteNote(note.id)"
                  class="btn-icon delete-btn"
                  title="删除"
                >
                  🗑️
                </button>
                <button
                  @click="handleSummarize(note)"
                  class="btn-icon edit-btn"
                  title="提炼"
                >
                  🧠
                </button>
              </div>
            </div>
            <div class="note-content">{{ note.content }}</div>
            <div class="note-footer">
              <span class="note-date">{{ formatDate(note.updateTime || note.createTime) }}</span>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-else-if="!loading" class="empty-state">
          <div class="empty-icon">📝</div>
          <p class="empty-text">
            {{ searchQuery ? '没有找到匹配的笔记' : '还没有笔记，开始创建你的第一篇笔记吧！' }}
          </p>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading" class="loading-state">
          <div class="loading-spinner"></div>
          <p>加载中...</p>
        </div>
      </div>
    </main>

    <!-- 编辑笔记模态框 -->
    <div v-if="showEditModal" class="modal-overlay" @click="closeEditModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>编辑笔记</h3>
          <button @click="closeEditModal" class="close-btn">×</button>
        </div>
        <form @submit.prevent="handleUpdateNote" class="edit-form">
          <div class="form-group">
            <input
              v-model="editingNote.title"
              type="text"
              class="form-control"
              placeholder="笔记标题"
              required
              maxlength="100"
            />
          </div>
          <div class="form-group">
            <textarea
              v-model="editingNote.content"
              class="form-control textarea"
              placeholder="笔记内容..."
              required
              rows="4"
              maxlength="5000"
            ></textarea>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary" :disabled="updatingNote">
              {{ updatingNote ? '更新中...' : '更新笔记' }}
            </button>
            <button type="button" @click="closeEditModal" class="btn btn-secondary">
              取消
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 消息提示 -->
    <div v-if="message" :class="['message', messageType]">
      {{ message }}
    </div>
  </div>
</template>

<script>
import { noteService, authService } from '@/services';

export default {
  name: 'Home',
  data() {
    return {
      username: '',
      notes: [],
      loading: false,
      addingNote: false,
      updatingNote: false,
      newNote: {
        title: '',
        content: ''
      },
      editingNote: null,
      showEditModal: false,
      searchQuery: '',
      message: '',
      messageType: 'success',
      summarizing: false,
      summaryText: ''
    };
  },
  computed: {
    filteredNotes() {
      if (!this.searchQuery) {
        return this.notes;
      }
      const query = this.searchQuery.toLowerCase();
      return this.notes.filter(note => 
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
      );
    }
  },
  async mounted() {
    await this.loadNotes();
    this.username = this.getCurrentUsername();
  },
  methods: {
    // 获取当前用户名
    getCurrentUsername() {
      const currentUser = authService.getCurrentUser();
      return currentUser ? currentUser.username : '用户';
    },
    
    // 加载笔记列表
    async loadNotes() {
      this.loading = true;
      try {
        const notes = await noteService.getUserNotes();
        this.notes = notes || [];
      } catch (error) {
        console.error('加载笔记失败:', error);
        this.showMessage('获取笔记失败: ' + error.message, 'error');
      } finally {
        this.loading = false;
      }
    },

    // 添加笔记
    async handleAddNote() {
      if (!this.newNote.title.trim() || !this.newNote.content.trim()) {
        this.showMessage('请填写完整的笔记信息', 'error');
        return;
      }

      this.addingNote = true;
      try {
        await noteService.createNote(
          this.newNote.title.trim(),
          this.newNote.content.trim()
        );

        this.showMessage('笔记添加成功！', 'success');
        this.clearForm();
        await this.loadNotes(); // 重新加载笔记列表
      } catch (error) {
        console.error('添加笔记失败:', error);
        this.showMessage('添加笔记失败: ' + error.message, 'error');
      } finally {
        this.addingNote = false;
      }
    },

    // 删除笔记
    async handleDeleteNote(noteId) {
      if (!confirm('确定要删除这篇笔记吗？')) {
        return;
      }

      try {
        await noteService.deleteNote(noteId);
        this.showMessage('笔记删除成功！', 'success');
        await this.loadNotes(); // 重新加载笔记列表
      } catch (error) {
        console.error('删除笔记失败:', error);
        this.showMessage('删除笔记失败: ' + error.message, 'error');
      }
    },

    // 编辑笔记
    handleEditNote(note) {
      this.editingNote = { ...note };
      this.showEditModal = true;
    },

    // 更新笔记
    async handleUpdateNote() {
      if (!this.editingNote.title.trim() || !this.editingNote.content.trim()) {
        this.showMessage('请填写完整的笔记信息', 'error');
        return;
      }

      this.updatingNote = true;
      try {
        await noteService.updateNote(
          this.editingNote.id,
          this.editingNote.title.trim(),
          this.editingNote.content.trim()
        );

        this.showMessage('笔记更新成功！', 'success');
        this.closeEditModal();
        await this.loadNotes(); // 重新加载笔记列表
      } catch (error) {
        console.error('更新笔记失败:', error);
        this.showMessage('更新笔记失败: ' + error.message, 'error');
      } finally {
        this.updatingNote = false;
      }
    },

    // 提炼笔记
    async handleSummarize(note) {
      if (this.summarizing) return;
      this.summarizing = true;
      this.summaryText = '';
      try {
        const text = await noteService.summarizeNote(note.id);
        this.summaryText = text || '未获取到提炼结果';
        this.showMessage('提炼完成', 'success');
        alert(`《${note.title}》的提炼结果:\n\n${this.summaryText}`);
      } catch (error) {
        this.showMessage('提炼失败: ' + (error.message || ''), 'error');
      } finally {
        this.summarizing = false;
      }
    },

    // 关闭编辑模态框
    closeEditModal() {
      this.showEditModal = false;
      this.editingNote = null;
    },

    // 清空表单
    clearForm() {
      this.newNote.title = '';
      this.newNote.content = '';
    },

    // 刷新笔记列表
    async refreshNotes() {
      await this.loadNotes();
      this.showMessage('笔记列表已刷新', 'success');
    },

    // 退出登录
    handleLogout() {
      authService.logout();
      this.$router.push('/');
    },

    // 显示消息
    showMessage(text, type = 'success') {
      this.message = text;
      this.messageType = type;
      setTimeout(() => {
        this.message = '';
      }, 3000);
    },

    // 格式化日期
    formatDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  }
};
</script>

<style scoped>
/* 基础样式 */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.home-container {
  min-height: 100vh;
  background: #f5f7fa;
  font-family: "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", Arial, sans-serif;
}

/* 顶部导航栏 */
.header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
}

.logo {
  font-size: 24px;
  color: #409eff;
  font-weight: 600;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.username {
  color: #606266;
  font-size: 14px;
}

.logout-btn {
  background: #f56c6c;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.logout-btn:hover {
  background: #f78989;
}

/* 主要内容区域 */
.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 20px;
}

/* 添加笔记区域 */
.add-note-section {
  margin-bottom: 32px;
}

.add-note-card {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.add-note-card h3 {
  margin-bottom: 20px;
  color: #303133;
  font-size: 18px;
}

.add-note-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-control {
  padding: 12px 16px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-control:focus {
  outline: none;
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.textarea {
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
}

.form-actions {
  display: flex;
  gap: 12px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background: #409eff;
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: #66b1ff;
}

.btn-primary:disabled {
  background: #a0cfff;
  cursor: not-allowed;
}

.btn-secondary {
  background: #909399;
  color: #fff;
}

.btn-secondary:hover {
  background: #a6a9ad;
}

/* 笔记列表区域 */
.notes-section {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.section-header h3 {
  color: #303133;
  font-size: 18px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.search-box {
  flex: 1;
  max-width: 300px;
}

.search-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: #409eff;
}

/* 笔记网格 */
.notes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.note-card {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  padding: 20px;
  transition: all 0.3s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.note-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.note-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.note-title {
  color: #303133;
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  flex: 1;
  margin-right: 12px;
}

.note-actions {
  display: flex;
  gap: 8px;
}

.btn-icon {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.btn-icon:hover {
  background: #f5f7fa;
}

.edit-btn:hover {
  background: #e6f7ff;
}

.delete-btn:hover {
  background: #fef0f0;
}

.note-content {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.note-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.note-date {
  color: #909399;
  font-size: 12px;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #909399;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 16px;
}

/* 加载状态 */
.loading-state {
  text-align: center;
  padding: 60px 20px;
  color: #909399;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #409eff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 模态框 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: #fff;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #ebeef5;
}

.modal-header h3 {
  margin: 0;
  color: #303133;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #909399;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
}

.close-btn:hover {
  background: #f5f7fa;
  color: #606266;
}

.edit-form {
  padding: 24px;
}

/* 消息提示 */
.message {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 12px 20px;
  border-radius: 4px;
  color: #fff;
  font-size: 14px;
  z-index: 1001;
  animation: slideIn 0.3s ease;
}

.message.success {
  background: #67c23a;
}

.message.error {
  background: #f56c6c;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header-content {
    padding: 0 16px;
  }
  
  .main-content {
    padding: 16px;
  }
  
  .notes-grid {
    grid-template-columns: 1fr;
  }
  
  .section-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .header-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .search-box {
    max-width: none;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .modal-content {
    width: 95%;
    margin: 20px;
  }
}
</style>
