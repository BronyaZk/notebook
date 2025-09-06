// 模拟数据服务 - 用于演示和开发测试
class MockDataService {
  constructor() {
    // 从localStorage获取数据，如果没有则使用默认数据
    this.notes = JSON.parse(localStorage.getItem('mock_notes')) || this.getDefaultNotes();
    this.saveToStorage();
  }

  // 获取默认笔记数据
  getDefaultNotes() {
    return [
      {
        id: 1,
        title: '欢迎使用笔记应用',
        content: '这是一个功能完整的笔记管理应用，支持添加、编辑、删除和搜索笔记。开始创建你的第一篇笔记吧！',
        createdAt: new Date('2024-01-01T10:00:00').toISOString(),
        updatedAt: new Date('2024-01-01T10:00:00').toISOString()
      },
      {
        id: 2,
        title: '使用说明',
        content: '1. 在顶部表单中输入标题和内容来添加新笔记\n2. 点击笔记卡片上的编辑按钮来修改笔记\n3. 点击删除按钮来删除不需要的笔记\n4. 使用搜索框快速查找笔记',
        createdAt: new Date('2024-01-01T11:00:00').toISOString(),
        updatedAt: new Date('2024-01-01T11:00:00').toISOString()
      },
      {
        id: 3,
        title: '功能特性',
        content: '✅ 响应式设计，支持移动端\n✅ 实时搜索功能\n✅ 优雅的加载状态\n✅ 现代化的UI界面\n✅ 本地数据持久化',
        createdAt: new Date('2024-01-01T12:00:00').toISOString(),
        updatedAt: new Date('2024-01-01T12:00:00').toISOString()
      }
    ];
  }

  // 保存数据到localStorage
  saveToStorage() {
    localStorage.setItem('mock_notes', JSON.stringify(this.notes));
  }

  // 生成新的ID
  generateId() {
    return Math.max(...this.notes.map(note => note.id), 0) + 1;
  }

  // 模拟API延迟
  async delay(ms = 300) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // 获取所有笔记
  async getNotes() {
    await this.delay();
    return {
      success: true,
      code: 200,
      data: [...this.notes],
      msg: '获取成功'
    };
  }

  // 添加笔记
  async addNote(noteData) {
    await this.delay();
    
    const newNote = {
      id: this.generateId(),
      title: noteData.title,
      content: noteData.content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.notes.unshift(newNote); // 添加到开头
    this.saveToStorage();

    return {
      success: true,
      code: 200,
      data: newNote,
      msg: '添加成功'
    };
  }

  // 更新笔记
  async updateNote(noteId, noteData) {
    await this.delay();
    
    const noteIndex = this.notes.findIndex(note => note.id === noteId);
    if (noteIndex === -1) {
      return {
        success: false,
        code: 404,
        msg: '笔记不存在'
      };
    }

    this.notes[noteIndex] = {
      ...this.notes[noteIndex],
      title: noteData.title,
      content: noteData.content,
      updatedAt: new Date().toISOString()
    };

    this.saveToStorage();

    return {
      success: true,
      code: 200,
      data: this.notes[noteIndex],
      msg: '更新成功'
    };
  }

  // 删除笔记
  async deleteNote(noteId) {
    await this.delay();
    
    const noteIndex = this.notes.findIndex(note => note.id === noteId);
    if (noteIndex === -1) {
      return {
        success: false,
        code: 404,
        msg: '笔记不存在'
      };
    }

    this.notes.splice(noteIndex, 1);
    this.saveToStorage();

    return {
      success: true,
      code: 200,
      msg: '删除成功'
    };
  }

  // 重置数据
  resetData() {
    this.notes = this.getDefaultNotes();
    this.saveToStorage();
  }
}

export default new MockDataService();
