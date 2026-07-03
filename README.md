# 🚀 Playwright API Automation Framework

A scalable and maintainable API Automation Testing Framework built using **Playwright**, **TypeScript**, and **Node.js** following industry best practices.

This framework supports REST API testing, reusable API clients, modular architecture, GitHub Actions CI/CD, and HTML reporting.

---

# 📌 Features

- ✅ Playwright API Testing
- ✅ TypeScript Support
- ✅ Modular Framework Design
- ✅ Reusable API Client
- ✅ Request & Response Validation
- ✅ Test Fixtures
- ✅ GraphQL Support
- ✅ HTML Reports
- ✅ GitHub Actions CI/CD
- ✅ Easy to Maintain
- ✅ Scalable Folder Structure

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| Playwright | API Automation |
| TypeScript | Programming Language |
| Node.js | Runtime Environment |
| npm | Dependency Management |
| Git | Version Control |
| GitHub | Source Code Management |
| GitHub Actions | CI/CD Pipeline |

---

# 📂 Project Structure

```text
Playwright-API-Framework
│
├── .github
│   └── workflows
│       └── playwright.yml
│
├── src
│   └── api
│       ├── core
│       ├── fixtures
│       ├── graphql
│       ├── models
│       └── services
│
├── tests
│   └── api_tests
│       ├── countries.spec.ts
│       └── user.spec.ts
│
├── playwright-report
├── test-result
├── test-results
│
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
├── .gitignore
└── README.md
```

---

# ⚙️ Prerequisites

Before running the project, install:

- Node.js (v18 or above)
- Git
- Visual Studio Code
- Playwright

Verify installation:

```bash
node -v
npm -v
git --version
```

---

# 📥 Clone Repository

```bash
git clone https://github.com/RahulPerkiwar/Playwright-API-Framework.git
```

Navigate to the project:

```bash
cd Playwright-API-Framework
```

---

# 📦 Install Dependencies

```bash
npm install
```

---

# 🎭 Install Playwright Browsers

```bash
npx playwright install
```

---

# ▶️ Execute All API Tests

```bash
npx playwright test
```

---

# ▶️ Execute a Specific Test File

```bash
npx playwright test tests/api_tests/countries.spec.ts
```

Example:

```bash
npx playwright test tests/api_tests/user.spec.ts
```

---

# 📊 Generate HTML Report

```bash
npx playwright show-report
```

---

# 📈 Folder Description

| Folder | Description |
|---------|-------------|
| core | Base API Client |
| fixtures | Test Fixtures |
| graphql | GraphQL Queries |
| models | Request/Response Models |
| services | API Services |
| api_tests | Test Scripts |
| playwright-report | HTML Test Reports |

---

# 🔄 GitHub Actions

The framework supports Continuous Integration using GitHub Actions.

Workflow location:

```text
.github/workflows/playwright.yml
```

Whenever code is pushed to GitHub, the workflow automatically executes the Playwright tests.

---

# 📋 Sample Commands

Install dependencies

```bash
npm install
```

Run tests

```bash
npx playwright test
```

Run one test

```bash
npx playwright test tests/api_tests/user.spec.ts
```

Open HTML Report

```bash
npx playwright show-report
```

---

# 💡 Framework Highlights

- Reusable API Client
- Clean Project Structure
- Page Object Inspired Service Layer
- Modular Architecture
- Easy Test Maintenance
- GitHub CI/CD Ready
- TypeScript Best Practices

---

# 📚 Future Enhancements

- Docker Integration
- Jenkins Pipeline
- Azure DevOps Pipeline
- Allure Reporting
- Environment Configuration
- Database Validation
- API Schema Validation
- Parallel Execution
- Retry Mechanism

---

# 👨‍💻 Author

**Rahul Perkiwar**

Senior Software Test Engineer

### Skills

- Playwright
- Selenium
- Java
- TypeScript
- REST Assured
- API Automation
- TestNG
- Cucumber
- SQL
- Git
- GitHub
- Azure DevOps
- Jenkins

GitHub:

https://github.com/RahulPerkiwar

---

# ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

Happy Testing! 🚀