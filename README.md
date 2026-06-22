# 🧪 Cypress E2E Automation Suite — AutomationExercise.com

A complete end-to-end test automation project built with **Cypress** for [automationexercise.com](https://automationexercise.com).

## 📋 Test Scenarios

| # | File | Scenarios |
|---|------|-----------|
| 1 | `01_homepage.cy.js` | Homepage load, navigation, featured products |
| 2 | `02_auth.cy.js` | Register, Login, Logout, Invalid credentials |
| 3 | `03_products.cy.js` | Product listing, Search, Product details, Add to cart |
| 4 | `04_cart.cy.js` | Empty cart, Add product, Multiple products, Remove product |
| 5 | `05_contact.cy.js` | Contact form display, Form submission |

**Total: 18 automated test cases**

## 🛠️ Tech Stack

- **Cypress** v13
- **JavaScript**
- **Page Object Pattern** via custom commands
- **Fixtures** for test data management

## 📁 Project Structure

```
cypress-automation/
├── cypress/
│   ├── e2e/
│   │   ├── 01_homepage.cy.js
│   │   ├── 02_auth.cy.js
│   │   ├── 03_products.cy.js
│   │   ├── 04_cart.cy.js
│   │   └── 05_contact.cy.js
│   ├── fixtures/
│   │   └── testdata.json
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 16
- npm

### Installation

```bash
git clone https://github.com/touatifedi45-a11y/cypress-automation-exercise.git
cd cypress-automation-exercise
npm install
```

### Run Tests

```bash
# Run all tests headless
npm test

# Run with browser UI
npm run open

# Run headed
npm run test:headed
```

## ✅ Custom Commands

| Command | Description |
|---------|-------------|
| `cy.registerUser(name, email, password)` | Register a new user |
| `cy.loginUser(email, password)` | Login with credentials |
| `cy.logoutUser()` | Logout current user |
| `cy.addProductToCart(index)` | Add product to cart by index |
| `cy.navigateTo(path)` | Navigate to a path |

## 👤 Author

**Fedi Touati** — QA Automation Engineer  
[LinkedIn](https://linkedin.com/in/fedi-touati) | [GitHub](https://github.com/touatifedi45-a11y)
