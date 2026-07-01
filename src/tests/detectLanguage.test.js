import detectLanguage from "../utils/detectLanguage";

describe("detectLanguage", () => {
  test("returns english for letters and spaces", () => {
    expect(detectLanguage("Hello World")).toBe("english");
  });

  test("returns morse for morse code input", () => {
    expect(detectLanguage("... --- ...")).toBe("morse");
  });

  test("returns unknown for mixed input", () => {
    expect(detectLanguage("Hello ...")).toBe("unknown");
  });

  test("returns unknown for digits or punctuation", () => {
    expect(detectLanguage("abc123")).toBe("unknown");
    expect(detectLanguage("hello!")).toBe("unknown");
  });

  test("returns unknown for empty string", () => {
    expect(detectLanguage("")).toBe("unknown");
  });
});
