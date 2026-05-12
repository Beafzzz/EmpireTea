import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cart = ref([])
  const showNotification = ref(false)
  const showMaxItemsAlert = ref(false)

  const cartItemsCount = computed(() => {
    return cart.value.reduce((total, item) => total + item.quantity, 0)
  })

  const cartTotal = computed(() => {
    return cart.value.reduce((total, item) => total + item.tea.price * item.quantity, 0)
  })

  function existingItem(tea) {
    return cart.value.find((item) => item.teaId === tea.id)
  }

  function cartItemCount(tea) {
    const item = existingItem(tea)
    return item ? item.quantity : 0
  }

  function addToCart(tea) {
    const existing = existingItem(tea)
    if (existing) {
      if (existing.quantity < 99) {
        existing.quantity++
      } else {
        showMaxItemsAlert.value = true
        setTimeout(() => {
          showMaxItemsAlert.value = false
        }, 3000)
        return
      }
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
    const item = existingItem(tea)
    return item ? item.quantity : 0
  }

  function incrementQuantity(tea) {
    const item = existingItem(tea)
    if (item && item.quantity + 1 <= 99) {
      item.quantity++
      saveCartToLocalStorage()
    } else {
      showMaxItemsAlert.value = true
      setTimeout(() => {
        showMaxItemsAlert.value = false
      }, 3000)
    }
  }

  function decrementQuantity(tea) {
    const item = existingItem(tea)
    if (item) {
      if (item.quantity - 1 > 0) {
        item.quantity--
        saveCartToLocalStorage()
      } else {
        removeFromCart(tea)
      }
    }
  }

  function updateQuantity(tea, quantity) {
    const item = existingItem(tea)
    if (item && quantity >= 1 && quantity <= 99) {
      item.quantity = quantity
      saveCartToLocalStorage()
      return true
    } else {
      showMaxItemsAlert.value = true
      setTimeout(() => {
        showMaxItemsAlert.value = false
      }, 3000)
      return false
    }
  }

  function saveCartToLocalStorage() {
    const cartData = cart.value.map((item) => ({
      teaId: item.teaId,
      quantity: item.quantity,
    }))
    localStorage.setItem('teaCart', JSON.stringify(cartData))
    showNotification.value = true
    setTimeout(() => {
      showNotification.value = false
    }, 3000)
  }

  function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('teaCart')
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart)
        cart.value = cartData.map((item) => ({
          teaId: item.teaId,
          quantity: item.quantity,
        }))
      } catch (e) {
        console.error('Failed to parse cart from localStorage:', e)
        cart.value = []
      }
    }
  }

  function createCartItemModel(tea) {
    return computed({
      get() {
        return cartItemCount(tea)
      },
      set(value) {
        updateQuantity(tea, value)
      },
    })
  }

  loadCartFromLocalStorage()

  return {
    cart,
    showNotification,
    showMaxItemsAlert,
    cartItemsCount,
    cartItemCount,
    clearCart,
    cartTotal,
    addToCart,
    removeFromCart,
    existingItem,
    updateQuantity,
    getQuantity,
    decrementQuantity,
    incrementQuantity,
    createCartItemModel,
  }
})
