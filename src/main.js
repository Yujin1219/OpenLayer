import './style.css';
import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import XYZ from 'ol/source/XYZ';
import boundaryLayer from './layers/boundaryLayer.js';
import subwayLinesLayer from './layers/subwayLinesLayer.js';
import subwayStationsLayer from './layers/subwayStationsLayer.js';
import subwayStationsFeaturesSource from './layers/subwayStationsFeaturesSource.js';
import boundaryFeaturesSource from './layers/boundaryFeaturesSource.js';
import initAttributePanel from './attributePanel.js';
import initFeaturePopup from './featurePopup.js';
import subwayLinesStyle from './styles/subwayLinesStyle.js';
import subwayLinesRandomStyle from './styles/subwayLinesRandomStyle.js';

const layers = {
  osm: new TileLayer({  
    source: new OSM(),    
  }),
  satellite: new TileLayer({
    source: new XYZ({
      url: 'https://api.vworld.kr/req/wmts/1.0.0/90173D1E-EEFF-3350-964F-955C6FC31CFC/Satellite/{z}/{y}/{x}.jpeg',
    }),
    visible: false, 
  }),
  midnight: new TileLayer({ 
    source: new XYZ({
      url: 'https://api.vworld.kr/req/wmts/1.0.0/90173D1E-EEFF-3350-964F-955C6FC31CFC/midnight/{z}/{y}/{x}.png',
    }),
    visible: false,
  }),
  hybrid: new TileLayer({  
    source: new XYZ({
      url: 'https://api.vworld.kr/req/wmts/1.0.0/90173D1E-EEFF-3350-964F-955C6FC31CFC/Hybrid/{z}/{y}/{x}.png',
    }),
    visible: true,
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

// 배경지도 선택 (한 번에 하나만 보이게)
const BASEMAP_KEYS = ['osm', 'satellite', 'midnight']; // 나중에 배경지도 추가하면 여기에 키만 추가
document.getElementById('basemap-select').addEventListener('change', (event) => {
  const selected = event.target.value;
  BASEMAP_KEYS.forEach((key) => layers[key].setVisible(key === selected));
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

// 지도 클릭 시 역 정보 팝업
initFeaturePopup(map, subwayStationsLayer.getSource());

// 노선 색 랜덤 변경 체크박스
document.getElementById('random-color-checkbox').addEventListener('change', (event) => {
  subwayLinesLayer.setStyle(event.target.checked ? subwayLinesRandomStyle : subwayLinesStyle);
});