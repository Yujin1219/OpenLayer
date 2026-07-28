import GeoJSON from 'ol/format/GeoJSON';
import './style.css';
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import OSM from 'ol/source/OSM';
import VectorSource from 'ol/source/Vector';
import {bbox as bboxStrategy} from 'ol/loadingstrategy';

const map = new Map({
  target: 'map',          // 지도를 렌더링할 DOM 요소의 id ("map")
  layers: [
    new TileLayer({       // 타일 이미지로 구성된 배경 레이어 생성
      source: new OSM()   // 타일 소스로 OpenStreetMap(OSM) 사용
    })
  ],
  view: new View({
    projection : 'EPSG:4326', // 재투영
    center: [126.9780, 37.5665], // 중심 좌표(서울)
    zoom:11 // 초기 줌 레벨 (숫자가 클수록 더 확대됨)
  })
});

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

// 지하철 노선 레이어 추가
const subwayLinesLayer = new VectorLayer({
  source: subwayLinesSource
});

map.addLayer(subwayLinesLayer);

