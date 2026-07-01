function translate(mode, text) {
  if (mode === "english") return translateToMorse(text);
  if (mode === "morse") return translateToEnglish(text);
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
  //   split by space
  const words = text.toUpperCase().split(" ");
  for (let i = 0; i < words.length; i++) {
    const letters = words[i].split("");
    for (let j = 0; j < letters.length; j++) {
      if (E2MDict[letters[j]]) {
        letters[j] = E2MDict[letters[j]];
      }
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
  const words = text.split(" ");
  for (let i = 0; i < words.length; i++) {
    if (M2EDict[words[i]]) {
      words[i] = M2EDict[words[i]];
    }
  }
  return words.join("");
}

export default translate;
