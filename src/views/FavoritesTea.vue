<template>
  <title>EMPIRE TEA - Избранное ({{ favoritesStore.favorites.length }})</title>
  <div class="flex min-w-auto flex-col items-center">
    <a href="/"
      ><img
        class="fixed left-21 w-25 cursor-pointer"
        src="../assets/img/icon-empire-tea.svg"
        alt="dragon"
    /></a>
    <img class="fixed right-21 w-25" src="../assets/img/chinese-lamp.svg" />
    <header class="mt-6 mb-7 flex h-20 w-auto items-center justify-center gap-8">
      <a href="/catalog" class="font-medium hover:cursor-pointer">Каталог</a>
      <a href="/" class="font-medium hover:cursor-pointer">О нас</a>
      <input
        class="h-8 w-120 rounded border border-gray-200 p-2 font-medium placeholder:text-sm placeholder:text-[#e6e6e6]"
        type="search"
        name=""
        id=""
        placeholder="чай хочешь?"
      />
      <a href="/lastOrders" class="font-medium hover:cursor-pointer">Заказы</a>
      <div class="indicator">
        <a href="/favorites" class="font-medium hover:cursor-pointer">Избранное</a>
        <transition name="fade">
          <span
            v-if="favoritesStore.favorites.length > 0"
            class="indicator-item badge badge-xs text-white [--badge-color:#fb2c36]"
            >{{ favoritesStore.favorites.length }}</span
          >
        </transition>
      </div>
      <div class="indicator">
        <a href="/cart" class="font-medium hover:cursor-pointer">Корзина</a>
        <transition name="fade">
          <span
            v-if="cartStore.cartItemCount > 0"
            class="indicator-item badge badge-xs text-white [--badge-color:#fb2c36]"
            >{{ cartStore.cartItemCount }}</span
          >
        </transition>
      </div>

      <button class="avatar">
        <div class="w-12 rounded-full">
          <img
            class="hover:cursor-pointer"
            onclick="login_btn.showModal()"
            src="../assets/img/user-circle.svg"
          />
        </div>
      </button>

      <dialog id="login_btn" class="modal backdrop-blur-xs">
        <fieldset class="modal-box fieldset rounded-box h-78 w-xl border bg-white p-4">
          <form method="dialog">
            <button class="btn btn-sm btn-circle btn-ghost absolute top-2 right-2 font-medium">
              ✕
            </button>
          </form>
          <p class="mb-5 text-base font-medium">Авторизация</p>

          <label class="label font-medium">Email</label>
          <input
            type="email"
            class="input input-neutral w-auto bg-white font-medium"
            placeholder="Email"
          />

          <label class="label font-medium">Пароль</label>
          <input
            type="password"
            class="input input-neutral w-auto bg-white font-medium"
            placeholder="Password"
          />

          <button class="btn btn-neutral mt-7 font-medium text-white">Login</button>
        </fieldset>
      </dialog>
    </header>

    <div class="mb-4 flex w-360 justify-start">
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
    </div>

    <div v-if="favoritesStore.favorites.length > 0" class="min-h-screen">
      <transition-group name="list" tag="div" class="grid max-w-360 grid-cols-4 gap-4">
        <div
          v-for="favorites in filteredFavorites"
          :key="favorites.favId"
          class="overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-lg"
        >
          <div class="relative flex h-85 items-center overflow-hidden bg-gray-100">
            <figure class="hover-gallery max-h-90">
              <img
                v-for="(image, index) in favorites.images"
                :key="index"
                :src="image"
                alt="Image"
              />
            </figure>

            <button
              v-if="
                favoritesStore.favorites.find((item, index) => {
                  return item.favId === favorites.id
                })
              "
              @click="favoritesStore.removeFromFavorites(favorites)"
              class="absolute right-3 bottom-3 rounded-full bg-white p-2 shadow-md transition-colors duration-200 hover:bg-red-50"
              title="Добавить в корзину"
            >
              <img class="size-4.5" src="../assets/img/fav.svg" />
            </button>
            <button
              v-else
              @click="favoritesStore.addToFavorites(favorites)"
              class="absolute right-3 bottom-3 rounded-full bg-white p-2 shadow-md transition-colors duration-200 hover:bg-red-50"
              title="Добавить в корзину"
            >
              <img class="size-4.5" src="../assets/img/unFav.svg" />
            </button>
          </div>

          <div class="p-5">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="line-clamp-1 text-lg font-bold text-gray-800">{{ favorites.name }}</h3>
                <p class="mt-1 text-sm text-gray-600">{{ favorites.origin }}</p>
              </div>

              <div class="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
                <span class="ml-1 text-sm font-medium text-gray-700">{{ favorites.rating }}</span>
              </div>
            </div>

            <p class="mt-3 line-clamp-2 h-10 text-sm text-gray-600">
              {{ favorites.description }}
            </p>

            <div class="mt-5 flex items-center justify-between">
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
                @click="cartStore.addToCart(favorites)"
                class="flex items-center rounded-lg bg-red-500 px-5 py-2.5 font-medium text-white transition-colors duration-200 hover:bg-red-600"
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
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                <span>В корзину</span>
              </button>
            </div>
          </div>
        </div>
      </transition-group>
    </div>
    <div v-else class="h-screen">
      <p class="text-lg text-gray-500">У вас пока нет избранных товаров</p>
    </div>
    <MyFooter />
  </div>
</template>

<script>
import { computed } from 'vue'
import { teas as teaData } from '@/data/teaData'
import { useFavoritesStore, useCartStore } from '@/App.vue'

export default {
  setup() {
    const favoritesStore = useFavoritesStore()
    const cartStore = useCartStore()
    const filteredFavorites = computed(() => {
      const favoriteIds = favoritesStore.favorites.map((fav) => fav.favId)
      return teaData.filter((tea) => favoriteIds.includes(tea.id))
    })

    const formatPrice = (price) => {
      return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    }

    return {
      formatPrice,
      cartStore,
      filteredFavorites,
      favoritesStore,
      teaData,
    }
  },
}
</script>
