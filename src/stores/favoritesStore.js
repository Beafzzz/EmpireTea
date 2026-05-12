import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])

  function existingItem(favorite) {
    return favorites.value.find((item) => item.favId === favorite.id)
  }

  function addToFavorites(favorite) {
    const item = existingItem(favorite)

    if (!item) {
      favorites.value.push({ favId: favorite.id })
      saveFavoritesToLocalStorage()
    }
  }

  function removeFromFavorites(tea) {
    const index = favorites.value.findIndex((item) => item.favId === tea.id)
    if (index !== -1) {
      favorites.value.splice(index, 1)
      saveFavoritesToLocalStorage()
    }
  }

  function saveFavoritesToLocalStorage() {
    const favoritesData = favorites.value.map((item) => ({
      favId: item.favId,
    }))
    localStorage.setItem('teaFavorites', JSON.stringify(favoritesData))
  }

  function loadFavoritesFromLocalStorage() {
    const savedFavorites = localStorage.getItem('teaFavorites')
    if (savedFavorites) {
      try {
        const favoritesData = JSON.parse(savedFavorites)
        favorites.value = favoritesData.map((item) => ({
          favId: item.favId,
        }))
      } catch (e) {
        console.error('Failed to parse favorites from localStorage:', e)
        favorites.value = []
      }
    }
  }

  loadFavoritesFromLocalStorage()

  return {
    favorites,
    existingItem,
    addToFavorites,
    removeFromFavorites,
  }
})
