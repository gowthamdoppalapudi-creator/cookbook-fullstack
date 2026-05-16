const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Recipe title is required'],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },
    description: {
      type: String,
      default: '',
      maxlength: 500,
    },
    ingredients: [
      {
        name: { type: String, required: true },
        quantity: { type: String, required: true },
      },
    ],
    steps: [
      {
        stepNumber: { type: Number, required: true },
        instruction: { type: String, required: true },
      },
    ],
    cookingTime: {
      type: Number, // in minutes
      required: [true, 'Cooking time is required'],
      min: 1,
    },
    servings: {
      type: Number,
      required: true,
      min: 1,
      default: 2,
    },
    cuisine: {
      type: String,
      required: [true, 'Cuisine type is required'],
      enum: [
        'Indian',
        'Italian',
        'Mexican',
        'Chinese',
        'Thai',
        'Mediterranean',
        'American',
        'Japanese',
        'Other',
      ],
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    image: {
      type: String,
      default: '',
    },
    tags: [{ type: String, lowercase: true, trim: true }],
    nutrition: {
      calories: { type: Number, default: 0 },
      protein: { type: String, default: '0g' },
      carbs: { type: String, default: '0g' },
      fat: { type: String, default: '0g' },
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Text index for search
recipeSchema.index({ title: 'text', tags: 'text', cuisine: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);
