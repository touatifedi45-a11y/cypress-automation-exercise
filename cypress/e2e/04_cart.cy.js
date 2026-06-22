/// <reference types="cypress" />

describe("Shopping Cart", () => {
  it("should display empty cart message", () => {
    cy.visit("/view_cart");
    cy.get("#empty_cart").should("be.visible");
  });

  it("should add a product and verify it in cart", () => {
    cy.addProductToCart(0);
    cy.visit("/view_cart");
    cy.get("#cart_info_table tbody tr").should("have.length", 1);
    cy.get(".cart_price").should("be.visible");
    cy.get(".cart_quantity").should("be.visible");
  });

  it("should add multiple products to cart", () => {
    cy.addProductToCart(0);
    cy.addProductToCart(1);
    cy.visit("/view_cart");
    cy.get("#cart_info_table tbody tr").should("have.length", 2);
  });

  it("should remove a product from cart", () => {
    cy.addProductToCart(0);
    cy.visit("/view_cart");
    cy.get(".cart_quantity_delete").first().click();
    cy.get("#empty_cart").should("be.visible");
  });
});
