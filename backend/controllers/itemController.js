const ItemReport = require('../models/ItemReport');
const FoundItem = require('../models/FoundItem');
const aiEngine = require('../utils/aiEngine');

// Passenger reports a lost item
exports.reportLostItem = async (req, res) => {
  try {
    const { itemName, description, photoUrl, dateLost, timeLost, placeLost, uniqueIdentifiers } = req.body;
    
    // AI Categorization
    const fullText = `${itemName} ${description} ${uniqueIdentifiers || ''}`;
    const category = aiEngine.categorizeText(fullText);

    const itemReport = await ItemReport.create({
      passenger: req.user._id,
      itemName, description, photoUrl, dateLost, timeLost, placeLost, uniqueIdentifiers, category
    });

    console.log(`[AI Categorized] Item: ${itemName} -> Category: ${category}`);
    res.status(201).json(itemReport);
  } catch (error) {
    console.error("Report Item Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Staff logs a found item
exports.logFoundItem = async (req, res) => {
  try {
    const { itemName, description, photoUrl, dateFound, timeFound, locationFound } = req.body;
    
    // AI Categorization
    const fullText = `${itemName} ${description}`;
    const category = aiEngine.categorizeText(fullText);

    const foundItem = await FoundItem.create({
      staff: req.user.id,
      itemName, description, photoUrl, dateFound, timeFound, locationFound, category
    });

    res.status(201).json(foundItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Passenger fetches their active reports
exports.getMyReports = async (req, res) => {
  try {
    const reports = await ItemReport.find({ passenger: req.user._id });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Staff fetches all found items
exports.getFoundItems = async (req, res) => {
  try {
    const foundItems = await FoundItem.find({});
    res.json(foundItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Advanced ML Match algorithm (fetch matches for a specific report)
exports.findMatches = async (req, res) => {
  try {
    const reportId = req.params.id;
    const report = await ItemReport.findById(reportId);
    if (!report) return res.status(404).json({ message: 'Report not found' });

    // 1. Fetch only "Found" items (loosening category restriction)
    // We fetch items in the same category OR anything identified as 'Other'
    const candidates = await FoundItem.find({ 
      status: 'Found'
    });

    // 2. Rank candidates using ML similarity engine
    const matches = candidates.map(item => {
      const nameScore = aiEngine.calculateSimilarity(report.itemName, item.itemName);
      const descScore = aiEngine.calculateSimilarity(report.description, item.description);
      
      // Weighting: Description is slightly more important for verification
      let similarityScore = (nameScore * 0.4) + (descScore * 0.6);
      
      // Categorical Boost: If categories match exactly, boost the score
      if (item.category === report.category) {
        similarityScore = Math.min(1.0, similarityScore + 0.15); // 15% bonus for category match
      } else {
        similarityScore = similarityScore * 0.8; // 20% penalty for category mismatch
      }
      
      return {
        ...item._doc,
        similarityScore: Math.round(similarityScore * 100)
      };
    });

    // 3. Filter by threshold (15% similarity) and sort by confidence
    const sortedMatches = matches
      .filter(m => m.similarityScore >= 15)
      .sort((a, b) => b.similarityScore - a.similarityScore)
      .slice(0, 10); // Return top 10 matches
    
    res.json(sortedMatches);
  } catch (error) {
    console.error("Match Algorithm Error:", error);
    res.status(500).json({ message: error.message });
  }
};
