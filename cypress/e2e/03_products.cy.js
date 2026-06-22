/// <reference types="cypress" />

describe("Products", () => {
  let testData;

  before(() => {
    cy.fixture("testdata").then((data) => {
      testData = data;
    });
  });

  it("should display all products page", () => {
    cy.visit("/products");
    cy.get(".title").should("contain", "All Products");
    cy.get(".product-image-wrapper").should("have.length.greaterThan", 0);
  });

  it("should search for a product", () => {
    cy.visit("/products");
    cy.get("#search_product").type(testData.searchKeyword);
    cy.get("#submit_search").click();
    cy.get(".title").should("contain", "Searched Products");
    cy.get(".product-image-wrapper").should("have.length.greaterThan", 0);
  });

  it("should view product details", () => {
    cy.visit("/products");
    cy.get(".product-image-wrapper").first().find("a[href*='/product_details']").click();
    cy.url().should("include", "/product_details");
    cy.get(".product-information h2").should("be.visible");
    cy.get(".product-information p").should("be.visible");
  });

  it("should add product to cart", () => {
    cy.addProductToCart(0);
    cy.visit("/view_cart");
    cy.get("#cart_info_table tbody tr").should("have.length.greaterThan", 0);
  });
});
