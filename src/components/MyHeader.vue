<template>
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
    <form @submit.prevent="performSearch">
      <input
        class="h-8 w-120 rounded border border-gray-200 p-2 font-medium placeholder:text-sm placeholder:text-[#e6e6e6]"
        type="search"
        v-model="searchQuery"
        placeholder="чай хочешь?"
      />
    </form>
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
          v-show="cartStore.cartItemsCount > 0"
          class="indicator-item badge badge-xs text-white [--badge-color:#fb2c36]"
          >{{ cartStore.cartItemsCount }}</span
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
</template>

<script>
import { useCartStore } from '@/stores/cartStore'
import { useFavoritesStore } from '@/stores/favoritesStore'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const cartStore = useCartStore()
    const favoritesStore = useFavoritesStore()

    const router = useRouter()
    const searchQuery = ref('')

    const performSearch = () => {
      router.push({
        name: 'Catalog',
        query: { query: searchQuery.value },
      })
    }

    return {
      cartStore,
      favoritesStore,
      performSearch,
      searchQuery,
    }
  },
}
</script>
