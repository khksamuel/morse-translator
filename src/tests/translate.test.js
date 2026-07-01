import translate from "../utils/translate";

describe("translate", () => {
  test("returns empty string when text is empty", () => {
    expect(translate("english", "")).toBe("");
    expect(translate("morse", "")).toBe("");
  });

  test("translates english to morse for SOS", () => {
    expect(translate("english", "sos")).toBe("... --- ...");
  });

  test("translates morse to english for SOS", () => {
    expect(translate("morse", "... --- ...")).toBe("SOS");
  });

  test("returns unknown for unsupported mode", () => {
    expect(translate("unknown", "abc")).toBe("unknown");
  });

  test("preserves word separation when translating english to morse", () => {
    expect(translate("english", "A B")).toBe(".-   -...");
  });
});
