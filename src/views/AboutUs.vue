<template>
  <title>EMPIRE TEA - О нас</title>

  <div class="relative flex flex-col items-center">
    <a href="/"
      ><img
        class="absolute left-21 w-25 cursor-pointer"
        src="../assets/img/icon-empire-tea.svg"
        alt="dragon"
    /></a>
    <img class="absolute right-21 max-w-25 min-w-10" src="../assets/img/chinese-lamp.svg" />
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

    <div class="about-us-1 relative mt-42 flex h-screen w-[67%] justify-between">
      <img
        class="animate-wiggle absolute top-57 left-130 w-14"
        src="../assets/img/coffee-cup.svg"
      />
      <h5 class="mb-5 flex max-w-md text-9xl leading-30 font-semibold">
        Наше наследие в каждои чашке
      </h5>
      <p class="max-w-2xl text-xl font-medium">
        <span class="bg-red-500 p-1 font-['Afacad'] text-white">EMPIRE TEA</span> — это не просто
        чайная компания. Это хранитель многовековых традиций и пионер безупречного качества. Сегодня
        мы — синоним элитного чая для тех, кто ценит подлинный вкус и глубину ритуала. Наша
        репутация построена на трёх незыблемых принципах: исключительное происхождение сырья,
        мастерство сбора и бережная обработка, которая раскрывает душу каждого чайного листа. Мы
        тщательно выстраиваем прямые отношения с плантациями, минуя посредников, чтобы гарантировать
        свежесть, чистоту и этичность происхождения нашего чая. Выбирая EMPIRE TEA, вы выбираете
        историю, воплощённую в аромате.
      </p>
    </div>

    <div class="filters absolute inset-0 z-[-1]"></div>
  </div>
  <MyFooter />
</template>

<script>
import { useCartStore, useFavoritesStore } from '@/App.vue'
export default {
  setup() {
    const favoritesStore = useFavoritesStore()
    const cartStore = useCartStore()
    return {
      favoritesStore,
      cartStore,
    }
  },
}
</script>
