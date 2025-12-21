<template>
   <NavbarTop />
    <MidSobre/>
    <RodaFooter/>
</template>


<script>
  import NavbarTop from '@/components/NavbarTop.vue';
  import MidSobre from '@/components/MidSobre.vue';
  import RodaFooter from '@/components/RodaFooter.vue';
export default {
  name: 'SobreView',
  components:{
    NavbarTop,
    MidSobre,
    RodaFooter

  }
}
</script>
