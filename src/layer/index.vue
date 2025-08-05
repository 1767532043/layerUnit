<template>
  <div class="layer-example" v-show="isShow" :style="{ borderRadius: config.borderRadius + 'px',background: config.panelBgColor, borderColor: config.panelBorderColor, 'backdrop-filter': config.isFilter ?'blur(50px)': '' }">
      <GradientLegend v-bind="config"  @filter-change="handleLegendFilterChange"></GradientLegend>   
  </div>
  
</template>
<script>

import GradientLegend from "./components/GradientLegend.vue"

export default {
  name:"HelloSampleComponent",//帕斯卡命名法,该名称目前不会影响实例
  components:{GradientLegend},
  props: ['config','uri','instanceId'], 
  data() {
    return {
      str: "Welcome to the crazy ThingJS-X universe",
      isShow: false
    }
  },
  created() {},
  mounted(){},
  methods: {
    /**
     * 处理图例过滤值变化
     * @param {Number} value 过滤值
     */
    handleLegendFilterChange(value, topValue) {
      this.$emit('legend-filter-change', value, topValue);
    },
  },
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
