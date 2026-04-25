import { BasePage } from "./basePage";

export class SelectablePage extends BasePage {
  static visit() {
    cy.visit("/selectable");
  }

  static get getGrid() {
    return cy.get("#demo-tab-grid");
  }

  static get getGridPanel() {
    return cy.get(".list-group-item");
  }
}
