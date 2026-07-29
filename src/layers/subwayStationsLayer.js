import TileLayer from "ol/layer/Tile";
import { TileWMS } from "ol/source";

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