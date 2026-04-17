/**
 * AI / ML Utility Engine for Lost & Found System
 * Implements text similarity and automated categorization
 */

// 1. Categorization Engine (Weighted Keyword Analysis)
const CATEGORIES = {
  'Electronics': ['phone', 'mobile', 'laptop', 'tablet', 'charger', 'headphones', 'earbuds', 'watch', 'camera', 'kindle', 'device'],
  'Documents': ['passport', 'id', 'card', 'license', 'document', 'paper', 'certificate', 'visa', 'wallet', 'purse'],
  'Luggage': ['bag', 'suitcase', 'backpack', 'briefcase', 'trunk', 'trolley', 'luggage'],
  'Clothing': ['jacket', 'coat', 'shirt', 'hat', 'cap', 'shoes', 'sweater', 'glasses', 'sunglasses'],
  'Jewelry': ['ring', 'watch', 'necklace', 'bracelet', 'earring', 'gold', 'silver', 'jewelry'],
  'Other': []
};

exports.categorizeText = (text) => {
  const content = text.toLowerCase();
  
  let bestCategory = 'Other';
  let maxWeight = 0;

  for (const [category, keywords] of Object.entries(CATEGORIES)) {
    let weight = 0;
    keywords.forEach(keyword => {
      if (content.includes(keyword)) {
        weight += 1;
      }
    });

    if (weight > maxWeight) {
      maxWeight = weight;
      bestCategory = category;
    }
  }

  return bestCategory;
};

// 2. String Similarity Engine (Dice's Coefficient)
// Compares two strings and returns a score between 0 and 1
exports.calculateSimilarity = (str1, str2) => {
  if (!str1 || !str2) return 0;
  
  // Keep spaces and alphanumerics (better for multi-word comparison)
  const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().replace(/\s+/g, ' ');

  const s1 = normalize(str1);
  const s2 = normalize(str2);

  if (s1 === s2) return 1.0;
  if (s1.length < 2 || s2.length < 2) return 0;

  const getBigrams = (str) => {
    const bigrams = new Set();
    for (let i = 0; i < str.length - 1; i++) {
      bigrams.add(str.substring(i, i + 2));
    }
    return bigrams;
  };

  const bigrams1 = getBigrams(s1);
  const bigrams2 = getBigrams(s2);

  let intersection = 0;
  for (const bigram of bigrams1) {
    if (bigrams2.has(bigram)) {
      intersection++;
    }
  }

  return (2.0 * intersection) / (bigrams1.size + bigrams2.size);
};
