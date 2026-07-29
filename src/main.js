import './style.css';
import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import boundaryLayer from './layers/boundaryLayer.js';
import subwayLinesLayer from './layers/subwayLinesLayer.js';
import subwayStationsLayer from './layers/subwayStationsLayer.js';
import subwayStationsFeaturesSource from './layers/subwayStationsFeaturesSource.js';
import boundaryFeaturesSource from './layers/boundaryFeaturesSource.js';
import initAttributePanel from './attributePanel.js';

const layers = {
  osm: new TileLayer({       // 타일 이미지로 구성된 배경 레이어 생성
    source: new OSM(),        // 타일 소스로 OpenStreetMap(OSM) 사용
  }),
  subwayLines: subwayLinesLayer,
  subwayStations: subwayStationsLayer,
  boundary: boundaryLayer,
};

const map = new Map({
  target: 'map',          // 지도를 렌더링할 DOM 요소의 id ("map")
  layers: Object.values(layers),
  view: new View({
    projection: 'EPSG:4326', // 재투영
    center: [126.9780, 37.5665], // 중심 좌표(서울)
    zoom: 11 // 초기 줌 레벨 (숫자가 클수록 더 확대됨)
  })
});


// 탭 클릭 시 해당 탭만 active로 만들고, 그에 맞는 섹션만 보이게
document.querySelectorAll('.panel-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.panel-tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.panel-section').forEach((s) => s.classList.remove('active'));

    tab.classList.add('active');
    document.querySelector(`.panel-section[data-section="${tab.dataset.tab}"]`).classList.add('active');
  });
});

//레이어 추가 삭제
document.querySelectorAll('#control-panel .layer-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const isActive = button.classList.toggle('active');
    const layer = layers[button.dataset.layer];
    if (isActive) {
      map.addLayer(layer);
    } else {
      map.removeLayer(layer);
    }
  });
});

// 속성 검색 패널
initAttributePanel({
  subwayLines: subwayLinesLayer.getSource(),
  subwayStations: subwayStationsFeaturesSource,
  boundary: boundaryFeaturesSource,
});