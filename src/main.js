import GeoJSON from 'ol/format/GeoJSON';
import './style.css';
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import OSM from 'ol/source/OSM';
import VectorSource from 'ol/source/Vector';
import {bbox as bboxStrategy} from 'ol/loadingstrategy';
import { TileWMS } from 'ol/source';

import subwayLinesLayer from './layers/subwayLinesLayer.js';
import subwayStationsSource from './layers/subwayStationsLayer.js';

const map = new Map({
  target: 'map',          // 지도를 렌더링할 DOM 요소의 id ("map")
  layers: [
    new TileLayer({       // 타일 이미지로 구성된 배경 레이어 생성
      source: new OSM(),   // 타일 소스로 OpenStreetMap(OSM) 사용
    }),
    subwayLinesLayer,
    subwayStationsSource
  ],
  view: new View({
    projection : 'EPSG:4326', // 재투영
    center: [126.9780, 37.5665], // 중심 좌표(서울)
    zoom:11 // 초기 줌 레벨 (숫자가 클수록 더 확대됨)
  })
});

