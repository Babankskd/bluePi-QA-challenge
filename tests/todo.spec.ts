import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.describe('To-Do List Automation', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('TC-01: User can add a new task successfully', async ({ page }) => {
    const taskName = 'Test BluePi QA';
    
    // 1. เพิ่ม Task
    await todoPage.addTask(taskName);

    // 2. ตรวจสอบว่า Task ไปโผล่ที่ Tab To-Do Tasks
    await todoPage.todoTasksTab.click();
    await expect(page.locator(`text=${taskName}`)).toBeVisible();
  });

  test('TC-02: User can delete a task', async ({ page }) => {
    const taskName = 'Task to Delete';
    
    // Pre-condition: ต้องมี Task ก่อน
    await todoPage.addTask(taskName);

    // Action: ลบ Task
    await todoPage.deleteTask(taskName);

    // Verify: Task ต้องหายไป
    await expect(page.locator(`text=${taskName}`)).toBeHidden();
  });
});