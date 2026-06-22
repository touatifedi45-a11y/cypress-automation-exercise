/// <reference types="cypress" />

describe("Homepage", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should load the homepage successfully", () => {
    cy.title().should("include", "Automation Exercise");
    cy.get(".logo").should("be.visible");
  });

  it("should display the navigation menu", () => {
    cy.get("#header").should("be.visible");
    cy.contains("Home").should("be.visible");
    cy.contains("Products").should("be.visible");
    cy.contains("Cart").should("be.visible");
    cy.contains("Signup / Login").should("be.visible");
  });

  it("should display featured products on homepage", () => {
    cy.get(".features_items").should("be.visible");
    cy.get(".product-image-wrapper").should("have.length.greaterThan", 0);
  });

  it("should navigate to products page from homepage", () => {
    cy.contains("Products").click();
    cy.url().should("include", "/products");
    cy.get(".title").should("contain", "All Products");
  });
});
