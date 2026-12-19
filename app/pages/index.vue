<template>
  <div>
    <h1>Master Coda</h1>
    <p class="my-2 sm:text-justify">
      Jmenuji se Alois Sečkár, živí (a&nbsp;baví) mě programování a&nbsp; věci, které jsem se přitom naučil,
      si nechci nechávat jen pro sebe.
    </p>
    <p class="my-2 mb-6 sm:text-justify">
      Na tomto blogu naleznete články o&nbsp;nejrůznějších IT tématech. Snad mé texty někomu pomohou. Budu rád
      i&nbsp;za zpětnou vazbu. Pokud v&nbsp;nich uvidíte chybu nebo znáte způsob, jak danou věc řešit lépe, napište
      mi na <a href="mailto:alois-seckar@gmail.com">alois-seckar@gmail.com</a>. Vždycky je kam se zlepšovat.
    </p>
    <NavigationArticleListContent
      title="Co nového na master-coda.cz?"
      dscr="Moje články vydané na tomto blogu:"
      :articles="recentArticles"
    />
    <h2>Novinky ze světa IT</h2>
    <p>
      Nejnovější články o&nbsp;Nuxtu, Javě, AI a&nbsp;zajímavých IT tématech najdete v&nbsp;těchto mých přehledech (anglicky):
    </p>
    <ul class="list-disc articleList marker:text-coda-purple!">
      <li v-for="digest in digests" :key="digest.url">
        <NuxtLink :to="digest.url" noprefetch>
          {{ digest.title }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
usePageMeta(CODA_PAGE_META)

const store = useArticleLinkStore()
await store.fetchArticles()
const recentArticles = computed(() => store.getRecent())

const digests = [
  { title: 'Nuxt News', url: 'https://alois-seckar.cz/digest-nuxt' },
  { title: 'Java News', url: 'https://alois-seckar.cz/digest-java' },
  { title: 'AI News', url: 'https://alois-seckar.cz/digest-ai' },
  { title: 'IT Digest', url: 'https://alois-seckar.cz/digest-it' },
]
</script>
