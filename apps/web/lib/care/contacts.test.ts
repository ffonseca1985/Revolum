import { describe, expect, it } from "vitest";
import { CARE_CONTACTS, helpLayout } from "./contacts";

const numbersOf = (section?: "violencia") => {
  const layout = helpLayout(section);
  return [...layout.firstContacts, ...layout.otherContacts].map((contact) => contact.number);
};

describe("help contacts (RF-23)", () => {
  it("lists SAMU 192, CVV 188, 190, Ligue 180 and Disque 100", () => {
    expect(Object.values(CARE_CONTACTS).map((contact) => contact.number).sort()).toEqual(["100", "180", "188", "190", "192"]);
    expect(numbersOf()).toEqual(["192", "188", "190", "180", "100"]);
  });

  it("puts 190, 180 and 100 above 188 in the violence section (CA6, P2)", () => {
    const layout = helpLayout("violencia");
    expect(layout.firstContacts.map((contact) => contact.number)).toEqual(["190", "180", "100", "188"]);
    expect(layout.violencePlaces.join(" ")).toMatch(/Delegacia da Mulher.*CREAS.*Defensoria Pública/);
    expect(numbersOf("violencia")).toHaveLength(5);
  });

  it("has no violence orientation outside the violence section", () => {
    expect(helpLayout().violencePlaces).toEqual([]);
  });
});
