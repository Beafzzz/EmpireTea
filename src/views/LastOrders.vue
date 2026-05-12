<template>
  <title>EMPIRE TEA - Заказы</title>
  <div class="relative flex flex-col items-center">
    <MyHeader />

    <div class="container mx-auto px-4 py-8">
      <h1 class="mb-6 text-2xl font-bold text-gray-900">Прошлые заказы</h1>

      <div v-if="pastOrders.length === 0" class="h-screen py-12 text-center">
        <p class="text-lg text-gray-500">У вас пока нет прошлых заказов</p>
      </div>

      <div v-else class="min-h-screen space-y-6">
        <div
          v-for="(orders, index) in pastOrders"
          :key="index"
          class="rounded-lg bg-white p-6 shadow-md"
        >
          <div class="mb-4 flex items-start justify-between">
            <div>
              <h2 class="text-lg font-semibold text-gray-900">
                Заказ #{{ pastOrders.length - index }}
              </h2>
              <p class="mt-1 text-sm text-gray-500">{{ formatDate(orders.date) }}</p>
            </div>
            <div class="text-lg font-bold text-green-600">{{ orders.price }} ₽</div>
          </div>

          <div class="border-t pt-4">
            <h3 class="mb-3 font-medium text-gray-800">Чаи в заказе:</h3>
            <ul class="space-y-2">
              <div v-for="order in orders.tea" :key="order.date">
                <div class="flex flex-row items-center">
                  <div class="mr-4 size-19">
                    <img
                      :src="teas[order.teaId - 1].images[0]"
                      alt="Товар"
                      class="h-full w-full rounded-md object-cover"
                    />
                  </div>

                  <div class="min-w-70">
                    <h3 class="line-clamp-2 text-sm font-medium text-gray-800">
                      {{ teas[order.teaId - 1].name }}
                    </h3>
                    <p class="mt-1 text-xs text-gray-500">за {{ teas[order.teaId - 1].weight }}г</p>
                    <div class="mt-2 flex items-center space-x-2">
                      <span class="text-lg font-bold text-green-600"
                        >{{ order.quantity }} x {{ teas[order.teaId - 1].price }} =
                        {{ order.quantity * teas[order.teaId - 1].price }} ₽</span
                      >
                      <span
                        v-if="teas[order.teaId - 1].originalPrice"
                        class="text-xs text-gray-500 line-through"
                      >
                        {{ order.quantity * teas[order.teaId - 1].originalPrice }} ₽
                      </span>
                    </div>
                  </div>
                  <p>
                    {{ teas[order.teaId - 1].description }}
                  </p>
                </div>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <MyFooter />
  </div>
</template>

<script>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'
import { useFavoritesStore } from '@/stores/favoritesStore'
import { useOrderStore } from '@/stores/orderStore'
import { teas } from '@/data/teaData'

export default {
  setup() {
    const favoritesStore = useFavoritesStore()
    const cartStore = useCartStore()
    const orderStore = useOrderStore()

    const pastOrders = computed(() => [...orderStore.orders].reverse())

    function formatDate(isoDateString) {
      const date = new Date(isoDateString)
      return date.toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    }

    return {
      favoritesStore,
      formatDate,
      pastOrders,
      cartStore,
      teas,
    }
  },
}
</script>
