<template>
  <div class="legent-component" :style="{width: !isContainerWidth ? panelWidth + 'px' : '240px'}">
    <div class="legend-header" v-show="title">
      <span class="legend-title">{{ title }}</span>
    </div>
    <div class="legend-item">
      <div class="legend-item-level" :style="{'height': resultList.length*28 + 'px'}">
        <div class="legend-item-level-line" :style="{'height': agentLevel*100/resultList.length + '%'}"></div>
      </div>
      <div class="legend-item-container">
       <div v-for="(item, index) in resultList" :key="index" class="legend-item_content">
         <div class="legend-item_name" :class="{'active': agentLevel >= index+1}"> {{ item }} </div>
       </div>
       <!-- <div class="legend-item_line" v-show="item.showBorder" :style="{background: panelBorderColor}"></div> -->
      </div>
    </div >
  </div>
</template>
<script>

export default {
  name:"LegentComponent",
  props: {
    resultList : Array,
    level: Number,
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
      agentLevel: this.level
    }
  },
  created() {},
  mounted(){
    this.agentLevel = this.level || 0
    const that = this
    THING.App.current.on('UPDATE_LEVEL_TO_UI', (data)=> {
      that.agentLevel = data.level || 0
    }, 'UpdateLevel')
  },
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
    flex-direction: row;
    align-items: center;
    gap: 10px;
    height: fit-content;
}
.legend-item-level {
  width: 5px;
  height: 100%;
  background: rgba(255, 255,255,.4);
  border-radius: 5px;
  display: flex;
  align-items: flex-end;
}
.legend-item-level-line {
  width: 100%;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 5px;
}
.legend-item-container .active {
  color: rgba(255, 255, 255, 0.8);
}
.legend-item-container {
  display: flex;
  flex-direction: column-reverse;
  flex: 1;
  gap: 3px
}
.legend-item_content {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}
.legend-item_name{
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-left: 20px;
  color: rgba(255, 255,255,.4);
  font-family: Noto Sans SC;
  font-size: 20px;
  font-weight: 400;
}
</style>
