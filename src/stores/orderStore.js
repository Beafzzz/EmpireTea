import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useOrderStore = defineStore('order', () => {
  const orders = ref([])

  const ordersItemCount = computed(() => {
    return orders.value.reduce((total, item) => total + item.quantity, 0)
  })

  function addToOrders(tea, price) {
    const newOrder = {
      tea: tea,
      price: price,
      date: new Date().toISOString(),
    }
    orders.value.push(newOrder)
    saveOrdersToLocalStorage()
  }

  function removeFromOrders(tea) {
    const index = orders.value.findIndex((item) => item.favId === tea.id)
    if (index !== -1) {
      orders.value.splice(index, 1)
      saveOrdersToLocalStorage()
    }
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
      try {
        const ordersData = JSON.parse(savedOrders)
        orders.value = ordersData.map((item) => ({
          tea: item.tea,
          price: item.price,
          date: item.date,
        }))
      } catch (e) {
        console.error('Failed to parse orders from localStorage:', e)
        orders.value = []
      }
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
