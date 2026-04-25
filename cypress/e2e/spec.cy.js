import { SelectablePage } from "../pageObjects/selectablePage";

describe("MD1", () => {
  context("Checking selectable grid scenarios", () => {
    beforeEach(() => {
      SelectablePage.visit();
    });

    it("Check grid navigation", () => {
      SelectablePage.getGrid.click();

      SelectablePage.getGridPanel.contains("Two").click();
      SelectablePage.getGridPanel.contains("Four").click();
      SelectablePage.getGridPanel.contains("Six").click();
      SelectablePage.getGridPanel.contains("Eight").click();

      SelectablePage.getGridPanel.contains("One").should("not.have.class", "active")
      SelectablePage.getGridPanel.contains("Two").should("have.class", "active")
      SelectablePage.getGridPanel.contains("Three").should("not.have.class", "active")
      SelectablePage.getGridPanel.contains("Four").should("have.class", "active")
      SelectablePage.getGridPanel.contains("Five").should("not.have.class", "active")
      SelectablePage.getGridPanel.contains("Six").should("have.class", "active")
      SelectablePage.getGridPanel.contains("Seven").should("not.have.class", "active")
      SelectablePage.getGridPanel.contains("Eight").should("have.class", "active")
      SelectablePage.getGridPanel.contains("Nine").should("not.have.class", "active")
    });
  });
});
