<template>
  <title>EMPIRE TEA - О нас</title>

  <div class="relative flex flex-col items-center">
    <MyHeader />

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
import { useCartStore } from '@/stores/cartStore'
import { useFavoritesStore } from '@/stores/favoritesStore'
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
