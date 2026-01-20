<template>
  <title>EMPIRE TEA - Корзина ({{ cartStore.cartItemCount }})</title>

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

    <div class="mb-4 flex w-350 justify-start">
      <div class="indicator">
        <transition-group name="fade">
          <h1 key="cart-title" class="text-2xl font-bold">
            {{ allUserCart.length > 0 ? 'Корзина' : 'Корзина пуста' }}
          </h1>
          <span
            v-if="cartStore.cartItemCount > 0"
            key="cart-indicator"
            class="indicator-item badge badge-xs text-white [--badge-color:#fb2c36]"
          >
            {{ cartStore.cartItemCount }}
          </span>
        </transition-group>
      </div>
    </div>
    <transition-group name="list">
      <div v-if="allUserCart.length > 0">
        <div class="flex min-h-screen w-350 flex-row justify-between">
          <div class="w-217">
            <div class="flex rounded-xl px-8 py-3 shadow-sm">
              <div class="mr-auto flex items-center">
                <input
                  type="checkbox"
                  v-model="selectAll"
                  class="checkbox checkbox-xs rounded-sm border-red-500 bg-white checked:border-red-50 checked:bg-red-500 checked:text-white"
                />
                <span class="ml-2">Выбрать все</span>
              </div>
              <div class="flex">
                <button class="rounded-4xl p-2 hover:bg-gray-100" @click="removeSelectedItems()">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="h-5 w-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div class="mt-4 w-full">
              <div
                class="mb-4 flex flex-col items-center justify-between rounded-xl bg-white p-4 shadow-sm transition-[height] duration-700 ease-in-out"
              >
                <transition-group class="w-full" name="list" tag="div">
                  <div
                    v-for="(tea, index) in allUserCart"
                    :key="tea.id"
                    class="flex justify-between bg-white p-4"
                  >
                    <div class="flex flex-row">
                      <input
                        type="checkbox"
                        v-model="selectedItems[index].isChecked"
                        id="checkbox"
                        class="checkbox checkbox-xs m-auto rounded-sm border-red-500 bg-white checked:border-red-50 checked:bg-red-500 checked:text-white"
                      />

                      <div class="mr-4 size-19">
                        <img
                          :src="tea.images[0]"
                          alt="Товар"
                          class="h-full w-full rounded-md object-cover"
                        />
                      </div>

                      <div class="min-w-0 flex-1">
                        <h3 class="line-clamp-2 text-sm font-medium text-gray-800">
                          {{ tea.name }}
                        </h3>
                        <p class="mt-1 text-xs text-gray-500">за {{ tea.weight }}г</p>
                        <div class="mt-2 flex items-center space-x-2">
                          <span class="text-lg font-bold text-green-600">{{ tea.price }} ₽</span>
                          <span v-if="tea.originalPrice" class="text-xs text-gray-500 line-through">
                            {{ tea.originalPrice }} ₽
                          </span>
                        </div>
                      </div>
                    </div>

                    <div class="ml-4 flex items-center space-x-2">
                      <button
                        @click="cartStore.decrementQuantity(tea)"
                        class="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 transition-colors hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span class="w-8 text-center text-sm font-medium">{{
                        cartStore.getQuantity(tea)
                      }}</span>
                      <button
                        @click="
                          (cartStore.incrementQuantity(tea),
                          console.log('totalItemsCount', totalItemsCount))
                        "
                        class="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 transition-colors hover:bg-gray-100"
                      >
                        +
                      </button>

                      <!-- Кнопки: сердце, корзина, купить -->
                      <div class="ml-4 flex items-center space-x-2">
                        <button
                          @click="cartStore.addToFavorite(tea)"
                          class="rounded-full p-1.5 transition-colors hover:bg-red-50"
                          title="Добавить в избранное"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-5 w-5 text-red-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="2"
                              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                            />
                          </svg>
                        </button>

                        <button
                          @click="cartStore.removeFromCart(tea)"
                          class="rounded-full p-2 transition-colors hover:bg-gray-100"
                          title="Удалить из корзины"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="h-5 w-5"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </transition-group>
              </div>
            </div>
          </div>

          <div class="sticky top-4 h-fit rounded-xl bg-white p-4 shadow-sm">
            <button
              @click="
                (orderStore.addToOrders(selectedIds, totalPriceWithDisc), removeSelectedItems())
              "
              class="mb-3 w-full rounded-xl bg-red-500 py-3 font-medium text-white"
            >
              Перейти к оформлению
            </button>

            <p class="mb-6 text-xs text-gray-500">
              Доступные способы и время доставки можно выбрать при оформлении заказа
            </p>

            <div class="mb-6">
              <div class="mb-3 flex items-center justify-between">
                <h3 class="font-bold">Ваша корзина</h3>
                <span class="text-sm text-gray-500"
                  >{{ totalItemsCount }} товар • {{ totalOrderWeight }} гр</span
                >
              </div>

              <!-- Сумма товаров -->
              <div class="mb-2 flex justify-between">
                <span>Товары ({{ totalItemsCount }})</span>
                <span>{{ totalPriceWithDisc }}</span>
              </div>

              <!-- Скидка -->
              <div class="mb-2 flex justify-between">
                <span class="flex items-center"> Скидка </span>
                <span class="text-red-500">- {{ totalPrice - totalPriceWithDisc }} ₽</span>
              </div>

              <!-- Итоговая сумма -->
              <div class="mt-4 flex justify-between pb-2 font-bold">
                <span>ИТОГО</span>
                <div class="text-right">
                  <div class="border-b border-gray-200 font-bold text-[#16a34a]">
                    {{ totalPriceWithDisc }} ₽
                  </div>
                  <div class="text-sm text-gray-400 line-through">{{ totalPrice }} ₽</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="h-screen">
        <p class="text-lg text-gray-500">У вас пока нет товаров в корзине</p>
      </div>
    </transition-group>
    <MyFooter />
  </div>
</template>

<script>
import { ref, computed, onMounted, watch } from 'vue'
import { useCartStore, useFavoritesStore, useOrderStore } from '@/App.vue'
import { teas as teaData } from '@/data/teaData'

export default {
  setup() {
    const cartStore = useCartStore()
    const favoritesStore = useFavoritesStore()
    const orderStore = useOrderStore()

    const cart = cartStore.cart
    const selectedItems = ref([])
    const selectAll = ref(true)
    const selectedIds = ref([])

    const updateSelectedItems = (isChecked = true) => {
      selectedItems.value = []

      console.log('CART: ', cart)

      cart.forEach((cartItem, index) => {
        selectedItems.value.push({
          selectId: index,
          isChecked: isChecked,
          cart: cartItem,
          tea: teaData[cartItem.teaId - 1],
        })
      })
    }

    watch(
      () => selectedItems.value,
      () => {
        const allChecked =
          selectedItems.value.length > 0 && selectedItems.value.every((item) => item.isChecked)
        selectAll.value = allChecked

        console.log('SELECTED ITEMS: ', selectedItems.value)

        selectedIds.value = selectedItems.value
          .filter((item) => item.isChecked)
          .map((item) => ({
            teaId: item.cart.teaId,
            quantity: item.cart.quantity,
          }))

        console.log('SELECTED IDS: ', selectedIds.value)
      },
      { deep: true },
    )

    watch(
      () => selectAll.value,
      (newValue) => {
        if (selectedItems.value.length > 0) {
          selectedItems.value.forEach((item) => {
            item.isChecked = newValue
          })
        }
      },
      { immediate: true },
    )

    watch(
      () => cart,
      () => {
        updateSelectedItems()
      },
      { deep: true },
    )

    const allUserCart = computed(() => {
      return selectedItems.value.map((item) => item.tea)
    })

    const totalItemsCount = computed(() => {
      return selectedItems.value
        .filter((item) => item.isChecked)
        .reduce((total, item) => total + item.cart.quantity, 0)
    })

    const totalPrice = computed(() => {
      return selectedItems.value
        .filter((item) => item.isChecked)
        .reduce((total, item) => total + item.tea.originalPrice * item.cart.quantity, 0)
    })

    const totalPriceWithDisc = computed(() => {
      return selectedItems.value
        .filter((item) => item.isChecked)
        .reduce((total, item) => total + item.tea.price * item.cart.quantity, 0)
    })

    const totalOrderWeight = computed(() => {
      return selectedItems.value
        .filter((item) => item.isChecked)
        .reduce((total, item) => total + item.tea.weight * item.cart.quantity, 0)
    })

    function removeSelectedItems() {
      selectedItems.value.forEach((item) => {
        if (item.isChecked) {
          cartStore.removeFromCart(item.tea)
        }
      })
    }

    onMounted(() => {
      updateSelectedItems()
    })

    return {
      selectAll,
      selectedItems,
      selectedIds,
      totalItemsCount,
      favoritesStore,
      removeSelectedItems,
      totalPrice,
      totalPriceWithDisc,
      totalOrderWeight,
      allUserCart,
      cartStore,
      orderStore,
    }
  },
}
</script>
