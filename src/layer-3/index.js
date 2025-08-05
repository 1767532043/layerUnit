import LayerPlugin from "@thingjs-x/xplugin-core/dist/plugin/layer/LayerPlugin";
import IndexVue from './index.vue'

export default class extends LayerPlugin {
    #pluginMap;
    constructor() {
        super(IndexVue); //UI 载入入口
        this.#pluginMap = {};
        // super();
    }
    onActivate(widget, layer) {
       widget?.$children[0].addToUISortManager();
        // if (widget && widget.$children && widget.$children[0]) {
        //     widget.$children[0].filterValue = widget.$children[0].minValue;
        // }
        const that = this;

        layer = uinv.layerManager.layer.curButtons.find((item) => item.id === layer.name)
        this.#pluginMap[layer.uuid] = {};
        widget?.$on('legend-filter-change', (value) => {
            that.triggerOtherPlugin(layer, value)
        });
	}
    triggerOtherPlugin(layer, value) {
        const bb = uinv.layerManager.selRootPluginLib.getConfig(
            THING.App.current.level.current,
            layer.uuid,
            false
        );
        let pp = this.#pluginMap[layer.uuid]?.pp
        if(!pp) {
            const pluginObj = bb.plugins.find((e) => e.name === this.config.pluginName);
            if (!pluginObj) {
                uinv.log.error(`没有配置名称为的[ ${this.config.pluginName} ]插件`)
                return
            }
        
            pp = THINGX.Plugin.getPluginSetWithType("layer").getPluginWithUuid(pluginObj.uuid);
            this.#pluginMap[layer.uuid] = {
                pp
            }
        }
        const intgerface = this.config.pluginInterface || 'triggerValueChange'
        pp._content.code[intgerface](value)
    }

};