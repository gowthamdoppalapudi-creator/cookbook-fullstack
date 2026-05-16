const Favorite = require('../models/Favorite');
const Recipe = require('../models/Recipe');

// @desc    Get all favorites for logged-in user
// @route   GET /api/favorites
// @access  Private
const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user._id }).populate({
      path: 'recipeId',
      populate: { path: 'createdBy', select: 'name' },
    });

    const recipes = favorites.map((fav) => fav.recipeId).filter(Boolean);
    res.json({ success: true, favorites: recipes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add a recipe to favorites
// @route   POST /api/favorites/:recipeId
// @access  Private
const addFavorite = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.recipeId);
    if (!recipe) {
      return res
        .status(404)
        .json({ success: false, message: 'Recipe not found.' });
    }

    const alreadySaved = await Favorite.findOne({
      userId: req.user._id,
      recipeId: req.params.recipeId,
    });

    if (alreadySaved) {
      return res
        .status(400)
        .json({ success: false, message: 'Already in your favorites.' });
    }

    await Favorite.create({
      userId: req.user._id,
      recipeId: req.params.recipeId,
    });

    res.status(201).json({ success: true, message: 'Recipe saved to favorites!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove a recipe from favorites
// @route   DELETE /api/favorites/:recipeId
// @access  Private
const removeFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.findOneAndDelete({
      userId: req.user._id,
      recipeId: req.params.recipeId,
    });

    if (!favorite) {
      return res
        .status(404)
        .json({ success: false, message: 'Not in your favorites.' });
    }

    res.json({ success: true, message: 'Removed from favorites.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getFavorites, addFavorite, removeFavorite };
