<template>
  <div class="note-card">
    <div class="note-header">
      <h4 class="note-title">{{ note.title }}</h4>
      <div class="note-actions">
        <button
          @click="$emit('edit', note)"
          class="btn-icon edit-btn"
          title="编辑"
        >
          ✏️
        </button>
        <button
          @click="$emit('delete', note.id)"
          class="btn-icon delete-btn"
          title="删除"
        >
          🗑️
        </button>
      </div>
    </div>
    <div class="note-content">{{ note.content }}</div>
    <div class="note-footer">
      <span class="note-date">{{ formatDate(note.createdAt) }}</span>
      <span v-if="note.updatedAt && note.updatedAt !== note.createdAt" class="note-updated">
        已编辑
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NoteCard',
  props: {
    note: {
      type: Object,
      required: true
    }
  },
  methods: {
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
  word-break: break-word;
}

.note-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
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
  word-break: break-word;
}

.note-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.note-date {
  color: #909399;
}

.note-updated {
  color: #e6a23c;
  font-style: italic;
}
</style>
