<template>
  <title>EMPIRE TEA - Каталог</title>

  <div class="flex min-w-auto flex-col items-center">
    <div role="alert" class="alert alert-error">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>Error! Task failed successfully.</span>
    </div>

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

    <div class="min-h-screen min-w-full">
      <div class="container mx-auto px-4 py-8">
        <div class="flex flex-row gap-6">
          <aside class="md:w -1/4">
            <div class="sticky top-13 rounded-xl bg-white p-5 shadow-md">
              <div class="mb-6 flex items-center justify-between md:hidden">
                <h2 class="text-lg font-bold text-gray-800">Фильтры</h2>
                <button class="rounded-lg bg-gray-100 p-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div class="mb-6">
                <label class="mb-2 block text-sm font-medium text-gray-700">Поиск чая</label>
                <div class="relative">
                  <input
                    type="text"
                    v-model="searchQuery"
                    placeholder="Название чая..."
                    class="w-full rounded-lg border border-[#f0f0f0] py-2 pr-4 pl-10 placeholder:text-[#e6e6e6] focus:border-red-500"
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="absolute top-2.5 left-3 h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>

              <div class="mb-6">
                <h3 class="mb-3 text-sm font-medium text-gray-700">Тип чая</h3>
                <div class="space-y-2">
                  <label v-for="type in teaTypes" :key="type.id" class="flex items-center">
                    <input
                      type="checkbox"
                      :value="type.id"
                      v-model="selectedTypes"
                      class="checkbox checkbox-xs rounded-sm border-red-500 bg-white checked:border-red-50 checked:bg-red-500 checked:text-white"
                    />
                    <span class="ml-2 text-sm text-gray-700">{{ type.name }}</span>
                    <span class="ml-auto text-xs text-gray-500">{{ type.count }}</span>
                  </label>
                </div>
              </div>

              <div class="mb-6 flex flex-col gap-3.5">
                <h3 class="text-sm font-medium text-gray-700">Цена, ₽</h3>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">{{ priceRange[0] }} ₽</span>
                  <span class="text-sm text-gray-600">{{ priceRange[1] }} ₽</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="50"
                  v-model="priceRange[0]"
                  class="range range-sm w-full cursor-pointer text-red-300 [--range-bg:#f5f5f5] [--range-fill:0] [--range-thumb:red]"
                />
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="50"
                  v-model="priceRange[1]"
                  class="range range-sm w-full cursor-pointer text-red-300 [--range-bg:#f5f5f5] [--range-fill:0] [--range-thumb:red]"
                />
              </div>

              <button
                @click="resetFilters"
                class="w-full rounded-lg bg-[#f5f5f5] py-2.5 text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-red-500 hover:text-white"
              >
                Сбросить фильтры
              </button>
            </div>
          </aside>

          <main class="md:w-3/4">
            <div class="mb-6 flex flex-col items-start justify-between md:flex-row md:items-center">
              <div>
                <h2 class="text-2xl font-bold text-gray-800">Каталог чая</h2>
                <p class="mt-1 text-gray-600">
                  Показано {{ filteredTeas.length }} из {{ teas.length }} товаров
                </p>
              </div>

              <div class="mt-4 md:mt-0">
                <label class="mr-2 text-sm font-medium text-gray-700">Сортировка:</label>
                <select v-model="sortBy" class="select bg-white">
                  <option class="hover:bg-red-500 hover:text-white" value="default">
                    По умолчанию
                  </option>
                  <option class="hover:bg-red-500 hover:text-white" value="price_asc">
                    Цена: по возрастанию
                  </option>
                  <option class="hover:bg-red-500 hover:text-white" value="price_desc">
                    Цена: по убыванию
                  </option>
                  <option class="hover:bg-red-500 hover:text-white" value="name_asc">
                    Название: А-Я
                  </option>
                  <option class="hover:bg-red-500 hover:text-white" value="name_desc">
                    Название: Я-А
                  </option>
                  <option class="hover:bg-red-500 hover:text-white" value="rating">
                    По рейтингу
                  </option>
                </select>
              </div>
            </div>

            <div v-if="filteredTeas.length > 0">
              <transition-group name="list" tag="div" class="grid grid-cols-3 gap-4">
                <div
                  v-for="tea in filteredTeas"
                  :key="tea.id"
                  class="overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-lg"
                >
                  <div class="relative h-90 overflow-hidden bg-gray-100">
                    <figure class="hover-gallery max-h-90">
                      <img
                        v-for="(image, index) in tea.images"
                        :key="index"
                        :src="image"
                        alt="Image"
                      />
                    </figure>

                    <button
                      @click="favoritesStore.addToFavorites(tea)"
                      class="absolute right-3 bottom-3 rounded-full bg-white p-2 shadow-md transition-colors duration-200 hover:bg-red-50"
                      title="Добавить в корзину"
                    >
                      <img
                        class="size-4.5"
                        :src="
                          favoritesStore.favorites.find((item, index) => {
                            return item.favId === tea.id
                          })
                            ? 'src/assets/img/fav.svg'
                            : 'src/assets/img/unFav.svg'
                        "
                      />
                    </button>
                  </div>

                  <div class="p-5">
                    <div class="flex items-start justify-between">
                      <div>
                        <h3 class="line-clamp-1 text-lg font-bold text-gray-800">{{ tea.name }}</h3>
                        <p class="mt-1 text-sm text-gray-600">{{ tea.origin }}</p>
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
                        <span class="ml-1 text-sm font-medium text-gray-700">{{ tea.rating }}</span>
                      </div>
                    </div>

                    <p class="mt-3 line-clamp-2 h-10 text-sm text-gray-600">
                      {{ tea.description }}
                    </p>

                    <div class="mt-5 flex items-center justify-between">
                      <div>
                        <div class="flex items-center">
                          <span class="text-xl font-bold text-gray-900"
                            >{{ formatPrice(tea.price) }} ₽</span
                          >
                          <span
                            v-if="tea.originalPrice"
                            class="ml-2 text-sm text-gray-500 line-through"
                            >{{ formatPrice(tea.originalPrice) }} ₽</span
                          >
                        </div>
                        <div class="mt-1 text-xs text-gray-500">за {{ tea.weight }}г</div>
                      </div>

                      <button
                        @click="cartStore.addToCart(tea)"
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

            <div v-else class="rounded-xl bg-white p-12 text-center shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="mx-auto h-16 w-16 text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1"
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 class="mt-4 text-xl font-medium text-gray-700">Чай не найден</h3>
              <p class="mt-2 text-gray-500">Попробуйте изменить параметры фильтрации</p>
              <button
                @click="resetFilters"
                class="mt-6 rounded-lg bg-red-500 px-6 py-2.5 font-medium text-white transition-colors duration-200 hover:bg-red-600"
              >
                Сбросить фильтры
              </button>
            </div>
          </main>
        </div>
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
    </div>
    <MyFooter />
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { teas as teaData, teaTypes } from '@/data/teaData'
import { useCartStore, useFavoritesStore } from '@/App.vue'

export default {
  setup() {
    const teas = ref([])

    const searchQuery = ref('')
    const selectedTypes = ref([])
    const selectedCountries = ref([])
    const priceRange = ref([0, 5000])
    const sortBy = ref('default')
    const teaTypesData = ref(teaTypes)

    const cartStore = useCartStore()
    const favoritesStore = useFavoritesStore()

    const loadTeaData = () => {
      teas.value = teaData
    }

    const filteredTeas = computed(() => {
      let result = teas.value

      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        result = result.filter(
          (tea) =>
            tea.name.toLowerCase().includes(query) || tea.description.toLowerCase().includes(query),
        )
      }

      if (selectedTypes.value.length > 0) {
        result = result.filter((tea) => selectedTypes.value.includes(tea.type))
      }

      result = result.filter(
        (tea) => tea.price >= priceRange.value[0] && tea.price <= priceRange.value[1],
      )

      // Сортировка
      if (sortBy.value !== 'default') {
        result = [...result].sort((a, b) => {
          switch (sortBy.value) {
            case 'price_asc':
              return a.price - b.price
            case 'price_desc':
              return b.price - a.price
            case 'name_asc':
              return a.name.localeCompare(b.name)
            case 'name_desc':
              return b.name.localeCompare(a.name)
            case 'rating':
              return b.rating - a.rating
            default:
              return 0
          }
        })
      }

      return result
    })

    const resetFilters = () => {
      searchQuery.value = ''
      selectedTypes.value = []
      selectedCountries.value = []
      priceRange.value = [0, 5000]
      sortBy.value = 'default'
    }

    const formatPrice = (price) => {
      return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    }

    onMounted(() => {
      loadTeaData()
    })

    return {
      teas,
      searchQuery,
      selectedTypes,
      selectedCountries,
      priceRange,
      sortBy,
      teaTypes: teaTypesData,
      filteredTeas,
      favoritesStore,
      cartStore,
      resetFilters,
      formatPrice,
    }
  },
}
</script>
