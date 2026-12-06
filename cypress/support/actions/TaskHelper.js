
import { taskSelectors } from '../selectors/taskSelectors';

class TaskHelper {

  // Create Task
  openCreateTaskModal() {
    cy.get(taskSelectors.newTaskButton)
      .should('be.visible')
      .click();

    cy.get(taskSelectors.modal).should('be.visible');
  }

  enterTaskTitle(title) {
    cy.get(taskSelectors.titleInput)
      .clear()
      .type(title);
  }

  enterTaskDescription(description) {
    cy.get(taskSelectors.descriptionInput)
      .clear()
      .type(description);
  }

  selectPriority(priority) {
    cy.get(taskSelectors.prioritySelect).click();

    cy.contains('[role="option"]', new RegExp(`^${priority}$`, 'i'))
      .click();
  }

  clickCreateTask() {
    cy.get(taskSelectors.submitButton)
      .should('be.enabled')
      .click();
  }

  createTask(title, description, priority) {
    this.openCreateTaskModal();
    this.enterTaskTitle(title);

    if (description) {
      this.enterTaskDescription(description);
    }

    if (priority) {
      this.selectPriority(priority);
    }

    this.clickCreateTask();
  }

  cancelTaskCreation() {
    cy.get(taskSelectors.cancelButton).click();
  }

  // Edit Task
  openEditTaskModal(taskTitle) {
    cy.contains(taskSelectors.taskTitles, taskTitle)
      .should('be.visible')
      .closest(taskSelectors.taskCards)
      .find(taskSelectors.taskMenuButtons)
      .click();

    cy.get(taskSelectors.editTaskButton)
      .should('be.visible')
      .click();

    cy.get(taskSelectors.modal).should('be.visible');
  }

  saveTaskChanges() {
    cy.get(taskSelectors.submitButton)
      .should('be.enabled')
      .click();
  }

  // Delete Task
  deleteTask(taskTitle) {
    cy.contains(taskSelectors.taskTitles, taskTitle)
      .should('be.visible')
      .closest(taskSelectors.taskCards)
      .find(taskSelectors.taskMenuButtons)
      .click();

    cy.get(taskSelectors.deleteTaskButton)
      .should('be.visible')
      .click();
  }

}

export default TaskHelper;
