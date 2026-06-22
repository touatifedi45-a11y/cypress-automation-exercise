/// <reference types="cypress" />

describe("Login & Registration", () => {
  let testData;

  before(() => {
    cy.fixture("testdata").then((data) => {
      testData = data;
    });
  });

  it("should display login page correctly", () => {
    cy.visit("/login");
    cy.get(".login-form").should("be.visible");
    cy.get(".signup-form").should("be.visible");
  });

  it("should show error for invalid login credentials", () => {
    cy.visit("/login");
    cy.get('[data-qa="login-email"]').type("wrong@email.com");
    cy.get('[data-qa="login-password"]').type("wrongpassword");
    cy.get('[data-qa="login-button"]').click();
    cy.get(".login-form p").should("contain", "Your email or password is incorrect");
  });

  it("should register a new user successfully", () => {
    const uniqueEmail = `fedi.test.${Date.now()}@gmail.com`;
    cy.registerUser(testData.user.name, uniqueEmail, testData.user.password);
    cy.get('[data-qa="account-created"]').should("be.visible");
    cy.contains("Account Created!").should("be.visible");
    cy.get('[data-qa="continue-button"]').click();
    cy.contains(`Logged in as ${testData.user.name}`).should("be.visible");
  });

  it("should logout successfully", () => {
    const uniqueEmail = `fedi.test.${Date.now()}@gmail.com`;
    cy.registerUser(testData.user.name, uniqueEmail, testData.user.password);
    cy.get('[data-qa="continue-button"]').click();
    cy.logoutUser();
    cy.url().should("include", "/login");
  });
});
