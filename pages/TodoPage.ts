import { type Page, type Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly addItemTab: Locator;
  readonly todoTasksTab: Locator;
  readonly completedTab: Locator;
  readonly newTaskInput: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // ระบุ Locator ของ Element ต่างๆ บนหน้าเว็บ
    this.addItemTab = page.locator('a[href="#add-item"]');
    this.todoTasksTab = page.locator('a[href="#todo"]');
    this.completedTab = page.locator('a[href="#completed"]');
    this.newTaskInput = page.locator('#new-task');
    this.addButton = page.locator('#add-item > button'); // ปุ่ม +
  }

  // Action: เข้าสู่เว็บไซต์
  async goto() {
    await this.page.goto('https://abhigyank.github.io/To-Do-List/');
  }

  // Action: เพิ่ม Task ใหม่
  async addTask(text: string) {
    await this.addItemTab.click();
    await this.newTaskInput.fill(text);
    await this.addButton.click();
  }

  // Action: ลบ Task (ตัวอย่าง logic การหาปุ่มลบของ task นั้นๆ)
  async deleteTask(taskName: string) {
    await this.todoTasksTab.click();
    // หา element ที่มี text ตรงกับ taskName แล้วกดปุ่ม delete ข้างๆ
    await this.page.locator(`li`, { hasText: taskName }).locator('.delete').click();
  }
}