function translate(mode, text) {
  if (text === "") return "";
  const englishRegex = /^[A-Za-z\s]+$/;
  const morseRegex = /^[.\-\s]+$/;

  if (mode === "english") {
    if (!englishRegex.test(text)) return "unknown";
    return translateToMorse(text);
  }
  if (mode === "morse") {
    if (!morseRegex.test(text)) return "unknown";
    return translateToEnglish(text);
  }
  return "unknown";
}

function translateToMorse(text) {
  if (!text) return "";
  const E2MDict = {
    A: ".-",
    B: "-...",
    C: "-.-.",
    D: "-..",
    E: ".",
    F: "..-.",
    G: "--.",
    H: "....",
    I: "..",
    J: ".---",
    K: "-.-",
    L: ".-..",
    M: "--",
    N: "-.",
    O: "---",
    P: ".--.",
    Q: "--.-",
    R: ".-.",
    S: "...",
    T: "-",
    U: "..-",
    W: ".--",
    X: "-..-",
    Y: "-.--",
    Z: "--..",
  };
  // split by space
  const words = text.toUpperCase().split(" ");
  for (let i = 0; i < words.length; i++) {
    const letters = words[i].split("");
    for (let j = 0; j < letters.length; j++) {
      if (E2MDict[letters[j]]) letters[j] = E2MDict[letters[j]];
    }
    words[i] = letters.join(" ");
  }
  return words.join("   ");
}

function translateToEnglish(text) {
  const M2EDict = {
    ".-": "A",
    "-...": "B",
    "-.-.": "C",
    "-..": "D",
    ".": "E",
    "..-.": "F",
    "--.": "G",
    "....": "H",
    "..": "I",
    ".---": "J",
    "-.-": "K",
    ".-..": "L",
    "--": "M",
    "-.": "N",
    "---": "O",
    ".--.": "P",
    "--.-": "Q",
    ".-.": "R",
    "...": "S",
    "-": "T",
    "..-": "U",
    ".--": "W",
    "-..-": "X",
    "-.--": "Y",
    "--..": "Z",
  };
  if (!text) return "";
  // split words by 3 or more spaces
  const wordParts = text.trim().split(/\s{3,}/);
  const resultWords = [];
  for (let i = 0; i < wordParts.length; i++) {
    const part = wordParts[i].trim();
    if (!part) continue;
    const tokens = part.split(/\s+/);
    const letters = [];
    for (let j = 0; j < tokens.length; j++) {
      const tok = tokens[j];
      if (M2EDict[tok]) {
        letters.push(M2EDict[tok]);
      } else {
        return "unknown";
      }
    }
    resultWords.push(letters.join(""));
  }
  return resultWords.join(" ");
}

export default translate;
