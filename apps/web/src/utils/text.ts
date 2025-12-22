/**
 * Normalizes Arabic text by removing the definite article "ال" from words
 * This makes "مستشفيات" and "المستشفيات" equivalent for search purposes
 */
export const normalizeArabicText = (text: string): string => {
  // Split by spaces to handle multiple words
  const words = text.trim().split(/\s+/);

  // Remove "ال" from the beginning of each word
  const normalizedWords = words.map((word) => {
    // Check if word starts with "ال" (Arabic definite article)
    if (word.startsWith("ال") && word.length > 2) {
      return word.substring(2); // Remove "ال" (2 characters)
    }
    return word;
  });

  return normalizedWords.join(" ");
};
