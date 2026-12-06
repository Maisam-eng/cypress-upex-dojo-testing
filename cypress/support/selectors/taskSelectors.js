
export const taskSelectors = {
  // Dashboard
  dashboard: '[data-testid="dashboard-page"]',
  newTaskButton: '[data-testid="new-task-button"]',

  // Task Modal
  modal: '[data-testid="task-modal"]',
  modalTitle: '[data-testid="task-modal-title"]',
  titleInput: '[data-testid="task-title-input"]',
  descriptionInput: '[data-testid="task-description-input"]',
  prioritySelect: '[data-testid="task-priority-select"]',
  cancelButton: '[data-testid="task-cancel-button"]',
  submitButton: '[data-testid="task-submit-button"]',

  // Task Board
  taskBoard: '[data-testid="task-board"]',
  taskCards: '[data-testid^="task-card-"]',
  taskTitles: '[data-testid^="task-title-"]',
  taskPriorities: '[data-testid^="task-priority-"]',
  taskMenuButtons: '[data-testid^="task-menu-"]',
  editTaskButton: '[data-testid^="task-edit-"]',
  deleteTaskButton: '[data-testid^="task-delete-"]',
  // Drag and Drop
backlogColumn: '[data-testid="column-backlog"]',
inProgressColumn: '[data-testid="column-in_progress"]',
dragHandles: '[data-testid^="task-drag-handle-"]',
};
