<template>
  <title>EMPIRE TEA - Каталог</title>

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

              <div class="mt-4 flex items-center justify-center gap-6">
                <div class="flex h-max gap-1.5 rounded-xl bg-gray-100 p-2">
                  <button
                    @click="cardsGrid = false"
                    :class="!cardsGrid ? 'rounded bg-[#c3c3c3] p-1' : ''"
                  >
                    <img
                      :src="
                        !cardsGrid
                          ? 'src/assets/img/list-type.svg'
                          : 'src/assets/img/list-type-unFocus.svg'
                      "
                    />
                  </button>
                  <button
                    @click="cardsGrid = true"
                    :class="cardsGrid ? 'rounded bg-[#c3c3c3] p-1' : ''"
                  >
                    <img
                      :src="
                        cardsGrid
                          ? 'src/assets/img/grid-type.svg'
                          : 'src/assets/img/grid-type-unFocus.svg'
                      "
                    />
                  </button>
                </div>
                <div>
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
            </div>

            <div v-if="filteredTeas.length > 0">
              <transition-group
                name="list"
                tag="div"
                :class="cardsGrid ? 'grid grid-cols-3 gap-4' : 'flex w-full flex-col gap-4'"
              >
                <div
                  v-for="tea in filteredTeas"
                  :key="tea.id"
                  :class="
                    cardsGrid
                      ? 'w-90 overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-lg'
                      : 'flex h-32 flex-row rounded-2xl'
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
                        v-for="(image, index) in tea.images"
                        :key="index"
                        :src="image"
                        alt="Image"
                        :class="cardsGrid ? 'size-90' : 'size-32'"
                      />
                    </figure>

                    <button
                      v-if="favoritesStore.existingItem(tea)"
                      @click="favoritesStore.removeFromFavorites(tea)"
                      class="absolute right-3 bottom-3 rounded-full bg-white p-2 shadow-md transition-colors duration-200 hover:bg-red-50"
                      title="Добавить в корзину"
                    >
                      <img :class="cardsGrid ? 'size-5' : 'size-3'" src="../assets/img/fav.svg" />
                    </button>
                    <button
                      v-else
                      @click="favoritesStore.addToFavorites(tea)"
                      class="absolute right-3 bottom-3 rounded-full bg-white p-2 shadow-md transition-colors duration-200 hover:bg-red-50"
                      title="Добавить в корзину"
                    >
                      <img :class="cardsGrid ? 'size-5' : 'size-3'" src="../assets/img/unFav.svg" />
                    </button>
                  </div>

                  <div :class="cardsGrid ? 'p-5' : 'flex w-full justify-between p-3'">
                    <div>
                      <div
                        :class="cardsGrid ? 'flex items-start justify-between' : 'flex flex-col'"
                      >
                        <div>
                          <h3 class="line-clamp-1 text-lg font-bold text-gray-800">
                            {{ tea.name }}
                          </h3>
                          <p class="mt-1 text-sm text-gray-600">{{ tea.origin }}</p>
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
                          <span class="ml-1 text-sm font-medium text-gray-700">{{
                            tea.rating
                          }}</span>
                        </div>
                      </div>

                      <p
                        :class="
                          cardsGrid
                            ? 'mt-3 line-clamp-2 h-10 text-sm text-gray-600'
                            : 'text-gray-60 mt-3 line-clamp-2 h-10 max-w-200 text-sm'
                        "
                      >
                        {{ tea.description }}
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
                        v-if="!cartStore.existingItem(tea)"
                        @click="cartStore.addToCart(tea)"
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
                        <button @click="cartStore.decrementQuantity(tea)" class="text-base">
                          —
                        </button>
                        <input
                          :value="cartStore.createCartItemModel(tea).value"
                          @input="onInputHandler($event, tea)"
                          @blur="focusHandler($event, tea)"
                          @keydown.enter="focusHandler($event, tea)"
                          class="max-w-5 border-none outline-none"
                          type="text"
                        />
                        <button @click="cartStore.incrementQuantity(tea)" class="text-xl">+</button>
                      </div>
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
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { teas as teaData, teaTypes } from '@/data/teaData'
import { useCartStore } from '@/stores/cartStore'
import { useFavoritesStore } from '@/stores/favoritesStore'

export default {
  setup() {
    const teas = ref([])
    const route = useRoute()

    const searchQuery = ref('')
    const selectedTypes = ref([])
    const selectedCountries = ref([])
    const priceRange = ref([0, 5000])
    const sortBy = ref('default')
    const cardsGrid = ref(true)

    const cartStore = useCartStore()
    const favoritesStore = useFavoritesStore()

    const loadTeaData = () => {
      teas.value = teaData
    }

    const updateLocalQueryFromRoute = () => {
      console.log('ROUTE', route.query)
      searchQuery.value = route.query.query || ''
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

    onMounted(() => {
      loadTeaData()
      updateLocalQueryFromRoute()
    })

    watch(
      () => route.query,
      (newQuery) => {
        searchQuery.value = newQuery.query || ''
      },
    )

    return {
      teas,
      searchQuery,
      selectedTypes,
      selectedCountries,
      priceRange,
      sortBy,
      teaTypes,
      filteredTeas,
      favoritesStore,
      cartStore,
      cardsGrid,
      resetFilters,
      formatPrice,
      onInputHandler,
      focusHandler,
    }
  },
}
</script>
