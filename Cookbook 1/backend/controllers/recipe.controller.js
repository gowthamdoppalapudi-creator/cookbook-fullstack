const { validationResult } = require('express-validator');
const Recipe = require('../models/Recipe');

const getAllRecipes = async (req, res) => {
  try {
    const { search, cuisine, difficulty, maxTime, page = 1, limit = 9 } = req.query;
    const query = { isPublic: true };

    if (search) {
      const s = search.trim();
      query.$or = [
        { title: { $regex: s, $options: 'i' } },
        { tags: { $regex: s, $options: 'i' } },
        { cuisine: { $regex: s, $options: 'i' } },
        { 'ingredients.name': { $regex: s, $options: 'i' } },
        { description: { $regex: s, $options: 'i' } },
      ];
    }

    if (cuisine) query.cuisine = cuisine;
    if (difficulty) query.difficulty = difficulty;
    if (maxTime) query.cookingTime = { $lte: Number(maxTime) };

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Recipe.countDocuments(query);
    const recipes = await Recipe.find(query)
      .populate('createdBy', 'name avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      recipes,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('createdBy', 'name avatar');
    if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found.' });
    res.json({ success: true, recipe });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createRecipe = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  try {
    const recipe = await Recipe.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, message: 'Recipe created!', recipe });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found.' });
    if (recipe.createdBy.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    const updated = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, message: 'Recipe updated!', recipe: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found.' });
    if (recipe.createdBy.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    await recipe.deleteOne();
    res.json({ success: true, message: 'Recipe deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMyRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, recipes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllRecipes, getRecipeById, createRecipe, updateRecipe, deleteRecipe, getMyRecipes };
