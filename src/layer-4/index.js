import LayerPlugin from "@thingjs-x/xplugin-core/dist/plugin/layer/LayerPlugin";
import IndexVue from './index.vue'

export default class extends LayerPlugin {

    constructor() {
        super(IndexVue); //UI 载入入口
        // super();
    }
    onActivate(widget, layer) {
        console.error(widget, layer)
        widget?.$children[0].addToUISortManager()
	}

};