<template>
  <div class="gradient-legend" ref="legendPanel" :style="{width: !isContainerWidth ? panelWidth + 'px' : '240px'}">

    <!-- 图例标题 -->
    <div class="legend-header" v-show="title">
      <span class="legend-title">{{ title }}</span>
    </div>

    <!-- 渐变条 -->
    <div class="legend-container" :style="{'min-height': legendHeight + 'px'}">
      <!-- 渐变色条 -->
      <div class="gradient-bar" style=" background: rgba(255, 255, 255, 0.1)"></div>
      <div class="gradient-bar" :style="{ background: gradientStyle, height: `${100 - sliderPosition - sliderPositionTop}%`,bottom: `${sliderPosition}%` }"></div>

      <div class="scale-marks">
        <div v-for="(mark, index) in scaleSteps" :key="index" class="scale-mark">
          <span class="scale-value">{{ mark + unit }}</span>
        </div>
      </div>
      <!-- 新增 不展示 仅用于撑起高度-->
      <div class="scale-marks" style="position: relative; visibility: hidden;">
        <div v-for="(mark, index) in scaleSteps" :key="index" class="scale-mark">
          <span class="scale-value">{{ mark + unit }}</span>
        </div>
      </div>

      <!-- 下滑块 -->
      <div class="slider-container" v-show="isToDrag">
        <div class="slider-handle" v-if="['both', 'bottomToTop'].includes(sliderDirection)" :style="{ bottom: `${sliderPosition > 94 ? 95 : sliderPosition}%` }" @mousedown="startSliderDrag"
             @touchstart="startSliderDrag" data-position="bottomToTop" @mouseenter="clickType = 'bottomToTop'">
          <div class="handle-indicator" data-position="bottomToTop"></div>
        </div>
        <div class="slider-handle" v-if="['both', 'topToBottom'].includes(sliderDirection)" :style="{ top: `${sliderPositionTop}%` }" @mousedown="startSliderDrag"
             @touchstart="startSliderDrag"  @mouseenter="clickType = 'topToBottom'">
          <div class="handle-indicator" data-position="topToBottom"></div>
        </div>
      </div>

      <!-- 下滑块下方的灰色遮罩 -->
      <!-- <div class="gradient-mask" data-position="bottomToTop" :style="{ height: `calc(${sliderPosition}% - 5px)`, top: `calc(${100 - sliderPosition}% + 5px)` }"></div> -->
      <!-- 上滑块下方的灰色遮罩 -->
      <!-- <div class="gradient-mask" data-position="topToBottom" :style="{ height: `calc(${sliderPositionTop}% -5px)`, bottom: `calc(${100 - sliderPositionTop}% + 5px)` }"></div> -->
    </div>
  </div>
</template>

<script>


function alignDecimals (num1, num2) {
  // 检查参数是否为数字
  if (typeof num1 !== 'number' || typeof num2 !== 'number') {
    throw new Error('两个参数都必须是数字类型');
  }

  // 获取第二个数的小数位数
  const decimalPart2 = num2.toString().split('.')[1];
  const precision = decimalPart2 ? decimalPart2.length : 0;

  // 使用toFixed方法格式化第一个数
  return parseFloat(num1.toFixed(precision));
}
export default {
  name: 'GradientLegend',
  props: {
    // 图例标题
    title: {
      type: String,
      default: ''
    },
    isContainerWidth: {
      type: Boolean,
      default: false
    },
    legendHeight: {
      type: Number,
      default: 200
    },
    minValue: {
      type: Number,
      default: 1
    },
    maxValue: {
      type: Number,
      default: 10
    },
    panelWidth: {
      type: Number,
      default: 240
    },
    // 颜色数组，从底部到顶部
    colors: {
      type: Array,
      default: () => ['#0000FF', '#00FF00', '#FF0000']
    },
    // 刻度名称 从底部到顶部
    scaleSteps: {
      type: Array,
      default: () => []
    },
    // 值的单位
    unit: {
      type: String,
      default: ''
    },
    // 滑块是否拖拽
    isToDrag: {
      type: Boolean,
      default: false
    },
    sliderDirection: {
      type: String,
      default: 'bottomToTop'
    },
    indicatorPosition: {
      type: Number,
      default: 0
    },
    indicatorPositionTop: {
      type: Number,
      default: 10
    },
  },
  data () {
    return {
      filterValue: 0,
      filterValueTop: 0,
      isDragging: false,
      isSliderDragging: false,
      dragOffset: { x: 0, y: 0 },
      sliderStartY: 0,
      step: 0.1,
      scaleStep: 5,
      clickType: ''
    };
  },
  computed: {
    // 计算渐变样式
    gradientStyle () {
      // 确保颜色停止点按位置排序
      const stops = this.colors.map((color, index) => {
        const percent = (index / (this.colors.length - 1)) * 100;
        return `${color} ${percent}%`;
      }).join(', ');

      return `linear-gradient(to top, ${stops})`;
    },

    // 计算刻度标记
    scaleMarks () {
      const marks = [];
      const valueRange = this.maxValue - this.minValue;
      // 按照步长的间隔
      const stepCountByStep = (valueRange / this.step) + 1;
      // 计算刻度间隔
      const stepCount = Math.min(stepCountByStep, this.scaleSteps, 10); // 最多10个刻度
      const stepSize = valueRange / (stepCount - 1);
      // eslint-disable-next-line no-unused-vars
      const halfCount = stepCount / 2;

      for (let i = 0; i < stepCount; i++) {
        const value = alignDecimals(this.minValue + (stepSize * i), this.step);
        const position = (i / (stepCount - 1)) * 100;
        const showValue = value ? value + this.unit : value;
        marks.push({
          value,
          showValue,
          position: position,
          offsetY: i === stepCount - 1 ? 100 : 0
        });
      }

      return marks;
    },

    // 计算滑块位置（百分比）
    sliderPosition () {
      const percentage = (this.filterValue - this.minValue) / (this.maxValue - this.minValue) * 100;
      return Math.max(0, Math.min(100, percentage));
    },
    sliderPositionTop() {
      const percentage = (this.filterValueTop - this.minValue) / (this.maxValue - this.minValue) * 100;
      return Math.max(0, Math.min(100, percentage));
    },
  },
  mounted () {
    this.$nextTick(() => {
    if(this.isToDrag) {
      const indicatorPositionTop = this.indicatorPosition < this.indicatorPositionTop ? this.maxValue - this.indicatorPositionTop : this.maxValue - 1 - this.indicatorPosition;
      this.filterValue = this.indicatorPosition < this.minValue ? this.minValue : this.indicatorPosition > this.maxValue ? this.maxValue :this.indicatorPosition;
      this.filterValueTop = indicatorPositionTop < this.minValue ? this.minValue : indicatorPositionTop > this.maxValue ? this.maxValue : indicatorPositionTop;
    }});
    // 添加全局鼠标事件监听
    document.addEventListener('mousemove', this.onDrag);
    document.addEventListener('mouseup', this.stopDrag);
    document.addEventListener('touchmove', this.onDrag, { passive: false });
    document.addEventListener('touchend', this.stopDrag);
  },
  beforeDestroy () {
    // 移除全局事件监听
    document.removeEventListener('mousemove', this.onDrag);
    document.removeEventListener('mouseup', this.stopDrag);
    document.removeEventListener('touchmove', this.onDrag);
    document.removeEventListener('touchend', this.stopDrag);
  },
  methods: {
    // 切换图例可见性
    toggleVisibility () {
      this.visible = !this.visible;
      this.$emit('visibility-change', this.visible);
    },
    // 重置滑块到最小值
    resetSlider () {
      if(this.isToDrag) {
      const indicatorPositionTop = this.indicatorPosition < this.indicatorPositionTop ? this.maxValue - this.indicatorPositionTop : this.maxValue - 1 - this.indicatorPosition;
      this.filterValue = this.indicatorPosition < this.minValue ? this.minValue : this.indicatorPosition > this.maxValue ? this.maxValue :this.indicatorPosition;
      this.filterValueTop = indicatorPositionTop < this.minValue ? this.minValue : indicatorPositionTop > this.maxValue ? this.maxValue : indicatorPositionTop;
      this.$emit('filter-change', this.filterValue, this.maxValue - this.filterValueTop);
    }},

    addToUISortManager(){
      THING.App.current.trigger('ADD_LEGEND_TO_UI', {el: this.$el})
    },

    removeFromUISortManager(){
      THING.App.current.trigger('UPDATE_LEGEND_TO_UI', {el: this.$el})
    },
    // 开始拖动图例面板
    startDrag (event) {
      // 如果是从滑块开始的拖动，则不处理
      if (event.target.closest('.slider-handle')) {
        return;
      }

      this.isDragging = true;

      // 获取鼠标/触摸起始位置
      let clientX, clientY;
      if (event.type === 'mousedown') {
        clientX = event.clientX;
        clientY = event.clientY;
      } else if (event.type === 'touchstart') {
        clientX = event.touches[0].clientX;
        clientY = event.touches[0].clientY;
      }

      this.dragOffset = {
        x: clientX - this.position.x,
        y: clientY - this.position.y
      };

      event.preventDefault();
    },

    // 开始拖动滑块
    startSliderDrag (event) {
      this.isSliderDragging = true;
      this.updateSliderPosition(event);

      event.stopPropagation();
      event.preventDefault();
    },

    // 拖动过程
    onDrag (event) {
      // 处理图例面板拖动
      if (this.isDragging) {
        let clientX, clientY;
        if (event.type === 'mousemove') {
          clientX = event.clientX;
          clientY = event.clientY;
        } else if (event.type === 'touchmove') {
          clientX = event.touches[0].clientX;
          clientY = event.touches[0].clientY;
        }

        this.position = {
          x: clientX - this.dragOffset.x,
          y: clientY - this.dragOffset.y
        };

        // 确保图例不会被拖出视口
        const legendPanel = this.$refs.legendPanel;
        if (legendPanel) {
          const maxX = window.innerWidth - legendPanel.offsetWidth;
          const maxY = window.innerHeight - legendPanel.offsetHeight;

          this.position.x = Math.max(0, Math.min(this.position.x, maxX));
          this.position.y = Math.max(0, Math.min(this.position.y, maxY));
        }

        // 通知位置变化
        this.$emit('position-change', this.position);
      }

      // 处理滑块拖动
      if (this.isSliderDragging) {
        this.updateSliderPosition(event);
      }

      if (this.isDragging || this.isSliderDragging) {
        event.preventDefault();
      }
    },

    // 停止拖动
    stopDrag () {
      this.isDragging = false;
      this.isSliderDragging = false;
    },

    // 更新滑块位置
    updateSliderPosition (event) {
      const container = this.$refs.legendPanel.querySelector('.gradient-bar');
      if (!container) return;

      const rect = container.getBoundingClientRect();

      let clientY;
      if (event.type.startsWith('mouse')) {
        clientY = event.clientY;
      } else {
        clientY = event.touches[0].clientY;
      }

      // 计算相对位置（从底部开始）
      const relativeY = rect.bottom - clientY;
      const percentage = Math.max(0, Math.min(1, relativeY / rect.height));
      // if (['both', 'bottomToTop'].includes(this.sliderDirection) && (this.sliderDirection == 'bottomToTop' || event.target?.dataset.position == 'bottomToTop')) {
      if (this.clickType == 'bottomToTop') { 
      // 计算对应值
        this.filterValue = alignDecimals(Math.round((this.minValue + percentage * (this.maxValue - this.minValue)) / this.step) * this.step, this.step);
      }
      // if (['both', 'topToBottom'].includes(this.sliderDirection) && (this.sliderDirection == 'topToBottom' || event.target?.dataset.position == 'topToBottom')) {
    if (this.clickType == 'topToBottom') { 
        this.filterValueTop = alignDecimals(Math.round((this.maxValue - percentage * (this.maxValue - this.minValue)) / this.step) * this.step, this.step);
      }


      // 发出事件通知父组件值变化
      this.$emit('filter-change', this.filterValue, this.maxValue - this.filterValueTop);
    }
  }
};
</script>

<style scoped>
.gradient-legend {
  position: static;
  width: 240px;
  box-sizing: border-box;
  /* 增加宽度，为刻度值提供更多空间 */
  /* background: rgba(50, 50, 50, 0.85); */
  border-radius: 4px;
  padding: 20px 20px 20px 25px;
  color: white;
  font-family: Arial, sans-serif;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  user-select: none;
  display: flex;
  flex-direction: column;
}

.drag-handle {
  width: 100%;
  height: 10px;
  background-color: rgba(80, 80, 80, 0.5);
  border-radius: 2px;
  margin-bottom: 5px;
  position: relative;
  cursor: move;
}

.drag-handle:before {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 2px;
  background-color: rgba(200, 200, 200, 0.7);
  border-radius: 1px;
}

.legend-header {
  display: block;
  margin-bottom: 25px;
}

.legend-unit {
  display: flex;
  justify-content: center;
  margin-bottom: 8px;
  font-size: 10px;
  color: #ccc;
}

.legend-title {
  font-family: Noto Sans SC;
  font-size: 25px;
  font-weight: 400;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.legend-toggle {
  cursor: pointer;
  font-size: 11px;
  color: #aaa;
  padding-left: 5px;
}

.legend-toggle:hover {
  color: white;
}

.legend-container {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  height: fit-content;
}

.gradient-bar {
  position: absolute;
  left: 0;
  width: 10px;
  height: 100%;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  z-index: 1;
}

.gradient-mask {
  position: absolute;
  left: 0;
  width: 10px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  z-index: 2;
  pointer-events: auto;
  cursor: pointer;
}

.scale-marks {
  position: absolute;
  left: 32px;
  height: fit-content;
  min-height: calc(100% + 10px);
  width: 60px;
  display: flex;
  flex-direction: column-reverse;
  justify-content: space-between;
  /* 增加宽度，为刻度值提供更多空间 */
}

.scale-mark {
  /* position: absolute;
  width: 100%; */
  display: flex;
  align-items: center;
}

/* .scale-mark::before {
  content: '';
  width: 4px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.7);
  margin-right: 4px;
} */

.scale-value {
  color: rgba(255, 255, 255, 1);
  font-family: Noto Sans SC;
  font-size: 20px;
  font-weight: 400;
  white-space: nowrap;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.7);
  margin-left: 2px;
  /* 增加左侧间距 */
}

.slider-container {
  position: absolute;
  left: 0;
  height: calc(100% - 10px);
  width: 30px;
  cursor: pointer;
  /* pointer-events: none; */
  z-index: 3;
}

/* .slider-container:hover .slider-handle {
  visibility: visible;
} */

.slider-handle {
  position: absolute;
  left: -3px;
  transform: translateY(0);
  width: 16px;
  height: 1px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  pointer-events: auto;
  z-index: 10;
  /* visibility: hidden; */
}

.handle-indicator {
  width: 10px;
  height: 10px;
  background: transparent;
  border: 3px solid rgba(255, 255, 255, 1);
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}

/* .slider-handle::before {
  content: '';
  position: absolute;
  left: -8px;
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-right: 8px solid white;
} */
</style>
