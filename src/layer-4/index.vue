<template>
  <div class="layer-example" :style="{borderRadius: config.borderRadius + 'px', background: config.panelBgColor, borderColor: config.panelBorderColor, 'backdrop-filter': config.isFilter ?'blur(50px)': '' }">
      <Level v-bind="config"></Level>
  </div>
  
</template>
<script>

import Level from "./components/level.vue"

export default {
  name:"HelloSampleComponent",//帕斯卡命名法,该名称目前不会影响实例
  components:{Level},
  props: ['config','uri','instanceId'],
  data() {
    return {
    }
  },
  created() {},
  mounted(){},
  methods: {},
};
</script>
<style scoped>

.layer-example {
    font: optional;
    width: fit-content;
    border: 1px solid;
    border-color: transparent;
}

</style>
