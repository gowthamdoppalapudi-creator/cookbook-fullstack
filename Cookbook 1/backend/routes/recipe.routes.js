const express = require('express');
const { body } = require('express-validator');
const {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getMyRecipes,
} = require('../controllers/recipe.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

const recipeValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('cuisine').notEmpty().withMessage('Cuisine is required'),
  body('cookingTime').isNumeric().withMessage('Cooking time must be a number'),
  body('ingredients').isArray({ min: 1 }).withMessage('At least one ingredient required'),
  body('steps').isArray({ min: 1 }).withMessage('At least one step required'),
];

router.get('/', getAllRecipes);
router.get('/my-recipes', protect, getMyRecipes);
router.get('/:id', getRecipeById);
router.post('/', protect, recipeValidation, createRecipe);
router.put('/:id', protect, updateRecipe);
router.delete('/:id', protect, deleteRecipe);

module.exports = router;
