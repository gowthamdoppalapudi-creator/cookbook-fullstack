const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Recipe = require('./models/Recipe');
const User = require('./models/User');

const SEED_RECIPES = [
  {
    "title": "Doro Wat",
    "description": "Ethiopia's national dish \u2014 a deeply spiced chicken stew slow-cooked with berbere spice blend and niter kibbeh, served with a whole boiled egg.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "other",
      "stewing",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "berbere spice mix",
        "quantity": "as needed"
      },
      {
        "name": "niter kibbeh",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Start by preparing niter kibbeh, a spiced clarified butter."
      },
      {
        "stepNumber": 2,
        "instruction": "Then saut\u00e9 onions, garlic, and ginger in the niter kibbeh."
      },
      {
        "stepNumber": 3,
        "instruction": "Add berbere spice mix and stir for a few minutes."
      },
      {
        "stepNumber": 4,
        "instruction": "Add chicken pieces, cover, and cook until the chicken is thoroughly cooked."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "28g",
      "carbs": "18g",
      "fat": "18g"
    },
    "isPublic": true
  },
  {
    "title": "Injera",
    "description": "Ethiopia's spongy, slightly sour flatbread made from fermented teff flour \u2014 both the plate and the utensil, with stews piled directly on top.",
    "cuisine": "Other",
    "difficulty": "Easy",
    "cookingTime": 10,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "quick",
      "other",
      "quick meals",
      "griddle",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Teff flour",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Combine teff flour and water to form a batter. Allow to ferment for three days."
      },
      {
        "stepNumber": 2,
        "instruction": "Then pour onto a hot skillet."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook until bubbles form, and edges lift."
      }
    ],
    "nutrition": {
      "calories": 140,
      "protein": "4g",
      "carbs": "28g",
      "fat": "2g"
    },
    "isPublic": true
  },
  {
    "title": "Sushi",
    "description": "Vinegared rice paired with the freshest raw fish or vegetables. Japan's most iconic culinary art form \u2014 precision and freshness in every bite.",
    "cuisine": "Japanese",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "japanese",
      "no-cook",
      "main"
    ],
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "as needed"
      },
      {
        "name": "nori",
        "quantity": "as needed"
      },
      {
        "name": "raw fish",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Rinse and cook sushi rice."
      },
      {
        "stepNumber": 2,
        "instruction": "Season with vinegar, sugar, and salt. Let cool."
      },
      {
        "stepNumber": 3,
        "instruction": "Then spread on nori sheets."
      },
      {
        "stepNumber": 4,
        "instruction": "Add fillings, roll, and cut into pieces."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "14g",
      "carbs": "52g",
      "fat": "6g"
    },
    "isPublic": true
  },
  {
    "title": "Tacos",
    "description": "Soft corn tortillas folded around seasoned meat, fresh salsa, creamy avocado, and a squeeze of lime. Mexico's most beloved street food.",
    "cuisine": "Mexican",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "grilling",
      "mexican",
      "main",
      "quick",
      "medium",
      "quick meals"
    ],
    "ingredients": [
      {
        "name": "Tortillas",
        "quantity": "as needed"
      },
      {
        "name": "beef",
        "quantity": "as needed"
      },
      {
        "name": "lettuce",
        "quantity": "as needed"
      },
      {
        "name": "tomato",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "salsa",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Season the ground beef with cumin, chilli powder, garlic powder, and salt."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook beef in a hot pan over medium-high heat, breaking it apart, for 8 minutes until browned."
      },
      {
        "stepNumber": 3,
        "instruction": "Warm the corn tortillas in a dry pan for 30 seconds on each side."
      },
      {
        "stepNumber": 4,
        "instruction": "Dice tomatoes, shred lettuce, and slice avocado."
      },
      {
        "stepNumber": 5,
        "instruction": "Fill each tortilla with beef, then top with lettuce, tomato, cheese, and salsa."
      },
      {
        "stepNumber": 6,
        "instruction": "Squeeze fresh lime juice over each taco and serve immediately."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "24g",
      "carbs": "36g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Paella",
    "description": "Spain's most iconic dish \u2014 Bomba rice cooked in saffron stock with chicken or seafood in a wide shallow pan until a crispy socarrat forms at the bottom.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "saut\u00e9ing",
      "mediterranean",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "as needed"
      },
      {
        "name": "saffron",
        "quantity": "as needed"
      },
      {
        "name": "chicken",
        "quantity": "as needed"
      },
      {
        "name": "seafood",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 chicken until browned."
      },
      {
        "stepNumber": 2,
        "instruction": "Add vegetables."
      },
      {
        "stepNumber": 3,
        "instruction": "Then rice and saffron-infused broth. Simmer and add seafood towards the end."
      }
    ],
    "nutrition": {
      "calories": 480,
      "protein": "28g",
      "carbs": "56g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Falafel",
    "description": "Crispy fried chickpea balls seasoned with garlic, cumin, and fresh herbs \u2014 a Middle Eastern street food staple served in pita with tahini.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "low",
      "appetizer",
      "quick",
      "frying",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Chickpeas",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "onion",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Soak chickpeas overnight, blend with herbs and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Shape into balls."
      },
      {
        "stepNumber": 3,
        "instruction": "Fry until crisp and golden."
      }
    ],
    "nutrition": {
      "calories": 340,
      "protein": "14g",
      "carbs": "38g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Pasta Carbonara",
    "description": "A Roman pasta of spaghetti coated in a silky emulsion of eggs, Pecorino Romano, and guanciale \u2014 no cream. The heat of the pasta alone creates the sauce.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "low",
      "main",
      "quick",
      "italian",
      "quick meals",
      "pasta",
      "boiling"
    ],
    "ingredients": [
      {
        "name": "Pasta",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "pancetta",
        "quantity": "as needed"
      },
      {
        "name": "Parmesan cheese",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil pasta until al dente."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook pancetta."
      },
      {
        "stepNumber": 3,
        "instruction": "Mix pasta with eggs, cheese, and pancetta to create a creamy sauce."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "16g",
      "carbs": "62g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Tom Yum Soup",
    "description": "Thailand's iconic hot-and-sour soup \u2014 a bracing broth of lemongrass, galangal, and chilli loaded with prawns and mushrooms.",
    "cuisine": "Thai",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "boiling",
      "soup",
      "thai",
      "high"
    ],
    "ingredients": [
      {
        "name": "Shrimp",
        "quantity": "as needed"
      },
      {
        "name": "lemongrass",
        "quantity": "as needed"
      },
      {
        "name": "galangal",
        "quantity": "as needed"
      },
      {
        "name": "lime leaves",
        "quantity": "as needed"
      },
      {
        "name": "chilies",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Bring chicken or shrimp broth to a boil in a pot."
      },
      {
        "stepNumber": 2,
        "instruction": "Add bruised lemongrass stalks, sliced galangal, and torn kaffir lime leaves."
      },
      {
        "stepNumber": 3,
        "instruction": "Add bird's eye chillies to your heat preference and simmer for 5 minutes."
      },
      {
        "stepNumber": 4,
        "instruction": "Add shrimp or chicken and mushrooms, cook for 4 minutes until done."
      },
      {
        "stepNumber": 5,
        "instruction": "Season with fish sauce and lime juice \u2014 the soup should be sour, salty, and spicy."
      },
      {
        "stepNumber": 6,
        "instruction": "Garnish with fresh coriander and serve hot."
      }
    ],
    "nutrition": {
      "calories": 180,
      "protein": "16g",
      "carbs": "12g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Chana Masala",
    "description": "Hearty chickpeas simmered in a boldly spiced tomato and onion gravy with cumin, coriander, and amchur. A North Indian staple that's naturally vegan and packed with protein.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "saut\u00e9ing",
      "main",
      "medium",
      "indian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Chickpeas",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 onions and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Add tomatoes."
      },
      {
        "stepNumber": 3,
        "instruction": "Then chickpeas."
      },
      {
        "stepNumber": 4,
        "instruction": "Simmer until sauce is thickened."
      }
    ],
    "nutrition": {
      "calories": 280,
      "protein": "14g",
      "carbs": "42g",
      "fat": "6g"
    },
    "isPublic": true
  },
  {
    "title": "Goulash",
    "description": "Hungary's national dish \u2014 beef slow-braised with onions, sweet paprika, and caraway seeds in a rich, deep red sauce.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 120,
    "servings": 4,
    "tags": [
      "other",
      "stewing",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "paprika",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "carrots",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Brown beef cubes."
      },
      {
        "stepNumber": 2,
        "instruction": "Add onions and paprika."
      },
      {
        "stepNumber": 3,
        "instruction": "Pour in broth."
      },
      {
        "stepNumber": 4,
        "instruction": "Add potatoes and carrots."
      },
      {
        "stepNumber": 5,
        "instruction": "Simmer until tender."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "28g",
      "carbs": "22g",
      "fat": "20g"
    },
    "isPublic": true
  },
  {
    "title": "Pad Thai",
    "description": "Thailand's national noodle dish \u2014 rice noodles stir-fried with egg, tofu or shrimp, bean sprouts, and tangy tamarind sauce. Topped with crushed peanuts and fresh lime.",
    "cuisine": "Thai",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "stir-frying",
      "thai",
      "medium",
      "main"
    ],
    "ingredients": [
      {
        "name": "Rice noodles",
        "quantity": "as needed"
      },
      {
        "name": "shrimp",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "tofu",
        "quantity": "as needed"
      },
      {
        "name": "peanuts",
        "quantity": "as needed"
      },
      {
        "name": "bean sprouts",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Soak rice noodles in warm water, stir-fry shrimp, tofu, and eggs."
      },
      {
        "stepNumber": 2,
        "instruction": "Add noodles and Pad Thai sauce."
      },
      {
        "stepNumber": 3,
        "instruction": "Garnish with peanuts and bean sprouts."
      }
    ],
    "nutrition": {
      "calories": 450,
      "protein": "20g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Ratatouille",
    "description": "A Proven\u00e7al slow-cooked vegetable stew of courgette, aubergine, tomatoes, and peppers with olive oil and herbes de Provence.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "low",
      "main",
      "baking",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Eggplant",
        "quantity": "as needed"
      },
      {
        "name": "zucchini",
        "quantity": "as needed"
      },
      {
        "name": "bell peppers",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Slice vegetables thinly, layer in a baking dish, drizzle with olive oil."
      },
      {
        "stepNumber": 2,
        "instruction": "Season with herbs, and bake until tender."
      }
    ],
    "nutrition": {
      "calories": 180,
      "protein": "4g",
      "carbs": "22g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Bibimbap",
    "description": "A beloved traditional dish from South Korea, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "stir-frying",
      "other",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "as needed"
      },
      {
        "name": "beef",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      },
      {
        "name": "egg",
        "quantity": "as needed"
      },
      {
        "name": "gochujang",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook rice, saut\u00e9 vegetables and beef separately."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry an egg, and assemble all in a bowl with a dollop of gochujang on top."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Shakshuka",
    "description": "Eggs poached in a spiced tomato and bell pepper sauce \u2014 a North African breakfast that has conquered brunch menus worldwide.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "breakfast",
      "saut\u00e9ing",
      "medium",
      "quick",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "peppers",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 onions, peppers, and garlic."
      },
      {
        "stepNumber": 2,
        "instruction": "Add tomatoes and spices."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer and crack eggs on top."
      },
      {
        "stepNumber": 4,
        "instruction": "Cook until eggs are set."
      }
    ],
    "nutrition": {
      "calories": 280,
      "protein": "16g",
      "carbs": "18g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Borscht",
    "description": "Ukraine's iconic deep-red beet soup with cabbage, potatoes, and beef \u2014 served with a generous dollop of sour cream and dark rye bread.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "vegetarian",
      "soup",
      "low",
      "boiling",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Beets",
        "quantity": "as needed"
      },
      {
        "name": "cabbage",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "beef broth",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil beets and potatoes."
      },
      {
        "stepNumber": 2,
        "instruction": "Add chopped cabbage, onions, garlic, and simmer in beef broth until tender."
      }
    ],
    "nutrition": {
      "calories": 180,
      "protein": "8g",
      "carbs": "22g",
      "fat": "6g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Tikka Masala",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "grilling",
      "chicken",
      "main",
      "medium",
      "indian"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate chicken in yogurt and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until charred."
      },
      {
        "stepNumber": 3,
        "instruction": "Then simmer in a tomato-based sauce until cooked through."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "42g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Pho",
    "description": "Vietnam's soul food \u2014 a clear, aromatic broth simmered for hours with charred ginger and spices, served with rice noodles and fresh herbs.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "boiling",
      "other",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "rice noodles",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      },
      {
        "name": "lime",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare a broth with spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Add beef slices and rice noodles."
      },
      {
        "stepNumber": 3,
        "instruction": "Garnish with fresh herbs and a squeeze of lime."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "24g",
      "carbs": "48g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Hummus",
    "description": "Silky smooth chickpea pur\u00e9e blended with tahini, lemon, and garlic \u2014 drizzled with olive oil and served with warm pita bread.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 10,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "appetizer",
      "quick",
      "no-cook",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Chickpeas",
        "quantity": "as needed"
      },
      {
        "name": "tahini",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "lemon juice",
        "quantity": "as needed"
      },
      {
        "name": "olive oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Drain canned chickpeas and reserve the liquid (aquafaba)."
      },
      {
        "stepNumber": 2,
        "instruction": "Add tahini and lemon juice to a food processor and blend for 1 minute until whipped."
      },
      {
        "stepNumber": 3,
        "instruction": "Add garlic and olive oil, blend for another minute."
      },
      {
        "stepNumber": 4,
        "instruction": "Add chickpeas and blend for 3-4 minutes, scraping down the sides."
      },
      {
        "stepNumber": 5,
        "instruction": "Add 3-4 tablespoons of the reserved chickpea liquid to make it silky smooth."
      },
      {
        "stepNumber": 6,
        "instruction": "Season with salt and cumin. Spread in a bowl, drizzle olive oil, dust with paprika."
      }
    ],
    "nutrition": {
      "calories": 160,
      "protein": "6g",
      "carbs": "18g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Empanadas",
    "description": "Golden hand-folded pastry pockets filled with spiced minced beef, olives, and boiled eggs \u2014 baked or fried until crispy.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 35,
    "servings": 4,
    "tags": [
      "baking",
      "other",
      "appetizer",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "beef",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "olives",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dough."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook beef with onions and spices, fill dough circles."
      },
      {
        "stepNumber": 3,
        "instruction": "Fold and bake until golden."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "16g",
      "carbs": "42g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Ramen",
    "description": "Rich broth built over hours, served with springy noodles, soft-boiled marinated egg, chashu pork, nori, and spring onions.",
    "cuisine": "Japanese",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "boiling",
      "japanese",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Noodles",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      },
      {
        "name": "pork",
        "quantity": "as needed"
      },
      {
        "name": "egg",
        "quantity": "as needed"
      },
      {
        "name": "nori",
        "quantity": "as needed"
      },
      {
        "name": "bamboo shoots",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil ramen noodles, prepare broth with soy sauce and miso."
      },
      {
        "stepNumber": 2,
        "instruction": "Add pork slices, egg, and toppings."
      }
    ],
    "nutrition": {
      "calories": 520,
      "protein": "28g",
      "carbs": "58g",
      "fat": "18g"
    },
    "isPublic": true
  },
  {
    "title": "Ceviche",
    "description": "Raw fish cured in fresh citrus juice until the acid 'cooks' it \u2014 mixed with red onion, chilli, and coriander. Peru's national dish.",
    "cuisine": "Other",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "vegetarian",
      "high",
      "appetizer",
      "quick",
      "other",
      "no-cook",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Fish",
        "quantity": "as needed"
      },
      {
        "name": "lime juice",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "cilantro",
        "quantity": "as needed"
      },
      {
        "name": "chili peppers",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Dice fish, marinate in lime juice for 10 minutes."
      },
      {
        "stepNumber": 2,
        "instruction": "Add onions, cilantro, and chili peppers."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve immediately."
      }
    ],
    "nutrition": {
      "calories": 180,
      "protein": "22g",
      "carbs": "12g",
      "fat": "4g"
    },
    "isPublic": true
  },
  {
    "title": "Tandoori Chicken",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 50,
    "servings": 4,
    "tags": [
      "grilling",
      "chicken",
      "high",
      "main",
      "indian"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      },
      {
        "name": "lemon juice",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate chicken in yogurt and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill or bake until cooked through and slightly charred."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "42g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Pierogi",
    "description": "A beloved traditional dish from Poland, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "vegetarian",
      "low",
      "boiling",
      "dessert",
      "main",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dough, fill with potato and cheese filling."
      },
      {
        "stepNumber": 2,
        "instruction": "Boil until they float."
      },
      {
        "stepNumber": 3,
        "instruction": "Then saut\u00e9 with onions."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "10g",
      "carbs": "44g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Peking Duck",
    "description": "A beloved traditional dish from China, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Chinese",
    "difficulty": "Hard",
    "cookingTime": 120,
    "servings": 4,
    "tags": [
      "roasting",
      "main",
      "low",
      "chinese"
    ],
    "ingredients": [
      {
        "name": "Duck",
        "quantity": "as needed"
      },
      {
        "name": "hoisin sauce",
        "quantity": "as needed"
      },
      {
        "name": "scallions",
        "quantity": "as needed"
      },
      {
        "name": "cucumbers",
        "quantity": "as needed"
      },
      {
        "name": "pancakes",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Roast duck until skin is crispy."
      },
      {
        "stepNumber": 2,
        "instruction": "Slice thinly."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with pancakes, hoisin sauce, scallions, and cucumbers."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "18g",
      "carbs": "52g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Tiramisu",
    "description": "Espresso-soaked savoiardi biscuits layered with mascarpone cream and dusted with cocoa. Italy's most famous dessert \u2014 literally means 'pick me up'.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "dessert",
      "quick",
      "no-cook",
      "italian",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Mascarpone",
        "quantity": "as needed"
      },
      {
        "name": "espresso",
        "quantity": "as needed"
      },
      {
        "name": "ladyfingers",
        "quantity": "as needed"
      },
      {
        "name": "cocoa powder",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Whisk egg yolks and sugar together until pale and thick, about 3 minutes."
      },
      {
        "stepNumber": 2,
        "instruction": "Fold in mascarpone cheese until smooth and well combined."
      },
      {
        "stepNumber": 3,
        "instruction": "Whip cream to soft peaks and fold gently into the mascarpone mixture."
      },
      {
        "stepNumber": 4,
        "instruction": "Brew strong espresso and let it cool, then add a splash of coffee liqueur if desired."
      },
      {
        "stepNumber": 5,
        "instruction": "Quickly dip each savoiardi biscuit in the espresso and layer in a dish."
      },
      {
        "stepNumber": 6,
        "instruction": "Spread half the mascarpone cream over the biscuits. Repeat with another layer."
      },
      {
        "stepNumber": 7,
        "instruction": "Refrigerate for at least 4 hours or overnight. Dust generously with cocoa before serving."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "8g",
      "carbs": "44g",
      "fat": "18g"
    },
    "isPublic": true
  },
  {
    "title": "Gumbo",
    "description": "A beloved traditional dish from USA, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "stewing",
      "american",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Shrimp",
        "quantity": "as needed"
      },
      {
        "name": "sausage",
        "quantity": "as needed"
      },
      {
        "name": "okra",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "peppers",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Brown sausage."
      },
      {
        "stepNumber": 2,
        "instruction": "Add shrimp and vegetables."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer with spices and broth until thickened."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Fajitas",
    "description": "A beloved traditional dish from Mexico, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mexican",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "saut\u00e9ing",
      "mexican",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "bell peppers",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "tortillas",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Season beef strips, saut\u00e9 with bell peppers and onions."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve with warm tortillas and toppings of choice."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "22g",
      "carbs": "46g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Moussaka",
    "description": "Layers of roasted aubergine, spiced minced lamb, and thick b\u00e9chamel \u2014 baked until golden. Greece's answer to lasagna.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "baking",
      "mediterranean",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Eggplant",
        "quantity": "as needed"
      },
      {
        "name": "ground beef",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "b\u00e9chamel sauce",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Layer fried eggplant with a ground beef mixture."
      },
      {
        "stepNumber": 2,
        "instruction": "Top with b\u00e9chamel sauce and cheese."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until golden."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "28g",
      "carbs": "32g",
      "fat": "26g"
    },
    "isPublic": true
  },
  {
    "title": "Laksa",
    "description": "A beloved traditional dish from Malaysia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "boiling",
      "other",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Rice noodles",
        "quantity": "as needed"
      },
      {
        "name": "shrimp",
        "quantity": "as needed"
      },
      {
        "name": "coconut milk",
        "quantity": "as needed"
      },
      {
        "name": "curry paste",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil rice noodles, prepare a soup base with curry paste and coconut milk."
      },
      {
        "stepNumber": 2,
        "instruction": "Add shrimp."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve hot garnished with herbs."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Baklava",
    "description": "A beloved traditional dish from Greece, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "dessert",
      "baking",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Phyllo dough",
        "quantity": "as needed"
      },
      {
        "name": "nuts",
        "quantity": "as needed"
      },
      {
        "name": "honey",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Layer phyllo dough with a mixture of nuts and sugar."
      },
      {
        "stepNumber": 2,
        "instruction": "Bake until golden, drizzle with honey syrup and let cool."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "6g",
      "carbs": "52g",
      "fat": "18g"
    },
    "isPublic": true
  },
  {
    "title": "Pho Ga",
    "description": "Vietnam's soul food \u2014 a clear, aromatic broth simmered for hours with charred ginger and spices, served with rice noodles and fresh herbs.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "boiling",
      "other",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "rice noodles",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      },
      {
        "name": "lime",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare a spiced broth with chicken."
      },
      {
        "stepNumber": 2,
        "instruction": "Add rice noodles."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve garnished with fresh herbs and a squeeze of lime."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "24g",
      "carbs": "48g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Roti Canai",
    "description": "A beloved traditional dish from Malaysia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "vegan",
      "other",
      "griddle"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "curry",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Knead flour and water into a dough, flatten and fold with butter."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook on a hot skillet."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with curry."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Clam Chowder",
    "description": "A beloved traditional dish from USA, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "boiling",
      "american",
      "soup",
      "low"
    ],
    "ingredients": [
      {
        "name": "Clams",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "celery",
        "quantity": "as needed"
      },
      {
        "name": "cream",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook onions, celery, and potatoes in butter."
      },
      {
        "stepNumber": 2,
        "instruction": "Add clams and cream."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer until thickened."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Samosa",
    "description": "Crispy golden pastry parcels stuffed with spiced potato and peas \u2014 India's most popular street snack, served with mint chutney.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "appetizer",
      "medium",
      "frying",
      "indian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "peas",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dough, fill with a spiced potato and pea mixture."
      },
      {
        "stepNumber": 2,
        "instruction": "Fold into triangles."
      },
      {
        "stepNumber": 3,
        "instruction": "Fry until golden and crispy."
      }
    ],
    "nutrition": {
      "calories": 280,
      "protein": "6g",
      "carbs": "32g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Pavlova",
    "description": "A beloved traditional dish from Australia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "vegetarian",
      "dessert",
      "baking",
      "american",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Egg whites",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "cream",
        "quantity": "as needed"
      },
      {
        "name": "fruit",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Whisk egg whites with sugar until stiff peaks form."
      },
      {
        "stepNumber": 2,
        "instruction": "Bake until crisp."
      },
      {
        "stepNumber": 3,
        "instruction": "Top with whipped cream and fresh fruit."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Miso Soup",
    "description": "Warm dashi broth dissolved with fermented soybean paste, floating with silken tofu, wakame seaweed, and spring onions. A cornerstone of Japanese cuisine.",
    "cuisine": "Japanese",
    "difficulty": "Easy",
    "cookingTime": 10,
    "servings": 4,
    "tags": [
      "vegetarian",
      "soup",
      "boiling",
      "quick",
      "quick meals",
      "japanese",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Miso paste",
        "quantity": "as needed"
      },
      {
        "name": "tofu",
        "quantity": "as needed"
      },
      {
        "name": "seaweed",
        "quantity": "as needed"
      },
      {
        "name": "green onions",
        "quantity": "as needed"
      },
      {
        "name": "dashi broth",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dashi broth, dissolve miso paste."
      },
      {
        "stepNumber": 2,
        "instruction": "Add tofu, seaweed, and green onions."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer briefly."
      }
    ],
    "nutrition": {
      "calories": 80,
      "protein": "6g",
      "carbs": "8g",
      "fat": "3g"
    },
    "isPublic": true
  },
  {
    "title": "Koofteh Tabrizi",
    "description": "A beloved traditional dish from Iran, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "boiling",
      "mediterranean",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Ground meat",
        "quantity": "as needed"
      },
      {
        "name": "rice",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix ground meat with rice, herbs, and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Form into large balls."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer in a seasoned broth until cooked through."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Fish and Chips",
    "description": "A beloved traditional dish from UK, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "fish",
      "low",
      "main",
      "frying",
      "american"
    ],
    "ingredients": [
      {
        "name": "Fish",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "beer",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      },
      {
        "name": "vinegar",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Batter fish in flour and beer."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry until golden."
      },
      {
        "stepNumber": 3,
        "instruction": "Fry potatoes."
      },
      {
        "stepNumber": 4,
        "instruction": "Serve with salt and malt vinegar."
      }
    ],
    "nutrition": {
      "calories": 680,
      "protein": "32g",
      "carbs": "72g",
      "fat": "28g"
    },
    "isPublic": true
  },
  {
    "title": "Fettuccine Alfredo",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "boiling",
      "main",
      "quick",
      "italian",
      "quick meals",
      "pasta",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Fettuccine",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "cream",
        "quantity": "as needed"
      },
      {
        "name": "Parmesan cheese",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Bring a large pot of heavily salted water to a boil."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook fettuccine until al dente according to packet instructions. Reserve 1 cup pasta water."
      },
      {
        "stepNumber": 3,
        "instruction": "While pasta cooks, melt butter in a wide pan over low heat."
      },
      {
        "stepNumber": 4,
        "instruction": "Drain pasta and add it directly to the butter pan over very low heat."
      },
      {
        "stepNumber": 5,
        "instruction": "Add grated Parmesan in batches, tossing constantly and adding pasta water to make a creamy sauce."
      },
      {
        "stepNumber": 6,
        "instruction": "Season with salt and white pepper. Serve immediately with extra Parmesan."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Gazpacho",
    "description": "A beloved traditional dish from Spain, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "soup",
      "quick",
      "no-cook",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "cucumbers",
        "quantity": "as needed"
      },
      {
        "name": "bell peppers",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "olive oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Blend tomatoes."
      },
      {
        "stepNumber": 2,
        "instruction": "cucumbers."
      },
      {
        "stepNumber": 3,
        "instruction": "bell peppers."
      },
      {
        "stepNumber": 4,
        "instruction": "onions."
      },
      {
        "stepNumber": 5,
        "instruction": "garlic."
      },
      {
        "stepNumber": 6,
        "instruction": "and olive oil."
      },
      {
        "stepNumber": 7,
        "instruction": "chill before serving cold."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Bulgogi",
    "description": "A beloved traditional dish from South Korea, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "other",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "sesame oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate beef slices in a mixture of soy sauce, garlic, ginger, and sugar."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until caramelized and tender."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Pierogies",
    "description": "A beloved traditional dish from Poland, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "vegetarian",
      "low",
      "boiling",
      "dessert",
      "main",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dough, fill with a potato and cheese mixture."
      },
      {
        "stepNumber": 2,
        "instruction": "Boil until they float, saut\u00e9 with onions and butter before serving."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "10g",
      "carbs": "44g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Bouillabaisse",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "boiling",
      "mediterranean",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Fish",
        "quantity": "as needed"
      },
      {
        "name": "shellfish",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "saffron",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Simmer fish and shellfish in a broth with tomatoes, onions, garlic, and saffron."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve hot with crusty bread."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Spaghetti Bolognese",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "main",
      "medium",
      "italian",
      "pasta",
      "boiling"
    ],
    "ingredients": [
      {
        "name": "Spaghetti",
        "quantity": "as needed"
      },
      {
        "name": "ground beef",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Brown ground beef with onions and garlic."
      },
      {
        "stepNumber": 2,
        "instruction": "Add tomatoes and herbs."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer until sauce thickens."
      },
      {
        "stepNumber": 4,
        "instruction": "Serve over spaghetti."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Parmesan",
    "description": "A beloved traditional dish from USA, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "chicken",
      "main",
      "medium",
      "frying",
      "american"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "breadcrumbs",
        "quantity": "as needed"
      },
      {
        "name": "Parmesan cheese",
        "quantity": "as needed"
      },
      {
        "name": "marinara sauce",
        "quantity": "as needed"
      },
      {
        "name": "mozzarella",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Bread chicken breasts."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry until golden."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake with marinara sauce and mozzarella until bubbly and melted."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Pho Bo",
    "description": "Vietnam's soul food \u2014 a clear, aromatic broth simmered for hours with charred ginger and spices, served with rice noodles and fresh herbs.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "boiling",
      "other",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "rice noodles",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      },
      {
        "name": "lime",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare a broth with spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Add beef slices and rice noodles."
      },
      {
        "stepNumber": 3,
        "instruction": "Garnish with fresh herbs and a squeeze of lime."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "24g",
      "carbs": "48g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Eggplant Parmesan",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "vegetarian",
      "low",
      "main",
      "baking",
      "italian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Eggplant",
        "quantity": "as needed"
      },
      {
        "name": "marinara sauce",
        "quantity": "as needed"
      },
      {
        "name": "mozzarella",
        "quantity": "as needed"
      },
      {
        "name": "Parmesan cheese",
        "quantity": "as needed"
      },
      {
        "name": "basil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Fry sliced eggplant, layer with marinara sauce and cheese."
      },
      {
        "stepNumber": 2,
        "instruction": "Bake until bubbly and golden."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Jollof Rice",
    "description": "West Africa's most celebrated rice dish \u2014 long-grain rice slow-cooked in a rich tomato and pepper base with chicken and spices until deeply flavoured.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "boiling",
      "other",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "peppers",
        "quantity": "as needed"
      },
      {
        "name": "chicken",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook chicken with spices, saut\u00e9 onions, peppers, and tomatoes."
      },
      {
        "stepNumber": 2,
        "instruction": "Add rice and broth."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer until rice is tender and flavors meld."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "18g",
      "carbs": "58g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Shabu Shabu",
    "description": "A beloved traditional dish from Japan, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Japanese",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "japanese",
      "main",
      "boiling"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      },
      {
        "name": "tofu",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      },
      {
        "name": "dipping sauces",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil a light broth."
      },
      {
        "stepNumber": 2,
        "instruction": "thinly slice beef and prepare vegetables."
      },
      {
        "stepNumber": 3,
        "instruction": "dip in hot broth and enjoy with various dipping sauces."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "48g",
      "fat": "10g"
    },
    "isPublic": true
  },
  {
    "title": "Gnocchi",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "low",
      "boiling",
      "main",
      "italian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Potatoes",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "Parmesan cheese",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil and mash potatoes."
      },
      {
        "stepNumber": 2,
        "instruction": "Mix with flour and eggs to form a dough."
      },
      {
        "stepNumber": 3,
        "instruction": "Shape into dumplings."
      },
      {
        "stepNumber": 4,
        "instruction": "Boil until they float."
      },
      {
        "stepNumber": 5,
        "instruction": "Serve with butter and cheese."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Chow Mein",
    "description": "A beloved traditional dish from China, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Chinese",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "low",
      "main",
      "quick",
      "chinese",
      "quick meals",
      "stir-frying"
    ],
    "ingredients": [
      {
        "name": "Noodles",
        "quantity": "as needed"
      },
      {
        "name": "chicken",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Stir-fry chicken."
      },
      {
        "stepNumber": 2,
        "instruction": "vegetables."
      },
      {
        "stepNumber": 3,
        "instruction": "and noodles together with soy sauce and garlic until heated through."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "18g",
      "carbs": "52g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Coq au Vin",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "braising",
      "mediterranean",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "red wine",
        "quantity": "as needed"
      },
      {
        "name": "mushrooms",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Brown chicken pieces."
      },
      {
        "stepNumber": 2,
        "instruction": "Add wine, mushrooms, onions, and herbs."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer until chicken is tender and flavors meld."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Poutine",
    "description": "A beloved traditional dish from Canada, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "frying",
      "american",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Fries",
        "quantity": "as needed"
      },
      {
        "name": "cheese curds",
        "quantity": "as needed"
      },
      {
        "name": "gravy",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Fry potatoes until crispy, layer with cheese curds."
      },
      {
        "stepNumber": 2,
        "instruction": "Pour hot gravy on top to melt the cheese slightly."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Bruschetta",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 10,
    "servings": 4,
    "tags": [
      "toasting",
      "vegetarian",
      "appetizer",
      "quick",
      "italian",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Bread",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "basil",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "olive oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Toast slices of bread."
      },
      {
        "stepNumber": 2,
        "instruction": "Top with a mixture of diced tomatoes, chopped basil, minced garlic, and a drizzle of olive oil."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Vindaloo",
    "description": "Lentils slow-cooked with turmeric and cumin, finished with a sizzling tarka of ghee, garlic, and dried chillies. Simple, hearty, eaten daily across the Indian subcontinent.",
    "cuisine": "Indian",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "chicken",
      "high",
      "saut\u00e9ing",
      "main",
      "indian"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "vinegar",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate chicken in vinegar and spices, saut\u00e9 with onions and tomatoes."
      },
      {
        "stepNumber": 2,
        "instruction": "Simmer until cooked and flavors develop."
      }
    ],
    "nutrition": {
      "calories": 240,
      "protein": "14g",
      "carbs": "36g",
      "fat": "6g"
    },
    "isPublic": true
  },
  {
    "title": "Mole Poblano",
    "description": "A beloved traditional dish from Mexico, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mexican",
    "difficulty": "Hard",
    "cookingTime": 120,
    "servings": 4,
    "tags": [
      "mexican",
      "stewing",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "chilies",
        "quantity": "as needed"
      },
      {
        "name": "chocolate",
        "quantity": "as needed"
      },
      {
        "name": "nuts",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare a sauce with chilies, chocolate, nuts, and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Simmer with chicken until cooked through and sauce is thickened."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "22g",
      "carbs": "46g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Pad Kra Pao",
    "description": "A beloved traditional dish from Thailand, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Thai",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "thai",
      "high",
      "main",
      "quick",
      "quick meals",
      "stir-frying"
    ],
    "ingredients": [
      {
        "name": "Pork",
        "quantity": "as needed"
      },
      {
        "name": "basil",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "chilies",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Stir-fry minced pork with garlic, chilies, and basil."
      },
      {
        "stepNumber": 2,
        "instruction": "Season with soy sauce and fish sauce."
      }
    ],
    "nutrition": {
      "calories": 400,
      "protein": "20g",
      "carbs": "44g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Hainanese Chicken Rice",
    "description": "A beloved traditional dish from Singapore, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "chicken",
      "other",
      "main",
      "boiling"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "rice",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "chili sauce",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Poach chicken."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook rice in the chicken broth."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with ginger garlic paste and chili sauce."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Crepes",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "dessert",
      "quick",
      "quick meals",
      "griddle",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "milk",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Whisk flour, eggs, milk, and butter into a smooth batter."
      },
      {
        "stepNumber": 2,
        "instruction": "Pour thinly on a hot skillet."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook until edges lift, fill with desired toppings."
      }
    ],
    "nutrition": {
      "calories": 200,
      "protein": "6g",
      "carbs": "26g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Meat Pie",
    "description": "A beloved traditional dish from Australia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "low",
      "dessert",
      "main",
      "baking",
      "american"
    ],
    "ingredients": [
      {
        "name": "Ground beef",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Brown ground beef with onions."
      },
      {
        "stepNumber": 2,
        "instruction": "Add flour to thicken, fill pie crusts."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until golden brown."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Kebab",
    "description": "A beloved traditional dish from Turkey, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "mediterranean",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Lamb",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate lamb cubes in yogurt and spices, skewer with vegetables."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until cooked through."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "34g",
      "carbs": "20g",
      "fat": "22g"
    },
    "isPublic": true
  },
  {
    "title": "Jambalaya",
    "description": "A beloved traditional dish from USA, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "boiling",
      "american",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "as needed"
      },
      {
        "name": "chicken",
        "quantity": "as needed"
      },
      {
        "name": "sausage",
        "quantity": "as needed"
      },
      {
        "name": "peppers",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Brown chicken and sausage, saut\u00e9 with onions, peppers, and tomatoes."
      },
      {
        "stepNumber": 2,
        "instruction": "Add rice and broth."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer until rice is tender and flavors meld."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Churros",
    "description": "A beloved traditional dish from Spain, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "dessert",
      "frying",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "cinnamon",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix flour, sugar, and butter into a dough, pipe into hot oil."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry until golden, coat with cinnamon sugar."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Couscous",
    "description": "Steamed semolina grains served with a slow-cooked stew of vegetables, chickpeas, and fragrant spices like cumin and coriander. The staple of North African cuisine.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "low",
      "main",
      "quick",
      "quick meals",
      "steaming",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Couscous",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      },
      {
        "name": "chickpeas",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Steam couscous until fluffy."
      },
      {
        "stepNumber": 2,
        "instruction": "Mix with saut\u00e9ed vegetables and chickpeas."
      },
      {
        "stepNumber": 3,
        "instruction": "Season with spices."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "14g",
      "carbs": "56g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Tofu Stir-Fry",
    "description": "A beloved traditional dish from China, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Chinese",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "vegetarian",
      "low",
      "main",
      "quick",
      "chinese",
      "quick meals",
      "stir-frying",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Tofu",
        "quantity": "as needed"
      },
      {
        "name": "bell peppers",
        "quantity": "as needed"
      },
      {
        "name": "broccoli",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 tofu with bell peppers and broccoli."
      },
      {
        "stepNumber": 2,
        "instruction": "Add soy sauce and garlic."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook until vegetables are tender."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "18g",
      "carbs": "52g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Paneer Tikka",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "vegetarian",
      "appetizer",
      "medium",
      "indian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Paneer",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "bell peppers",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate paneer cubes in a spiced yogurt mixture, skewer with bell peppers and onions."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until charred."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "42g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Kimchi Jjigae",
    "description": "A beloved traditional dish from South Korea, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "boiling",
      "other",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Kimchi",
        "quantity": "as needed"
      },
      {
        "name": "pork",
        "quantity": "as needed"
      },
      {
        "name": "tofu",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Simmer kimchi with pork and tofu in a rich broth until flavors meld."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve hot with rice."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Dolma",
    "description": "A beloved traditional dish from Turkey, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "stewing",
      "appetizer",
      "medium",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Grape leaves",
        "quantity": "as needed"
      },
      {
        "name": "rice",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix rice with onions and herbs, stuff into grape leaves."
      },
      {
        "stepNumber": 2,
        "instruction": "Simmer in seasoned broth until tender."
      }
    ],
    "nutrition": {
      "calories": 220,
      "protein": "8g",
      "carbs": "28g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Risotto",
    "description": "Arborio rice cooked slowly with stock added ladle by ladle, stirred until starchy and creamy \u2014 finished with butter and Parmesan.",
    "cuisine": "Italian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "simmering",
      "main",
      "italian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Arborio rice",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      },
      {
        "name": "Parmesan cheese",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 onions in butter."
      },
      {
        "stepNumber": 2,
        "instruction": "Add rice, gradually stir in broth until creamy."
      },
      {
        "stepNumber": 3,
        "instruction": "Finish with Parmesan cheese."
      }
    ],
    "nutrition": {
      "calories": 490,
      "protein": "14g",
      "carbs": "68g",
      "fat": "18g"
    },
    "isPublic": true
  },
  {
    "title": "Clafoutis",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "dessert",
      "baking",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Cherries",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "milk",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Whisk flour, sugar, eggs, and milk."
      },
      {
        "stepNumber": 2,
        "instruction": "Pour over cherries in a baking dish."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until set and lightly golden."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Bulgur Pilaf",
    "description": "A beloved traditional dish from Turkey, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "simmering",
      "main",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Bulgur",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "peppers",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 onions and peppers."
      },
      {
        "stepNumber": 2,
        "instruction": "Add bulgur and tomatoes."
      },
      {
        "stepNumber": 3,
        "instruction": "Pour in broth."
      },
      {
        "stepNumber": 4,
        "instruction": "Simmer until bulgur is tender."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Shish Taouk",
    "description": "A beloved traditional dish from Lebanon, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "mediterranean",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "lemon",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate chicken pieces in a mixture of garlic, lemon juice, spices, and yogurt."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until cooked through."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Panna Cotta",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "vegetarian",
      "dessert",
      "quick",
      "no-cook",
      "italian",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Cream",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "vanilla",
        "quantity": "as needed"
      },
      {
        "name": "gelatin",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Heat cream with sugar and vanilla, dissolve gelatin."
      },
      {
        "stepNumber": 2,
        "instruction": "Pour into molds, chill until set."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Sauerbraten",
    "description": "A beloved traditional dish from Germany, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 180,
    "servings": 4,
    "tags": [
      "other",
      "main",
      "low",
      "braising"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "vinegar",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "gingersnaps",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate beef in vinegar and spices for several days."
      },
      {
        "stepNumber": 2,
        "instruction": "braise in marinade until tender."
      },
      {
        "stepNumber": 3,
        "instruction": "thicken sauce with crushed gingersnaps."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Fatteh",
    "description": "A beloved traditional dish from Middle East, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "layering",
      "vegetarian",
      "mediterranean",
      "main",
      "quick",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Pita bread",
        "quantity": "as needed"
      },
      {
        "name": "chickpeas",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "pine nuts",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Toast pita bread, layer with chickpeas."
      },
      {
        "stepNumber": 2,
        "instruction": "Cover with a garlicky yogurt sauce, sprinkle with pine nuts."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Baba Ganoush",
    "description": "A beloved traditional dish from Middle East, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "appetizer",
      "roasting",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Eggplant",
        "quantity": "as needed"
      },
      {
        "name": "tahini",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "lemon",
        "quantity": "as needed"
      },
      {
        "name": "olive oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Roast whole eggplant until charred."
      },
      {
        "stepNumber": 2,
        "instruction": "scoop out flesh."
      },
      {
        "stepNumber": 3,
        "instruction": "blend with tahini."
      },
      {
        "stepNumber": 4,
        "instruction": "garlic."
      },
      {
        "stepNumber": 5,
        "instruction": "lemon juice."
      },
      {
        "stepNumber": 6,
        "instruction": "and olive oil."
      }
    ],
    "nutrition": {
      "calories": 140,
      "protein": "4g",
      "carbs": "14g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Plov",
    "description": "A beloved traditional dish from Uzbekistan, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "boiling",
      "other",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "as needed"
      },
      {
        "name": "lamb",
        "quantity": "as needed"
      },
      {
        "name": "carrots",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 lamb with spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Add onions and carrots."
      },
      {
        "stepNumber": 3,
        "instruction": "Stir in rice and broth."
      },
      {
        "stepNumber": 4,
        "instruction": "Simmer until rice is cooked and flavors meld."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Leek and Potato Soup",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "soup",
      "vegan",
      "boiling"
    ],
    "ingredients": [
      {
        "name": "Leeks",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook leeks and potatoes in broth with garlic until soft, blend until smooth, adjust seasoning."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve hot."
      }
    ],
    "nutrition": {
      "calories": 220,
      "protein": "14g",
      "carbs": "22g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Katsudon",
    "description": "A beloved traditional dish from Japan, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Japanese",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "frying",
      "japanese",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Pork cutlet",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      },
      {
        "name": "rice",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Fry breaded pork cutlet until crispy."
      },
      {
        "stepNumber": 2,
        "instruction": "Simmer with onions in a sweet soy sauce mixture."
      },
      {
        "stepNumber": 3,
        "instruction": "Add beaten egg."
      },
      {
        "stepNumber": 4,
        "instruction": "Serve over rice."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "48g",
      "fat": "10g"
    },
    "isPublic": true
  },
  {
    "title": "Creme Brulee",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "dessert",
      "baking",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Cream",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "vanilla",
        "quantity": "as needed"
      },
      {
        "name": "egg yolks",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Whisk cream, sugar, vanilla, and egg yolks."
      },
      {
        "stepNumber": 2,
        "instruction": "Bake in a water bath, chill, sprinkle with sugar, caramelize with a kitchen torch."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Beef Wellington",
    "description": "A beloved traditional dish from UK, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Hard",
    "cookingTime": 120,
    "servings": 4,
    "tags": [
      "beef",
      "baking",
      "american",
      "main"
    ],
    "ingredients": [
      {
        "name": "Beef fillet",
        "quantity": "as needed"
      },
      {
        "name": "mushrooms",
        "quantity": "as needed"
      },
      {
        "name": "puff pastry",
        "quantity": "as needed"
      },
      {
        "name": "prosciutto",
        "quantity": "as needed"
      },
      {
        "name": "mustard",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Sear beef fillet, coat with mustard, wrap in prosciutto and mushroom duxelles."
      },
      {
        "stepNumber": 2,
        "instruction": "Cover with puff pastry."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until golden brown."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Biryani",
    "description": "Fragrant basmati rice layered with slow-cooked spiced meat and caramelised onions, sealed and cooked on dum. Every grain perfumed with saffron and whole spices.",
    "cuisine": "Indian",
    "difficulty": "Hard",
    "cookingTime": 75,
    "servings": 4,
    "tags": [
      "simmering",
      "main",
      "high",
      "indian"
    ],
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "as needed"
      },
      {
        "name": "chicken",
        "quantity": "as needed"
      },
      {
        "name": "saffron",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Layer partially cooked rice with marinated chicken, saffron, and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook on low heat until rice is fully cooked and aromatic."
      }
    ],
    "nutrition": {
      "calories": 580,
      "protein": "35g",
      "carbs": "68g",
      "fat": "18g"
    },
    "isPublic": true
  },
  {
    "title": "Gado-Gado",
    "description": "A beloved traditional dish from Indonesia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "vegetarian",
      "low",
      "main",
      "mixing",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Vegetables",
        "quantity": "as needed"
      },
      {
        "name": "tofu",
        "quantity": "as needed"
      },
      {
        "name": "peanut sauce",
        "quantity": "as needed"
      },
      {
        "name": "boiled egg",
        "quantity": "as needed"
      },
      {
        "name": "crackers",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Blanch vegetables, toss with tofu and peanut sauce."
      },
      {
        "stepNumber": 2,
        "instruction": "Garnish with boiled egg and prawn crackers."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Khachapuri",
    "description": "Georgia's beloved cheese bread \u2014 a boat-shaped pastry of yeasted dough filled with melted sulguni cheese, finished with a runny egg and butter.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "vegetarian",
      "main",
      "baking",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dough, fill with a mixture of cheese."
      },
      {
        "stepNumber": 2,
        "instruction": "Bake until cheese is bubbly and crust is golden, crack an egg on top before serving."
      }
    ],
    "nutrition": {
      "calories": 480,
      "protein": "20g",
      "carbs": "52g",
      "fat": "22g"
    },
    "isPublic": true
  },
  {
    "title": "Cottage Pie",
    "description": "A beloved traditional dish from UK, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "low",
      "dessert",
      "main",
      "baking",
      "american"
    ],
    "ingredients": [
      {
        "name": "Ground beef",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "carrots",
        "quantity": "as needed"
      },
      {
        "name": "peas",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook ground beef with onions, carrots, and peas."
      },
      {
        "stepNumber": 2,
        "instruction": "Top with mashed potatoes."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until golden brown and bubbling."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Sweet and Sour Pork",
    "description": "A beloved traditional dish from China, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Chinese",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "pork",
      "high",
      "main",
      "frying",
      "chinese"
    ],
    "ingredients": [
      {
        "name": "Pork",
        "quantity": "as needed"
      },
      {
        "name": "pineapple",
        "quantity": "as needed"
      },
      {
        "name": "bell peppers",
        "quantity": "as needed"
      },
      {
        "name": "vinegar",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Deep fry pork chunks until crispy."
      },
      {
        "stepNumber": 2,
        "instruction": "stir-fry with bell peppers and pineapple."
      },
      {
        "stepNumber": 3,
        "instruction": "toss in a sweet and sour sauce until coated."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "18g",
      "carbs": "52g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Vichyssoise",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "soup",
      "blending",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Leeks",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "cream",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Simmer leeks, potatoes, and onions in broth until soft, blend until smooth."
      },
      {
        "stepNumber": 2,
        "instruction": "Stir in cream, chill."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve cold."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Margherita Pizza",
    "description": "Hand-stretched dough baked at high heat with crushed San Marzano tomatoes and fresh mozzarella. Simple ingredients, extraordinary result.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "vegetarian",
      "main",
      "quick",
      "baking",
      "italian",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "mozzarella",
        "quantity": "as needed"
      },
      {
        "name": "basil",
        "quantity": "as needed"
      },
      {
        "name": "olive oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare pizza dough."
      },
      {
        "stepNumber": 2,
        "instruction": "Top with tomato sauce and mozzarella slices."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake in a hot oven until cheese melts."
      },
      {
        "stepNumber": 4,
        "instruction": "Garnish with fresh basil leaves."
      }
    ],
    "nutrition": {
      "calories": 480,
      "protein": "22g",
      "carbs": "58g",
      "fat": "18g"
    },
    "isPublic": true
  },
  {
    "title": "Spring Rolls",
    "description": "A beloved traditional dish from Vietnam, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "appetizer",
      "quick",
      "other",
      "rolling",
      "quick meals"
    ],
    "ingredients": [
      {
        "name": "Rice paper",
        "quantity": "as needed"
      },
      {
        "name": "shrimp",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      },
      {
        "name": "noodles",
        "quantity": "as needed"
      },
      {
        "name": "herbs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Soak rice paper sheets, fill with shrimp, vermicelli noodles, vegetables, and herbs."
      },
      {
        "stepNumber": 2,
        "instruction": "Roll tightly."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with a dipping sauce."
      }
    ],
    "nutrition": {
      "calories": 220,
      "protein": "8g",
      "carbs": "26g",
      "fat": "10g"
    },
    "isPublic": true
  },
  {
    "title": "Galette",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "mediterranean",
      "main",
      "quick",
      "quick meals",
      "griddle"
    ],
    "ingredients": [
      {
        "name": "Buckwheat flour",
        "quantity": "as needed"
      },
      {
        "name": "ham",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "egg",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare buckwheat batter."
      },
      {
        "stepNumber": 2,
        "instruction": "Pour onto a hot griddle."
      },
      {
        "stepNumber": 3,
        "instruction": "Add ham, cheese, and an egg."
      },
      {
        "stepNumber": 4,
        "instruction": "Fold edges."
      },
      {
        "stepNumber": 5,
        "instruction": "Cook until egg is set and cheese is melted."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Sichuan Hotpot",
    "description": "A beloved traditional dish from China, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Chinese",
    "difficulty": "Hard",
    "cookingTime": 120,
    "servings": 4,
    "tags": [
      "boiling",
      "main",
      "high",
      "chinese"
    ],
    "ingredients": [
      {
        "name": "Broth",
        "quantity": "as needed"
      },
      {
        "name": "beef",
        "quantity": "as needed"
      },
      {
        "name": "tofu",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      },
      {
        "name": "chili oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare a spicy broth with chili oil and Sichuan peppercorns."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook slices of beef, tofu, and vegetables at the table in the hot broth."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "18g",
      "carbs": "52g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Kitfo",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "high",
      "main",
      "quick",
      "mixing",
      "other",
      "quick meals"
    ],
    "ingredients": [
      {
        "name": "Minced beef",
        "quantity": "as needed"
      },
      {
        "name": "spiced butter",
        "quantity": "as needed"
      },
      {
        "name": "mitmita spice",
        "quantity": "as needed"
      },
      {
        "name": "cardamom",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Finely mince beef."
      },
      {
        "stepNumber": 2,
        "instruction": "Mix with spiced butter, mitmita, and cardamom."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve raw or saut\u00e9ed lightly."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Shiro",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "simmering",
      "main",
      "medium",
      "quick",
      "other",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Chickpea flour",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Roast chickpea flour."
      },
      {
        "stepNumber": 2,
        "instruction": "Simmer with garlic, ginger, onions, and spices until thickened."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with injera."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Tibs",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "saut\u00e9ing",
      "other",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "green peppers",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 beef in a hot pan with onions, tomatoes, and green peppers."
      },
      {
        "stepNumber": 2,
        "instruction": "Season with spices."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook until tender."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Fasolia",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "saut\u00e9ing",
      "quick",
      "other",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Green beans",
        "quantity": "as needed"
      },
      {
        "name": "carrots",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 green beans."
      },
      {
        "stepNumber": 2,
        "instruction": "carrots."
      },
      {
        "stepNumber": 3,
        "instruction": "onions."
      },
      {
        "stepNumber": 4,
        "instruction": "and tomatoes with garlic and spices until vegetables are tender."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Genfo",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "breakfast",
      "high",
      "boiling",
      "quick",
      "other",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Barley flour",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      },
      {
        "name": "spiced butter",
        "quantity": "as needed"
      },
      {
        "name": "berbere",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil water, gradually stir in barley flour to form a thick dough."
      },
      {
        "stepNumber": 2,
        "instruction": "Top with spiced butter and berbere."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Gomen",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "low",
      "saut\u00e9ing",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Collard greens",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 onions, garlic, and ginger."
      },
      {
        "stepNumber": 2,
        "instruction": "Add chopped collard greens and spices."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook until greens are tender."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Awaze Tibs",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "saut\u00e9ing",
      "other",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "awaze paste",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook beef with awaze paste, onions, and tomatoes in a pan over high heat until beef is tender."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve hot."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Dulet",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "saut\u00e9ing",
      "other",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Tripe",
        "quantity": "as needed"
      },
      {
        "name": "liver",
        "quantity": "as needed"
      },
      {
        "name": "minced beef",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "jalapenos",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Chop tripe."
      },
      {
        "stepNumber": 2,
        "instruction": "liver."
      },
      {
        "stepNumber": 3,
        "instruction": "and beef finely."
      },
      {
        "stepNumber": 4,
        "instruction": "saut\u00e9 with onions."
      },
      {
        "stepNumber": 5,
        "instruction": "jalapenos."
      },
      {
        "stepNumber": 6,
        "instruction": "and spices until cooked through."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Chochos",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "low",
      "boiling",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Lupin beans",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "jalapenos",
        "quantity": "as needed"
      },
      {
        "name": "lemon",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil lupin beans until tender."
      },
      {
        "stepNumber": 2,
        "instruction": "Mix with onions, tomatoes, and jalapenos."
      },
      {
        "stepNumber": 3,
        "instruction": "Season with fresh lemon juice."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Ye'shimbra Assa",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "vegetarian",
      "simmering",
      "main",
      "medium",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Chickpea flour",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "berbere",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dough from chickpea flour."
      },
      {
        "stepNumber": 2,
        "instruction": "Shape into fish pieces."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer in a spiced sauce until cooked through."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Atayef",
    "description": "A beloved traditional dish from Middle East, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "dessert",
      "vegan",
      "griddle"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "yeast",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "nuts",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare batter."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook on a griddle until bubbly, fill with cheese or nuts."
      },
      {
        "stepNumber": 3,
        "instruction": "Fold and serve with syrup."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Fish Curry",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "fish",
      "simmering",
      "main",
      "medium",
      "indian"
    ],
    "ingredients": [
      {
        "name": "Fish",
        "quantity": "as needed"
      },
      {
        "name": "coconut milk",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook onions, tomatoes, and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Add fish and coconut milk."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer until fish is cooked through."
      }
    ],
    "nutrition": {
      "calories": 400,
      "protein": "26g",
      "carbs": "22g",
      "fat": "22g"
    },
    "isPublic": true
  },
  {
    "title": "Cornbread",
    "description": "A beloved traditional dish from USA, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "baking",
      "american",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Cornmeal",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "milk",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Combine cornmeal, flour, milk, eggs, and sugar."
      },
      {
        "stepNumber": 2,
        "instruction": "Pour into a baking dish."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until golden brown."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Pumpkin Soup",
    "description": "A beloved traditional dish from Australia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "vegetarian",
      "soup",
      "vegan",
      "american",
      "boiling"
    ],
    "ingredients": [
      {
        "name": "Pumpkin",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "broth",
        "quantity": "as needed"
      },
      {
        "name": "cream",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook pumpkin, onions, and garlic in broth until tender, blend until smooth."
      },
      {
        "stepNumber": 2,
        "instruction": "Add cream, and serve hot."
      }
    ],
    "nutrition": {
      "calories": 220,
      "protein": "14g",
      "carbs": "22g",
      "fat": "8g"
    },
    "isPublic": true
  },
  {
    "title": "Shakshouka",
    "description": "A beloved traditional dish from North Africa, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "simmering",
      "breakfast",
      "medium",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "peppers",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 onions, tomatoes, and peppers with spices, create wells, crack eggs into wells."
      },
      {
        "stepNumber": 2,
        "instruction": "Cover and cook until eggs set."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Chole Bhature",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "vegetarian",
      "high",
      "boiling",
      "main",
      "indian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Chickpeas",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      },
      {
        "name": "oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook chickpeas in a spiced gravy, prepare dough from flour and yogurt, deep-fry until puffed."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve together."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "42g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Stuffed Peppers",
    "description": "A beloved traditional dish from Spain, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "baking",
      "mediterranean",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Bell peppers",
        "quantity": "as needed"
      },
      {
        "name": "rice",
        "quantity": "as needed"
      },
      {
        "name": "ground beef",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix cooked rice with ground beef and tomatoes, stuff into hollowed bell peppers."
      },
      {
        "stepNumber": 2,
        "instruction": "Bake until peppers are tender."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Pork Schnitzel",
    "description": "A beloved traditional dish from Germany, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "frying",
      "pork",
      "other",
      "main"
    ],
    "ingredients": [
      {
        "name": "Pork",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "breadcrumbs",
        "quantity": "as needed"
      },
      {
        "name": "oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Flatten pork cutlets, dredge in flour, egg, and breadcrumbs."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry in hot oil until golden and crispy."
      }
    ],
    "nutrition": {
      "calories": 480,
      "protein": "34g",
      "carbs": "32g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Pasta Primavera",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "boiling",
      "main",
      "quick",
      "italian",
      "quick meals",
      "pasta",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Pasta",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "zucchini",
        "quantity": "as needed"
      },
      {
        "name": "bell peppers",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil pasta until al dente."
      },
      {
        "stepNumber": 2,
        "instruction": "saut\u00e9 tomatoes."
      },
      {
        "stepNumber": 3,
        "instruction": "zucchini."
      },
      {
        "stepNumber": 4,
        "instruction": "and bell peppers with garlic."
      },
      {
        "stepNumber": 5,
        "instruction": "toss with pasta and Parmesan."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "16g",
      "carbs": "62g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Pasta Puttanesca",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Medium",
    "cookingTime": 25,
    "servings": 4,
    "tags": [
      "vegetarian",
      "high",
      "boiling",
      "main",
      "italian",
      "pasta",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Pasta",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "olives",
        "quantity": "as needed"
      },
      {
        "name": "capers",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil pasta, prepare sauce with tomatoes, olives, capers, and garlic."
      },
      {
        "stepNumber": 2,
        "instruction": "Combine and serve hot."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "16g",
      "carbs": "62g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Cobb Salad",
    "description": "A beloved traditional dish from USA, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Easy",
    "cookingTime": 15,
    "servings": 4,
    "tags": [
      "salad",
      "quick",
      "no-cook",
      "american",
      "quick meals"
    ],
    "ingredients": [
      {
        "name": "Lettuce",
        "quantity": "as needed"
      },
      {
        "name": "chicken",
        "quantity": "as needed"
      },
      {
        "name": "bacon",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "avocado",
        "quantity": "as needed"
      },
      {
        "name": "blue cheese",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Chop lettuce."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook bacon, hard-boil eggs, arrange with chicken, avocado, and blue cheese, drizzle with dressing."
      }
    ],
    "nutrition": {
      "calories": 180,
      "protein": "8g",
      "carbs": "16g",
      "fat": "10g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Shawarma",
    "description": "Stacked marinated chicken or lamb slow-roasted on a vertical spit, shaved and served in flatbread with garlic sauce, pickles, and vegetables.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "grilling",
      "mediterranean",
      "chicken",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "pita",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate chicken in yogurt and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until cooked through."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve in pita with lettuce, tomatoes, and sauce."
      }
    ],
    "nutrition": {
      "calories": 480,
      "protein": "32g",
      "carbs": "40g",
      "fat": "20g"
    },
    "isPublic": true
  },
  {
    "title": "Kibbeh",
    "description": "A beloved traditional dish from Middle East, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "baking",
      "mediterranean",
      "appetizer",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Bulgur",
        "quantity": "as needed"
      },
      {
        "name": "ground meat",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "pine nuts",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare a dough with bulgur, fill with ground meat, onions, and pine nuts."
      },
      {
        "stepNumber": 2,
        "instruction": "Shape and bake or fry until golden."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Fesenjan",
    "description": "A beloved traditional dish from Iran, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 120,
    "servings": 4,
    "tags": [
      "simmering",
      "mediterranean",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "pomegranate molasses",
        "quantity": "as needed"
      },
      {
        "name": "walnuts",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook chicken with onions, walnuts, and pomegranate molasses."
      },
      {
        "stepNumber": 2,
        "instruction": "Simmer until flavors meld and sauce thickens."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Galbi",
    "description": "A beloved traditional dish from Korea, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 180,
    "servings": 4,
    "tags": [
      "grilling",
      "other",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Short ribs",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "sesame oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate short ribs in a sweet soy sauce mixture."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill over high heat until caramelized and tender."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Pav Bhaji",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "vegetarian",
      "boiling",
      "main",
      "medium",
      "indian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Potatoes",
        "quantity": "as needed"
      },
      {
        "name": "peas",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook potatoes, peas, and tomatoes with spices, mash to a smooth consistency."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve with buttered bread rolls."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "42g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Okonomiyaki",
    "description": "A beloved traditional dish from Japan, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Japanese",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "main",
      "quick",
      "quick meals",
      "japanese",
      "griddle"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "cabbage",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "pork",
        "quantity": "as needed"
      },
      {
        "name": "mayonnaise",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare batter with flour, cabbage, and eggs."
      },
      {
        "stepNumber": 2,
        "instruction": "Pour onto a griddle."
      },
      {
        "stepNumber": 3,
        "instruction": "Top with pork."
      },
      {
        "stepNumber": 4,
        "instruction": "Cook until golden, drizzle with mayonnaise and sauce."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "48g",
      "fat": "10g"
    },
    "isPublic": true
  },
  {
    "title": "Rendang",
    "description": "Indonesia's most celebrated dish \u2014 beef slow-cooked for hours in coconut milk with lemongrass, galangal, and chilli until the liquid evaporates and the meat is intensely dark and flavoured.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 180,
    "servings": 4,
    "tags": [
      "simmering",
      "other",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "coconut milk",
        "quantity": "as needed"
      },
      {
        "name": "lemongrass",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook beef with coconut milk, lemongrass, and spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Simmer until liquid evaporates and beef is tender and caramelized."
      }
    ],
    "nutrition": {
      "calories": 480,
      "protein": "32g",
      "carbs": "14g",
      "fat": "32g"
    },
    "isPublic": true
  },
  {
    "title": "Boeuf Bourguignon",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 180,
    "servings": 4,
    "tags": [
      "braising",
      "mediterranean",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "red wine",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "carrots",
        "quantity": "as needed"
      },
      {
        "name": "mushrooms",
        "quantity": "as needed"
      },
      {
        "name": "bacon",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Brown beef with bacon."
      },
      {
        "stepNumber": 2,
        "instruction": "Add red wine, onions, carrots, and mushrooms."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer slowly until beef is fork-tender."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Himbasha",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "vegetarian",
      "dessert",
      "other",
      "baking",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "yeast",
        "quantity": "as needed"
      },
      {
        "name": "milk",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Combine flour, sugar, yeast, milk, and eggs to form dough, knead."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until golden and fluffy."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Bozena Shiro",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "simmering",
      "other",
      "main",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Chickpea flour",
        "quantity": "as needed"
      },
      {
        "name": "beef",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "berbere spice",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook beef with onions, garlic, and berbere."
      },
      {
        "stepNumber": 2,
        "instruction": "Add chickpea flour and water."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer until sauce thickens."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Fried Plantains",
    "description": "A beloved traditional dish from Caribbean, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Easy",
    "cookingTime": 10,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "quick",
      "frying",
      "other",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Plantains",
        "quantity": "as needed"
      },
      {
        "name": "oil",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Peel and slice plantains."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry in hot oil until golden, drain, and sprinkle with salt before serving."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Chimichanga",
    "description": "A beloved traditional dish from Mexico, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mexican",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "mexican",
      "main",
      "quick",
      "medium",
      "frying",
      "quick meals"
    ],
    "ingredients": [
      {
        "name": "Flour tortilla",
        "quantity": "as needed"
      },
      {
        "name": "chicken",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "beans",
        "quantity": "as needed"
      },
      {
        "name": "salsa",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Fill flour tortilla with chicken, cheese, and beans, fold, and fry until golden and crispy."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve with salsa."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "22g",
      "carbs": "46g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Mango Sticky Rice",
    "description": "A beloved traditional dish from Thailand, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Thai",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "thai",
      "dessert",
      "steaming",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Sticky rice",
        "quantity": "as needed"
      },
      {
        "name": "mango",
        "quantity": "as needed"
      },
      {
        "name": "coconut milk",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Steam sticky rice."
      },
      {
        "stepNumber": 2,
        "instruction": "Mix with coconut milk, sugar, and salt."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve topped with fresh mango slices."
      }
    ],
    "nutrition": {
      "calories": 400,
      "protein": "20g",
      "carbs": "44g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Caesar Salad",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 10,
    "servings": 4,
    "tags": [
      "vegetarian",
      "salad",
      "quick",
      "no-cook",
      "italian",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Romaine lettuce",
        "quantity": "as needed"
      },
      {
        "name": "croutons",
        "quantity": "as needed"
      },
      {
        "name": "parmesan",
        "quantity": "as needed"
      },
      {
        "name": "Caesar dressing",
        "quantity": "as needed"
      },
      {
        "name": "anchovies",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Chop romaine lettuce, toss with Caesar dressing."
      },
      {
        "stepNumber": 2,
        "instruction": "Top with croutons, parmesan, and anchovies if desired."
      }
    ],
    "nutrition": {
      "calories": 180,
      "protein": "8g",
      "carbs": "16g",
      "fat": "10g"
    },
    "isPublic": true
  },
  {
    "title": "Bangers and Mash",
    "description": "A beloved traditional dish from UK, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "grilling",
      "american",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Sausages",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "milk",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "gravy",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Boil potatoes, mash with butter and milk."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill sausages."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with mashed potatoes and onion gravy."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Moules-Frites",
    "description": "A beloved traditional dish from Belgium, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "other",
      "main",
      "steaming"
    ],
    "ingredients": [
      {
        "name": "Mussels",
        "quantity": "as needed"
      },
      {
        "name": "white wine",
        "quantity": "as needed"
      },
      {
        "name": "shallots",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "fries",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Steam mussels in white wine, shallots, and garlic."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry potatoes until golden."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve together hot."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Baba Ghanoush",
    "description": "A beloved traditional dish from Middle East, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "appetizer",
      "blending",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Eggplant",
        "quantity": "as needed"
      },
      {
        "name": "tahini",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "lemon juice",
        "quantity": "as needed"
      },
      {
        "name": "olive oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Roast eggplant until charred, scoop flesh, blend with tahini, garlic, and lemon juice."
      },
      {
        "stepNumber": 2,
        "instruction": "Serve with pita bread."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Mole",
    "description": "A beloved traditional dish from Mexico, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mexican",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "mexican",
      "chicken",
      "simmering",
      "high",
      "main"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "mole sauce",
        "quantity": "as needed"
      },
      {
        "name": "rice",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Brown chicken pieces."
      },
      {
        "stepNumber": 2,
        "instruction": "Simmer in a deep, complex mole sauce."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve over steamed rice."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "22g",
      "carbs": "46g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Tteokbokki",
    "description": "A beloved traditional dish from Korea, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "high",
      "boiling",
      "main",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Rice cakes",
        "quantity": "as needed"
      },
      {
        "name": "gochujang",
        "quantity": "as needed"
      },
      {
        "name": "fish cakes",
        "quantity": "as needed"
      },
      {
        "name": "cabbage",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Simmer rice cakes and fish cakes in a spicy gochujang sauce."
      },
      {
        "stepNumber": 2,
        "instruction": "Add cabbage and onions."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook until sauce thickens."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Dumplings",
    "description": "A beloved traditional dish from China, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Chinese",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "appetizer",
      "steaming",
      "chinese"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "pork",
        "quantity": "as needed"
      },
      {
        "name": "cabbage",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix pork."
      },
      {
        "stepNumber": 2,
        "instruction": "cabbage."
      },
      {
        "stepNumber": 3,
        "instruction": "ginger."
      },
      {
        "stepNumber": 4,
        "instruction": "garlic."
      },
      {
        "stepNumber": 5,
        "instruction": "and soy sauce."
      },
      {
        "stepNumber": 6,
        "instruction": "fill dumpling wrappers."
      },
      {
        "stepNumber": 7,
        "instruction": "steam or fry until cooked through."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "14g",
      "carbs": "38g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Cornish Pasty",
    "description": "A beloved traditional dish from UK, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "baking",
      "american",
      "main"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "beef",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "rutabaga",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dough, fill with a mixture of diced beef, potatoes, onions, and rutabaga, crimp edges."
      },
      {
        "stepNumber": 2,
        "instruction": "Bake until golden brown."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Satay",
    "description": "Marinated meat grilled over charcoal on skewers \u2014 served with a rich creamy peanut dipping sauce. Southeast Asia's favourite street food.",
    "cuisine": "Thai",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "chicken",
      "thai",
      "appetizer",
      "medium"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "peanut sauce",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate chicken in a soy sauce mixture, thread onto skewers."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until cooked."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with a peanut dipping sauce."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "28g",
      "carbs": "12g",
      "fat": "18g"
    },
    "isPublic": true
  },
  {
    "title": "Chilaquiles",
    "description": "A beloved traditional dish from Mexico, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mexican",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mexican",
      "breakfast",
      "boiling",
      "medium",
      "quick",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Tortilla chips",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "salsa",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "sour cream",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Heat tortilla chips in a skillet."
      },
      {
        "stepNumber": 2,
        "instruction": "Add salsa."
      },
      {
        "stepNumber": 3,
        "instruction": "Top with fried eggs, cheese, and a dollop of sour cream."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "22g",
      "carbs": "46g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Aloo Gobi",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "vegetarian",
      "saut\u00e9ing",
      "main",
      "medium",
      "indian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Potatoes",
        "quantity": "as needed"
      },
      {
        "name": "cauliflower",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 onions."
      },
      {
        "stepNumber": 2,
        "instruction": "Add potatoes and cauliflower."
      },
      {
        "stepNumber": 3,
        "instruction": "Stir in spices and tomatoes."
      },
      {
        "stepNumber": 4,
        "instruction": "Cook until vegetables are tender."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "42g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Feijoada",
    "description": "A beloved traditional dish from Brazil, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 180,
    "servings": 4,
    "tags": [
      "simmering",
      "other",
      "main",
      "low"
    ],
    "ingredients": [
      {
        "name": "Black beans",
        "quantity": "as needed"
      },
      {
        "name": "pork",
        "quantity": "as needed"
      },
      {
        "name": "beef",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "bay leaves",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook black beans with a mixture of pork."
      },
      {
        "stepNumber": 2,
        "instruction": "beef."
      },
      {
        "stepNumber": 3,
        "instruction": "onions."
      },
      {
        "stepNumber": 4,
        "instruction": "garlic."
      },
      {
        "stepNumber": 5,
        "instruction": "and bay leaves until tender and flavorful."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Huevos Rancheros",
    "description": "A beloved traditional dish from Mexico, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mexican",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mexican",
      "breakfast",
      "medium",
      "quick",
      "frying",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Eggs",
        "quantity": "as needed"
      },
      {
        "name": "tortillas",
        "quantity": "as needed"
      },
      {
        "name": "salsa",
        "quantity": "as needed"
      },
      {
        "name": "beans",
        "quantity": "as needed"
      },
      {
        "name": "avocado",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 2,
        "instruction": "Heat tortillas."
      },
      {
        "stepNumber": 3,
        "instruction": "Top with refried beans and eggs."
      },
      {
        "stepNumber": 4,
        "instruction": "Serve with salsa and sliced avocado."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "22g",
      "carbs": "46g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Shrimp Scampi",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "saut\u00e9ing",
      "main",
      "quick",
      "italian",
      "quick meals",
      "shrimp"
    ],
    "ingredients": [
      {
        "name": "Shrimp",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "lemon juice",
        "quantity": "as needed"
      },
      {
        "name": "parsley",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 shrimp with garlic and butter."
      },
      {
        "stepNumber": 2,
        "instruction": "Add lemon juice and parsley."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve hot over pasta or with crusty bread."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Parmigiana",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Medium",
    "cookingTime": 45,
    "servings": 4,
    "tags": [
      "baking",
      "italian",
      "chicken",
      "main"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "mozzarella",
        "quantity": "as needed"
      },
      {
        "name": "tomato sauce",
        "quantity": "as needed"
      },
      {
        "name": "parmesan",
        "quantity": "as needed"
      },
      {
        "name": "breadcrumbs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Bread chicken breasts."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry until golden."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake with tomato sauce and cheese until bubbly and melted."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Ye\u2019abesha Gomen",
    "description": "A beloved traditional dish from Ethiopia, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "saut\u00e9ing",
      "medium",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Collard greens",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "ginger",
        "quantity": "as needed"
      },
      {
        "name": "niter kibbeh",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Saut\u00e9 onions, garlic, and ginger in niter kibbeh."
      },
      {
        "stepNumber": 2,
        "instruction": "Add collard greens."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook until tender."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Zigni",
    "description": "A beloved traditional dish from Eritrea, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "simmering",
      "other",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "berbere spice",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook onions and garlic until soft."
      },
      {
        "stepNumber": 2,
        "instruction": "Add beef, tomatoes, and berbere spice."
      },
      {
        "stepNumber": 3,
        "instruction": "Simmer until beef is tender."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Galettes",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "main",
      "quick",
      "quick meals",
      "griddle",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Buckwheat flour",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix buckwheat flour with water and salt."
      },
      {
        "stepNumber": 2,
        "instruction": "Pour batter on a hot griddle, cook, fill with cheese and eggs."
      },
      {
        "stepNumber": 3,
        "instruction": "Fold and serve."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Fufu",
    "description": "A beloved traditional dish from Nigeria, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "boiling",
      "other",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Yam",
        "quantity": "as needed"
      },
      {
        "name": "plantain",
        "quantity": "as needed"
      },
      {
        "name": "cassava",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Peel and boil yams and plantains, pound or mash them until smooth and stretchy."
      },
      {
        "stepNumber": 2,
        "instruction": "Shape into balls."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with soup or stew."
      }
    ],
    "nutrition": {
      "calories": 360,
      "protein": "18g",
      "carbs": "40g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Cacio e Pepe",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "main",
      "quick",
      "mixing",
      "italian",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Pasta",
        "quantity": "as needed"
      },
      {
        "name": "pecorino cheese",
        "quantity": "as needed"
      },
      {
        "name": "black pepper",
        "quantity": "as needed"
      },
      {
        "name": "olive oil",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook pasta."
      },
      {
        "stepNumber": 2,
        "instruction": "toss with grated pecorino cheese."
      },
      {
        "stepNumber": 3,
        "instruction": "black pepper."
      },
      {
        "stepNumber": 4,
        "instruction": "and olive oil until sauce is creamy."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Kofta Curry",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "simmering",
      "main",
      "medium",
      "indian"
    ],
    "ingredients": [
      {
        "name": "Ground lamb",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "tomatoes",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix ground lamb with spices."
      },
      {
        "stepNumber": 2,
        "instruction": "Form meatballs."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook in a spiced tomato gravy until tender."
      }
    ],
    "nutrition": {
      "calories": 400,
      "protein": "26g",
      "carbs": "22g",
      "fat": "22g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Katsu",
    "description": "A beloved traditional dish from Japan, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Japanese",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "frying",
      "japanese",
      "main",
      "chicken"
    ],
    "ingredients": [
      {
        "name": "Chicken breast",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      },
      {
        "name": "panko",
        "quantity": "as needed"
      },
      {
        "name": "oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Coat chicken breast in flour, dip in beaten eggs, coat in panko breadcrumbs."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry until crispy and golden."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "48g",
      "fat": "10g"
    },
    "isPublic": true
  },
  {
    "title": "Onigiri",
    "description": "A beloved traditional dish from Japan, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Japanese",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "vegetarian",
      "quick",
      "snack",
      "quick meals",
      "japanese",
      "vegan",
      "shaping"
    ],
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "as needed"
      },
      {
        "name": "seaweed",
        "quantity": "as needed"
      },
      {
        "name": "fillings",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook rice."
      },
      {
        "stepNumber": 2,
        "instruction": "Shape into triangles or balls, fill with desired fillings like pickled plum or salmon, wrap with seaweed."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "48g",
      "fat": "10g"
    },
    "isPublic": true
  },
  {
    "title": "Steak Frites",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "mediterranean",
      "main"
    ],
    "ingredients": [
      {
        "name": "Steak",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "oil",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Season steak with salt and pepper."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill to desired doneness."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with crispy fries and a side of garlic butter."
      }
    ],
    "nutrition": {
      "calories": 520,
      "protein": "42g",
      "carbs": "4g",
      "fat": "34g"
    },
    "isPublic": true
  },
  {
    "title": "Shepherd's Pie",
    "description": "A beloved traditional dish from UK, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "dessert",
      "baking",
      "american",
      "main"
    ],
    "ingredients": [
      {
        "name": "Ground lamb",
        "quantity": "as needed"
      },
      {
        "name": "potatoes",
        "quantity": "as needed"
      },
      {
        "name": "peas",
        "quantity": "as needed"
      },
      {
        "name": "carrots",
        "quantity": "as needed"
      },
      {
        "name": "onions",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook ground lamb with onions, carrots, and peas."
      },
      {
        "stepNumber": 2,
        "instruction": "Top with mashed potatoes."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until golden and bubbly."
      }
    ],
    "nutrition": {
      "calories": 540,
      "protein": "28g",
      "carbs": "52g",
      "fat": "24g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Tikka",
    "description": "A beloved traditional dish from India, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Indian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "chicken",
      "high",
      "main",
      "indian"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "yogurt",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      },
      {
        "name": "lemon juice",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix chicken pieces with yogurt, spices, lemon juice, and garlic, marinate."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until cooked and charred."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "42g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Pad Kee Mao",
    "description": "A beloved traditional dish from Thailand, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Thai",
    "difficulty": "Easy",
    "cookingTime": 20,
    "servings": 4,
    "tags": [
      "thai",
      "high",
      "main",
      "quick",
      "quick meals",
      "stir-frying"
    ],
    "ingredients": [
      {
        "name": "Rice noodles",
        "quantity": "as needed"
      },
      {
        "name": "chicken",
        "quantity": "as needed"
      },
      {
        "name": "basil",
        "quantity": "as needed"
      },
      {
        "name": "chili",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Stir-fry chicken with garlic and chili."
      },
      {
        "stepNumber": 2,
        "instruction": "Add rice noodles and basil."
      },
      {
        "stepNumber": 3,
        "instruction": "Cook until flavors are melded."
      },
      {
        "stepNumber": 4,
        "instruction": "Serve hot."
      }
    ],
    "nutrition": {
      "calories": 400,
      "protein": "20g",
      "carbs": "44g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Saltimbocca",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "pan-frying",
      "italian",
      "main"
    ],
    "ingredients": [
      {
        "name": "Veal",
        "quantity": "as needed"
      },
      {
        "name": "prosciutto",
        "quantity": "as needed"
      },
      {
        "name": "sage",
        "quantity": "as needed"
      },
      {
        "name": "white wine",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Wrap veal cutlets with prosciutto and sage."
      },
      {
        "stepNumber": 2,
        "instruction": "pan-fry in butter until golden."
      },
      {
        "stepNumber": 3,
        "instruction": "deglaze with white wine."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Carne Asada",
    "description": "A beloved traditional dish from Mexico, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mexican",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "mexican",
      "main",
      "high"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "lime",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "cilantro",
        "quantity": "as needed"
      },
      {
        "name": "chili",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Marinate beef with lime juice, garlic, cilantro, and chili."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill until charred and cooked to desired doneness."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "22g",
      "carbs": "46g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken Cordon Bleu",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "frying",
      "chicken",
      "mediterranean",
      "main"
    ],
    "ingredients": [
      {
        "name": "Chicken breast",
        "quantity": "as needed"
      },
      {
        "name": "ham",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "breadcrumbs",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Pound chicken breast thin, stuff with ham and cheese, coat with breadcrumbs."
      },
      {
        "stepNumber": 2,
        "instruction": "Fry until golden and cooked through."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Peking Duck Pancakes",
    "description": "A beloved traditional dish from China, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Chinese",
    "difficulty": "Hard",
    "cookingTime": 120,
    "servings": 4,
    "tags": [
      "dessert",
      "main",
      "roasting",
      "chinese"
    ],
    "ingredients": [
      {
        "name": "Duck",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "hoisin sauce",
        "quantity": "as needed"
      },
      {
        "name": "cucumber",
        "quantity": "as needed"
      },
      {
        "name": "scallions",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Roast duck until crispy."
      },
      {
        "stepNumber": 2,
        "instruction": "Slice thinly."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with warm pancakes, hoisin sauce, cucumber, and scallions."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "18g",
      "carbs": "52g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Fish Tacos",
    "description": "Soft corn tortillas folded around seasoned meat, fresh salsa, creamy avocado, and a squeeze of lime. Mexico's most beloved street food.",
    "cuisine": "Mexican",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "fish",
      "grilling",
      "vegetarian",
      "mexican",
      "main",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Fish",
        "quantity": "as needed"
      },
      {
        "name": "tortillas",
        "quantity": "as needed"
      },
      {
        "name": "cabbage",
        "quantity": "as needed"
      },
      {
        "name": "lime",
        "quantity": "as needed"
      },
      {
        "name": "salsa",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Season and grill fish fillets."
      },
      {
        "stepNumber": 2,
        "instruction": "Place in tortillas."
      },
      {
        "stepNumber": 3,
        "instruction": "Top with shredded cabbage, salsa, and a squeeze of lime."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "24g",
      "carbs": "36g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Tarte Tatin",
    "description": "A beloved traditional dish from France, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "dessert",
      "baking",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Apples",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "puff pastry",
        "quantity": "as needed"
      },
      {
        "name": "cinnamon",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Caramelize apples in butter and sugar."
      },
      {
        "stepNumber": 2,
        "instruction": "Cover with puff pastry."
      },
      {
        "stepNumber": 3,
        "instruction": "Bake until golden and caramelized."
      },
      {
        "stepNumber": 4,
        "instruction": "Serve inverted."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Dim Sum",
    "description": "A beloved traditional dish from China, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Chinese",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "appetizer",
      "steaming",
      "chinese"
    ],
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "as needed"
      },
      {
        "name": "pork",
        "quantity": "as needed"
      },
      {
        "name": "shrimp",
        "quantity": "as needed"
      },
      {
        "name": "vegetables",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare dough."
      },
      {
        "stepNumber": 2,
        "instruction": "fill with a mixture of pork."
      },
      {
        "stepNumber": 3,
        "instruction": "shrimp."
      },
      {
        "stepNumber": 4,
        "instruction": "and vegetables."
      },
      {
        "stepNumber": 5,
        "instruction": "steam in bamboo baskets until cooked."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "18g",
      "carbs": "52g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Tamales",
    "description": "A beloved traditional dish from Mexico, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mexican",
    "difficulty": "Hard",
    "cookingTime": 90,
    "servings": 4,
    "tags": [
      "mexican",
      "main",
      "medium",
      "steaming"
    ],
    "ingredients": [
      {
        "name": "Corn masa",
        "quantity": "as needed"
      },
      {
        "name": "pork",
        "quantity": "as needed"
      },
      {
        "name": "chili",
        "quantity": "as needed"
      },
      {
        "name": "corn husks",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Prepare corn masa."
      },
      {
        "stepNumber": 2,
        "instruction": "fill with a spiced pork mixture."
      },
      {
        "stepNumber": 3,
        "instruction": "wrap in corn husks."
      },
      {
        "stepNumber": 4,
        "instruction": "steam until set and tender."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "22g",
      "carbs": "46g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Chicken and Dumplings",
    "description": "A beloved traditional dish from USA, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "American",
    "difficulty": "Hard",
    "cookingTime": 60,
    "servings": 4,
    "tags": [
      "chicken",
      "american",
      "main",
      "simmering"
    ],
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "as needed"
      },
      {
        "name": "flour",
        "quantity": "as needed"
      },
      {
        "name": "milk",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "spices",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Cook chicken in a flavorful broth, drop spoonfuls of dough into simmering broth."
      },
      {
        "stepNumber": 2,
        "instruction": "Cook until dumplings are fluffy."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "14g",
      "carbs": "38g",
      "fat": "12g"
    },
    "isPublic": true
  },
  {
    "title": "Tzatziki",
    "description": "A beloved traditional dish from Greece, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Easy",
    "cookingTime": 10,
    "servings": 4,
    "tags": [
      "vegetarian",
      "mediterranean",
      "appetizer",
      "quick",
      "mixing",
      "quick meals",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Yogurt",
        "quantity": "as needed"
      },
      {
        "name": "cucumber",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "dill",
        "quantity": "as needed"
      },
      {
        "name": "lemon juice",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Grate cucumber."
      },
      {
        "stepNumber": 2,
        "instruction": "Mix with yogurt, garlic, dill, and lemon juice, chill."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve as a dip with pita or vegetables."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Croquettes",
    "description": "A beloved traditional dish from Spain, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Mediterranean",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "frying",
      "mediterranean",
      "appetizer"
    ],
    "ingredients": [
      {
        "name": "Potatoes",
        "quantity": "as needed"
      },
      {
        "name": "ham",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "breadcrumbs",
        "quantity": "as needed"
      },
      {
        "name": "eggs",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix mashed potatoes with ham and cheese."
      },
      {
        "stepNumber": 2,
        "instruction": "Shape into balls, coat with breadcrumbs."
      },
      {
        "stepNumber": 3,
        "instruction": "Fry until golden and crispy."
      }
    ],
    "nutrition": {
      "calories": 320,
      "protein": "16g",
      "carbs": "36g",
      "fat": "14g"
    },
    "isPublic": true
  },
  {
    "title": "Chimichurri Steak",
    "description": "A beloved traditional dish from Argentina, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Other",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "other",
      "main"
    ],
    "ingredients": [
      {
        "name": "Beef",
        "quantity": "as needed"
      },
      {
        "name": "parsley",
        "quantity": "as needed"
      },
      {
        "name": "garlic",
        "quantity": "as needed"
      },
      {
        "name": "vinegar",
        "quantity": "as needed"
      },
      {
        "name": "olive oil",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Season steak."
      },
      {
        "stepNumber": 2,
        "instruction": "Grill to desired doneness."
      },
      {
        "stepNumber": 3,
        "instruction": "Serve with a fresh chimichurri sauce made from parsley, garlic, and vinegar."
      }
    ],
    "nutrition": {
      "calories": 420,
      "protein": "34g",
      "carbs": "4g",
      "fat": "28g"
    },
    "isPublic": true
  },
  {
    "title": "Polenta",
    "description": "A beloved traditional dish from Italy, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Italian",
    "difficulty": "Medium",
    "cookingTime": 40,
    "servings": 4,
    "tags": [
      "side",
      "vegetarian",
      "simmering",
      "italian",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Cornmeal",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      },
      {
        "name": "butter",
        "quantity": "as needed"
      },
      {
        "name": "cheese",
        "quantity": "as needed"
      },
      {
        "name": "salt",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Slowly whisk cornmeal into boiling water."
      },
      {
        "stepNumber": 2,
        "instruction": "Stir until thick and creamy."
      },
      {
        "stepNumber": 3,
        "instruction": "Add butter and cheese."
      },
      {
        "stepNumber": 4,
        "instruction": "Serve warm."
      }
    ],
    "nutrition": {
      "calories": 460,
      "protein": "18g",
      "carbs": "58g",
      "fat": "16g"
    },
    "isPublic": true
  },
  {
    "title": "Mitarashi Dango",
    "description": "A beloved traditional dish from Japan, crafted with local ingredients and time-honoured cooking techniques passed down through generations.",
    "cuisine": "Japanese",
    "difficulty": "Medium",
    "cookingTime": 30,
    "servings": 4,
    "tags": [
      "grilling",
      "vegetarian",
      "dessert",
      "japanese",
      "vegan"
    ],
    "ingredients": [
      {
        "name": "Rice flour",
        "quantity": "as needed"
      },
      {
        "name": "sugar",
        "quantity": "as needed"
      },
      {
        "name": "soy sauce",
        "quantity": "as needed"
      },
      {
        "name": "water",
        "quantity": "as needed"
      },
      {
        "name": "starch",
        "quantity": "as needed"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "instruction": "Mix rice flour with water."
      },
      {
        "stepNumber": 2,
        "instruction": "Shape into balls, boil."
      },
      {
        "stepNumber": 3,
        "instruction": "Grill on skewers, brush with a sweet soy sauce glaze."
      }
    ],
    "nutrition": {
      "calories": 380,
      "protein": "20g",
      "carbs": "48g",
      "fat": "10g"
    },
    "isPublic": true
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    let seedUser = await User.findOne({ email: 'chef@cookbook.com' });
    if (!seedUser) {
      seedUser = await User.create({
        name: 'CookBook Chef',
        email: 'chef@cookbook.com',
        password: 'cookbook123',
      });
      console.log('✅ Seed user created');
    }

    await Recipe.deleteMany({ createdBy: seedUser._id });

    const withUser = SEED_RECIPES.map(r => ({ ...r, createdBy: seedUser._id }));
    await Recipe.insertMany(withUser, { ordered: false });

    const counter = {};
    withUser.forEach(r => { counter[r.cuisine] = (counter[r.cuisine] || 0) + 1; });
    console.log('\n✅ Inserted ' + withUser.length + ' recipes!');
    Object.entries(counter).sort().forEach(([k, v]) => console.log('   ' + k + ': ' + v));
    console.log('\n🍽️  Done!\n');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
};

seed();