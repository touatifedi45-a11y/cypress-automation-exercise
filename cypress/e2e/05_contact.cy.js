/// <reference types="cypress" />

describe("Contact Us", () => {
  it("should display contact us form", () => {
    cy.visit("/contact_us");
    cy.get(".contact-form").should("be.visible");
    cy.get('[data-qa="name"]').should("be.visible");
    cy.get('[data-qa="email"]').should("be.visible");
    cy.get('[data-qa="subject"]').should("be.visible");
    cy.get('[data-qa="message"]').should("be.visible");
  });

  it("should submit contact form successfully", () => {
    cy.visit("/contact_us");
    cy.get('[data-qa="name"]').type("Fedi Touati");
    cy.get('[data-qa="email"]').type("fedi@test.com");
    cy.get('[data-qa="subject"]').type("Test Subject");
    cy.get('[data-qa="message"]').type("This is a test message for automation.");
    cy.get('[data-qa="submit-button"]').click();
    cy.on("window:confirm", () => true);
    cy.get(".status").should("contain", "Success");
  });
});
