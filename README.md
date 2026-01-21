# Playwright Automation - To-Do List Challenge

This repository contains the automated testing scripts for the **To-Do List Website** (https://abhigyank.github.io/To-Do-List/).
This project is part of the **bluePi QA Challenge (Question 2)**.

## 📋 Prerequisites
Before running the tests, please ensure you have the following installed on your machine:
* **Node.js**: Version 18 or higher (Required for Playwright)
* **NPM**: Comes with Node.js
* **Git**: For cloning the repository

## 🛠️ Installation
Follow these steps to set up the project on your local machine:

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Babankskd/bluePi-QA-challenge.git
    cd bluePi
    ```

2.  **Install Dependencies** (Install Playwright and other libraries)
    ```bash
    npm install
    ```

3.  **Install Playwright Browsers**
    This command downloads the necessary binaries for Chromium, Firefox, and WebKit.
    ```bash
    npx playwright install
    ```

## 🚀 How to Run Tests

### Run all tests (Headless mode)
To run all test cases in the background (default):
```bash
npx playwright test