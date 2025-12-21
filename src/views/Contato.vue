<template>
  <NavbarTop />

  <MidContato/>  

  <RodaFooter/>
</template>

<script>
   
import NavbarTop from '../components/NavbarTop.vue'
 import MidContato from '@/components/MidContato.vue';
 import RodaFooter from '@/components/RodaFooter.vue';
 

export default {
  name: 'ContatoSection',
  components:{
   NavbarTop,
  MidContato,
  RodaFooter
     
  
  }
}
</script>
