import TileLayer from "ol/layer/Tile";
import { TileWMS } from "ol/source";


// TileWMS 생성
// OpenLayers 가 자동으로 bbox 계산
const subwayStationsSource = new TileWMS({

    url: 'http://localhost:3004/MapPrimeServer/map/wms', 
    params: {
        LAYERS : 'chap2-workspace:seoul_subway_stations', 
        VERSION : '1.1.0',
        FORMAT: 'image/png', 
    }
});


const subwayStationsLayer = new TileLayer({
    source: subwayStationsSource
});

export default subwayStationsLayer;