// ***********************************************
// Custom Commands — automationexercise.com
// ***********************************************

Cypress.Commands.add("navigateTo", (path = "/") => {
  cy.visit(path);
  cy.get("body").should("be.visible");
});

Cypress.Commands.add("registerUser", (name, email, password) => {
  cy.visit("/login");
  cy.get('[data-qa="signup-name"]').type(name);
  cy.get('[data-qa="signup-email"]').type(email);
  cy.get('[data-qa="signup-button"]').click();

  // Fill account details
  cy.get("#id_gender1").check();
  cy.get('[data-qa="password"]').type(password);
  cy.get('[data-qa="days"]').select("10");
  cy.get('[data-qa="months"]').select("January");
  cy.get('[data-qa="years"]').select("1995");
  cy.get('[data-qa="first_name"]').type(name);
  cy.get('[data-qa="last_name"]').type("Touati");
  cy.get('[data-qa="address"]').type("123 Test Street");
  cy.get('[data-qa="country"]').select("Canada");
  cy.get('[data-qa="state"]').type("Ontario");
  cy.get('[data-qa="city"]').type("Toronto");
  cy.get('[data-qa="zipcode"]').type("M1A1A1");
  cy.get('[data-qa="mobile_number"]').type("0123456789");
  cy.get('[data-qa="create-account"]').click();
});

Cypress.Commands.add("loginUser", (email, password) => {
  cy.visit("/login");
  cy.get('[data-qa="login-email"]').type(email);
  cy.get('[data-qa="login-password"]').type(password);
  cy.get('[data-qa="login-button"]').click();
});

Cypress.Commands.add("logoutUser", () => {
  cy.contains("Logout").click();
  cy.url().should("include", "/login");
});

Cypress.Commands.add("addProductToCart", (productIndex = 0) => {
  cy.visit("/products");
  cy.get(".product-image-wrapper").eq(productIndex).trigger("mouseover");
  cy.get(".product-image-wrapper").eq(productIndex).find(".add-to-cart").first().click();
  cy.get(".modal-footer button").click(); // Continue shopping
});
