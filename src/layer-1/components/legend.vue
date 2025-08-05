<template>
  <div class="legent-component" :style="{width: !isContainerWidth ? panelWidth + 'px' : '240px'}">
    <div class="legend-header" v-show="title">
      <span class="legend-title">{{ title }}</span>
    </div>
     <div v-for="(item, index) in resultList" :key="index" class="legend-item">
      <div class="legend-item_content">
        <template v-if="item.linkage == 'color'">
          <div class="legend-item_icon" :style="{ background: item.colorType }"></div>
        </template>
         <template v-if="item.linkage == 'img'">
          <img :src="item.imageType.previewImg" alt="" :width="item.imgWidth + 'px'" :height="item.imgHeight + 'px'">
        </template>
        <template v-if="item.linkage == 'other'">
          <div class="item_other"> {{ item.otherType }} </div>
        </template>
        <div class="legend-item_name"> {{ item.name }} </div>
      </div>
      <div class="legend-item_line" v-show="item.showBorder" :style="{background: panelBorderColor}"></div>
     </div>
  </div>
</template>
<script>

export default {
  name:"LegentComponent",
  props: {
    resultList : Array,
    panelWidth: Number,
    panelBorderColor: String,
    title: String,
    isContainerWidth: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
    }
  },
  created() {},
  mounted(){},
  methods: {
    addToUISortManager(){
      THING.App.current.trigger('ADD_LEGEND_TO_UI', {el: this.$el})
    },
  },
};
</script>
<style scoped>
.legend-header {
  display: block;
  margin: 10px 0 20px 25px;
}
.legend-item_line{
  width: calc(100% + 20px);
  height: 0px;
  margin: 15px 0 8px -10px;
  border: 0.5px solid transparent;
}
.legend-title {
  color: rgba(255, 255, 255, 1);
  font-family: Noto Sans SC;
  font-size: 25px;
  font-weight: 400;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.legent-component{
    position: static;
    width: 240px;
    border-radius: 4px;
    padding: 10px 0px;
    color: white;
    font-family: Arial, sans-serif;
    z-index: 1000;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
    user-select: none;
    display: flex;
    flex-direction: column;
}
.legend-item{
    width: calc(100% - 35px);
    padding: 5px 10px 5px 25px;
    display: flex;
    flex-direction: column;
}
.legend-item_content {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}
.legend-item_icon{
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
.legend-item_other{
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 600;
  max-width: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.legend-item_name{
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-left: 20px;
  color: rgba(255, 255, 255, 1);
  font-family: Noto Sans SC;
  font-size: 20px;
  font-weight: 200;
}
</style>
