<template>
  <title>EMPIRE TEA - Избранное ({{ favoritesStore.favorites.length }})</title>
  <div class="flex min-w-auto flex-col items-center">
    <transition-group name="fade">
      <div
        v-if="cartStore.showMaxItemsAlert"
        role="alert"
        class="alert alert-error fixed top-5 z-10000"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6 shrink-0 stroke-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>Ошибка! Введённое кол-во товара некорректно. Максимум: 99</span>
      </div>
    </transition-group>

    <MyHeader />

    <div class="mb-4 flex w-360 justify-between">
      <div class="indicator">
        <transition-group name="fade">
          <h1 key="cart-title" class="text-2xl font-bold">
            {{ favoritesStore.favorites.length > 0 ? 'Избранное' : 'В избранном пусто' }}
          </h1>
          <span
            v-if="favoritesStore.favoritesItemCount > 0"
            key="cart-indicator"
            class="indicator-item badge badge-xs text-white [--badge-color:#fb2c36]"
          >
            {{ favoritesStore.favoritesItemCount }}
          </span>
        </transition-group>
      </div>
      <div class="flex h-max gap-1.5 rounded-xl bg-gray-100 p-2">
        <button @click="cardsGrid = false" :class="!cardsGrid ? 'rounded bg-[#c3c3c3] p-1' : ''">
          <img
            :src="
              !cardsGrid ? 'src/assets/img/list-type.svg' : 'src/assets/img/list-type-unFocus.svg'
            "
          />
        </button>
        <button @click="cardsGrid = true" :class="cardsGrid ? 'rounded bg-[#c3c3c3] p-1' : ''">
          <img
            :src="
              cardsGrid ? 'src/assets/img/grid-type.svg' : 'src/assets/img/grid-type-unFocus.svg'
            "
          />
        </button>
      </div>
    </div>

    <div v-if="favoritesStore.favorites.length > 0" class="min-h-screen w-full max-w-360">
      <transition-group
        name="list"
        tag="div"
        :class="cardsGrid ? 'grid max-w-360 grid-cols-4 gap-4' : 'flex w-full flex-col gap-2'"
      >
        <div
          v-for="favorites in filteredFavorites"
          :key="favorites.id"
          :class="
            cardsGrid
              ? 'overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-lg'
              : 'flex overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-lg'
          "
        >
          <div
            :class="
              cardsGrid
                ? 'relative size-90 overflow-hidden bg-gray-100'
                : 'relative size-32 overflow-hidden bg-gray-100'
            "
          >
            <figure class="hover-gallery h-full">
              <img
                v-for="(image, index) in favorites.images"
                :key="index"
                :src="image"
                alt="Image"
                :class="cardsGrid ? 'size-90' : 'size-32'"
              />
            </figure>

            <button
              v-if="favoritesStore.existingItem(favorites)"
              @click="favoritesStore.removeFromFavorites(favorites)"
              class="absolute right-3 bottom-3 rounded-full bg-white p-2 shadow-md transition-colors duration-200 hover:bg-red-50"
              title="Добавить в корзину"
            >
              <img :class="cardsGrid ? 'size-5' : 'size-3'" src="../assets/img/fav.svg" />
            </button>
            <button
              v-else
              @click="favoritesStore.addToFavorites(favorites)"
              class="absolute right-3 bottom-3 rounded-full bg-white p-2 shadow-md transition-colors duration-200 hover:bg-red-50"
              title="Добавить в корзину"
            >
              <img :class="cardsGrid ? 'size-5' : 'size-3'" src="../assets/img/unFav.svg" />
            </button>
          </div>

          <div :class="cardsGrid ? 'p-5' : 'flex w-full justify-between p-3'">
            <div>
              <div :class="cardsGrid ? 'flex items-start justify-between' : 'flex flex-col'">
                <div>
                  <h3 class="line-clamp-1 text-lg font-bold text-gray-800">{{ favorites.name }}</h3>
                  <p class="mt-1 text-sm text-gray-600">{{ favorites.origin }}</p>
                </div>

                <div class="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-3 w-3 text-yellow-400"
                    viewBox="0 0 19 19"
                    fill="currentColor"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                  <span class="ml-1 text-sm font-medium text-gray-700">{{ favorites.rating }}</span>
                </div>
              </div>

              <p
                :class="
                  cardsGrid
                    ? 'mt-3 line-clamp-2 h-10 text-sm text-gray-600'
                    : 'text-gray-60 mt-3 line-clamp-2 h-10 max-w-200 text-sm'
                "
              >
                {{ favorites.description }}
              </p>
            </div>

            <div
              :class="
                cardsGrid
                  ? 'mt-5 flex items-center justify-between'
                  : 'flex min-w-40 flex-col justify-between'
              "
            >
              <div>
                <div class="flex items-center">
                  <span class="text-xl font-bold text-gray-900"
                    >{{ formatPrice(favorites.price) }} ₽</span
                  >
                  <span
                    v-if="favorites.originalPrice"
                    class="ml-2 text-sm text-gray-500 line-through"
                    >{{ formatPrice(favorites.originalPrice) }} ₽</span
                  >
                </div>
                <div class="mt-1 text-xs text-gray-500">за {{ favorites.weight }}г</div>
              </div>

              <button
                v-if="!cartStore.existingItem(favorites)"
                @click="cartStore.addToCart(favorites)"
                :class="
                  cardsGrid
                    ? 'flex items-center rounded-lg bg-red-500 px-5 py-2.5 font-medium text-white transition-colors duration-200 hover:bg-red-600'
                    : 'flex h-10 w-35 items-center rounded-lg bg-red-500 px-5 py-2.5 font-medium text-white transition-colors duration-200 hover:bg-red-600'
                "
              >
                <p class="flex items-center justify-center gap-2">
                  <span class="text-2xl">+</span> В корзину
                </p>
              </button>
              <div
                v-else
                :class="
                  cardsGrid
                    ? 'flex min-h-13 items-center gap-8 rounded-lg bg-red-500 px-5 py-2.5 font-medium text-white'
                    : 'flex h-10 w-35 items-center justify-center gap-8 rounded-lg bg-red-500 px-3 py-2.5 font-medium text-white'
                "
              >
                <button @click="cartStore.decrementQuantity(favorites)" class="text-base">—</button>
                <input
                  :value="cartStore.createCartItemModel(favorites).value"
                  @input="onInputHandler($event, favorites)"
                  @blur="focusHandler($event, favorites)"
                  @keydown.enter="focusHandler($event, favorites)"
                  class="max-w-5 border-none outline-none"
                  type="text"
                />
                <button @click="cartStore.incrementQuantity(favorites)" class="text-xl">+</button>
              </div>
            </div>
          </div>
        </div>
      </transition-group>
    </div>
    <div v-else class="h-screen">
      <p class="text-lg text-gray-500">У вас пока нет избранных товаров</p>
    </div>
    <transition-group name="fade">
      <div v-if="cartStore.showNotification" class="fixed right-4 bottom-4 z-50">
        <div
          class="animate-fade-in-up flex items-center rounded-lg bg-red-500 px-5 py-3 text-white shadow-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="mr-2 h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>Товар добавлен в корзину!</span>
        </div>
      </div>
    </transition-group>
    <MyFooter />
  </div>
</template>

<script>
import { computed, ref } from 'vue'
import { teas as teaData } from '@/data/teaData'
import { useFavoritesStore } from '@/stores/favoritesStore'
import { useCartStore } from '@/stores/cartStore'

export default {
  setup() {
    const favoritesStore = useFavoritesStore()
    const cartStore = useCartStore()

    const cardsGrid = ref(true)

    const filteredFavorites = computed(() => {
      const favoriteIds = favoritesStore.favorites.map((fav) => fav.favId)
      return teaData.filter((tea) => favoriteIds.includes(tea.id))
    })

    const formatPrice = (price) => {
      return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    }

    const onInputHandler = (event, tea) => {
      const value = event.target.value
      const numValue = Number(value)

      if (isNaN(numValue) || (numValue < 1 && numValue <= 99)) {
        event.target.value = cartStore.createCartItemModel(tea).value
      }
    }

    const focusHandler = (event, tea) => {
      const value = Number(event.target.value)
      if (!isNaN(value)) {
        cartStore.createCartItemModel(tea).value = value
      } else {
        event.target.value = cartStore.createCartItemModel(tea).value
      }
    }

    return {
      formatPrice,
      onInputHandler,
      focusHandler,
      cartStore,
      cardsGrid,
      filteredFavorites,
      favoritesStore,
      teaData,
    }
  },
}
</script>
