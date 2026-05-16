const express = require('express');
const {
  getFavorites,
  addFavorite,
  removeFavorite,
} = require('../controllers/favorite.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', protect, getFavorites);
router.post('/:recipeId', protect, addFavorite);
router.delete('/:recipeId', protect, removeFavorite);

module.exports = router;
