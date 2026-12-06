
import { taskSelectors } from '../selectors/taskSelectors';

class TaskAssertions {

  // Create Task Assertions
  verifyTaskModalVisible() {
    cy.get(taskSelectors.modal).should('be.visible');
  }

  verifyTaskModalClosed() {
    cy.get(taskSelectors.modal).should('not.exist');
  }

  verifyCreateButtonDisabled() {
    cy.get(taskSelectors.submitButton).should('be.disabled');
  }

  verifyCreateButtonEnabled() {
    cy.get(taskSelectors.submitButton).should('be.enabled');
  }

  verifyTaskCreated(title) {
    cy.contains(taskSelectors.taskTitles, title)
      .should('be.visible');
  }

  verifyTaskCount(expectedCount) {
    cy.get(taskSelectors.taskCards)
      .should('have.length', expectedCount);
  }

  verifyDefaultPriority() {
    cy.get(taskSelectors.prioritySelect)
      .should('contain.text', 'Medium');
  }

  // Edit Task Assertions
  verifyEditModalVisible() {
    cy.get(taskSelectors.modal)
      .should('be.visible');

    cy.get(taskSelectors.modalTitle)
      .should('have.text', 'Edit Task');
  }

  verifyTaskUpdated(newTitle) {
    cy.contains(taskSelectors.taskTitles, newTitle)
      .should('be.visible');
  }

  verifyOldTaskTitleRemoved(oldTitle) {
    cy.contains(taskSelectors.taskTitles, oldTitle)
      .should('not.exist');
  }

  verifyTaskDescription(description) {
    cy.get(taskSelectors.descriptionInput)
      .should('have.value', description);
  }

  // Delete Task Assertions
  verifyTaskDeleted(taskTitle) {
    cy.contains(taskSelectors.taskTitles, taskTitle)
      .should('not.exist');
  }

}

export default TaskAssertions;
