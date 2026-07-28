import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import {bbox as bboxStrategy} from 'ol/loadingstrategy';
import subwayLinesStyle from '../styles/subwayLinesStyle';


// 지하철 노선 wfs 데이터 받아오기
const subwayLinesSource = new VectorSource({
  format: new GeoJSON(),
  url: function(extent) {
    return 'http://localhost:3004/MapPrimeServer/map/wfs?' +
      'service=WFS&version=1.1.0&request=GetFeature&' +
      'typeName=chap2-workspace:seoul_subway_lines&' +
      'outputFormat=application/json&' +
      'srsName=EPSG:4326&' + //생략가능 - 기본 좌표계가 4326
      'bbox=' + extent.join(',');
  },
  strategy: bboxStrategy
});

// 지하철 노선 레이어 생성
const subwayLinesLayer = new VectorLayer({
  source: subwayLinesSource,
  style: subwayLinesStyle,
});

export default subwayLinesLayer;
