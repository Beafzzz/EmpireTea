<template>
  <router-view></router-view>
</template>

<script>
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cart = ref([])
  const showNotification = ref(false)
  const showMaxItemsAlert = ref(false)

  const cartItemCount = computed(() => {
    return cart.value.reduce((total, item) => total + item.quantity, 0)
  })

  const cartTotal = computed(() => {
    return cart.value.reduce((total, item) => total + item.tea.price * item.quantity, 0)
  })

  function addToCart(tea) {
    const existingItem = cart.value.find((item) => {
      return item.teaId === tea.id
    })

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.value.push({ teaId: tea.id, quantity: 1 })
    }

    saveCartToLocalStorage()
  }

  function removeFromCart(tea) {
    const index = cart.value.findIndex((item) => item.teaId === tea.id)
    if (index !== -1) {
      cart.value.splice(index, 1)
    }
    saveCartToLocalStorage()
  }

  function clearCart() {
    cart.value = []

    saveCartToLocalStorage()
  }

  function getQuantity(tea) {
    const item = cart.value.find((item) => item.teaId === tea.id)
    if (item) {
      return item.quantity
    }
  }

  function incrementQuantity(tea) {
    const item = cart.value.find((item) => item.teaId === tea.id)
    if (item <= 100) {
      updateQuantity(tea, item.quantity + 1)
    }
    else{
      setTimeout(() => {
        showMaxItemsAlert.value = true
      }, 1000)
      setTimeout(() => {
        showMaxItemsAlert.value = false
      }, 3000)
    }
  }

  function decrementQuantity(tea) {
    const item = cart.value.find((item) => item.teaId === tea.id)
    if (item && item.quantity - 1 > 0) {
      updateQuantity(tea, item.quantity - 1)
    } else {
      removeFromCart(tea)
    }
  }

  function updateQuantity(tea, quantity) {
    const item = cart.value.find((item) => item.teaId === tea.id)
    if (item) {
      item.quantity = quantity
    }
    saveCartToLocalStorage()
  }

  function saveCartToLocalStorage() {
    const cartData = cart.value.map((item) => ({
      teaId: item.teaId,
      quantity: item.quantity,
    }))
    localStorage.setItem('teaCart', JSON.stringify(cartData))
    setTimeout(() => {
      showNotification.value = true
    }, 1000)
    setTimeout(() => {
      showNotification.value = false
    }, 3000)
  }

  function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('teaCart')
    if (savedCart) {
      const cartData = JSON.parse(savedCart)
      cart.value = cartData.map((item) => ({
        teaId: item.teaId,
        quantity: item.quantity,
      }))
    }
  }

  loadCartFromLocalStorage()

  return {
    cart,
    showNotification,
    cartItemCount,
    clearCart,
    cartTotal,
    addToCart,
    removeFromCart,
    getQuantity,
    decrementQuantity,
    incrementQuantity,
  }
})

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])

  function addToFavorites(favorite) {
    console.log('ADD FAV', favorite)
    const existingItem = favorites.value.find((item) => {
      return item.favId === favorite.id
    })

    if (existingItem) {
      //
    } else {
      favorites.value.push({ favId: favorite.id })
    }

    saveFavoritesToLocalStorage()
  }

  function removeFromFavorites(tea) {
    const index = favorites.value.findIndex((item) => item.favId === tea.id)
    if (index !== -1) {
      favorites.value.splice(index, 1)
    }
    saveFavoritesToLocalStorage()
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
      const favoritesData = JSON.parse(savedFavorites)
      favorites.value = favoritesData.map((item) => ({
        favId: item.favId,
      }))
    }
  }

  loadFavoritesFromLocalStorage()

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
  }
})

export const useOrderStore = defineStore('order', () => {
  const orders = ref([])

  const ordersItemCount = computed(() => {
    return orders.value.reduce((total, item) => total + item.quantity, 0)
  })

  function addToOrders(tea, price) {
    const newOrder = {
      tea: tea,
      price: price,
      date: new Date().toISOString(), // Сохраняем текущую дату
    }
    orders.value.push(newOrder)

    saveOrdersToLocalStorage()
  }

  function removeFromOrders(tea) {
    const index = orders.value.findIndex((item) => item.favId === tea.id)
    if (index !== -1) {
      orders.value.splice(index, 1)
    }
    saveOrdersToLocalStorage()
  }

  function saveOrdersToLocalStorage() {
    const ordersData = orders.value.map((item) => ({
      tea: item.tea,
      price: item.price,
      date: item.date,
    }))
    localStorage.setItem('teaOrders', JSON.stringify(ordersData))
  }

  function loadOrdersFromLocalStorage() {
    const savedOrders = localStorage.getItem('teaOrders')
    if (savedOrders) {
      const ordersData = JSON.parse(savedOrders)
      orders.value = ordersData.map((item) => ({
        tea: item.tea,
        price: item.price,
        date: item.date,
      }))
    }
  }

  loadOrdersFromLocalStorage()

  return {
    orders,
    ordersItemCount,
    addToOrders,
    removeFromOrders,
  }
})
</script>
