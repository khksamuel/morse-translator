function detectLanguage(text) {
  const englishRegex = /^[A-Za-z\s]+$/;
  const morseRegex = /^[.\-\s]+$/;

  if (englishRegex.test(text)) return "english";
  if (morseRegex.test(text)) return "morse";
  
  return "unknown";
}

export default detectLanguage;
