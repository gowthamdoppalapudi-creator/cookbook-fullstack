import api from './api'

export const recipeService = {
  getAll: (params) => api.get('/recipes', { params }),
  getById: (id) => api.get(`/recipes/${id}`),
  create: (data) => api.post('/recipes', data),
  update: (id, data) => api.put(`/recipes/${id}`, data),
  delete: (id) => api.delete(`/recipes/${id}`),
  getMyRecipes: () => api.get('/recipes/my-recipes'),
}

export const favoriteService = {
  getAll: () => api.get('/favorites'),
  add: (recipeId) => api.post(`/favorites/${recipeId}`),
  remove: (recipeId) => api.delete(`/favorites/${recipeId}`),
}

export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  changePassword: (data) => api.put('/users/change-password', data),
}
