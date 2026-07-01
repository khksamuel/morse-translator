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

  test("returns unknown for invalid english input", () => {
    expect(translate("english", "Hello 123")).toBe("unknown");
  });

  test("returns unknown for invalid morse input", () => {
    expect(translate("morse", "... --- ... -.-.--------------------")).toBe("unknown");
  });

  test("translates english to morse for multiple words", () => {
    expect(translate("english", "Hello World")).toBe(
      ".... . .-.. .-.. ---   .-- --- .-. .-.. -.."
    );
  });

  test("translates morse to english for multiple words", () => {
    expect(translate("morse", ".... . .-.. .-.. ---   .-- --- .-. .-.. -..")).toBe(
      "HELLO WORLD"
    );
  });

  test("returns unknown for unsupported mode", () => {
    expect(translate("unknown", "abc")).toBe("unknown");
  });

  test("preserves word separation when translating english to morse", () => {
    expect(translate("english", "A B")).toBe(".-   -...");
  });

  test("returns unknown for mixed input when translating", () => {
    expect(translate("english", "Hello ...")).toBe("unknown");
    expect(translate("morse", "Hello .... . .-.. .-.. --- ...")).toBe("unknown");
  });

  test("returns unknown for unsupported mode", () => {
    expect(translate("unknown", "abc")).toBe("unknown");
  });

  test("preserves word separation when translating english to morse", () => {
    expect(translate("english", "A B")).toBe(".-   -...");
  });
});
