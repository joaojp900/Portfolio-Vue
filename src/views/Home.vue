<template>
  <NavbarTop />
  <MidSite />
  <SobreMy />
  <MyPortf />
  <RodaFooter />
</template>

<script>
import NavbarTop from '../components/NavbarTop.vue'
import MidSite from '../components/MidSite.vue'
import SobreMy from '../components/SobreMy.vue'
import MyPortf from '../components/MyPortf.vue'
import RodaFooter from '../components/RodaFooter.vue'

export default {
  name: 'HomeView',
  components: {
    NavbarTop,
    MidSite,
    SobreMy,
    MyPortf,
    RodaFooter
  }
}
</script>

