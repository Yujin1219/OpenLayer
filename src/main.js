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

const layers = {
  osm: new TileLayer({       // 타일 이미지로 구성된 배경 레이어 생성
    source: new OSM(),        // 타일 소스로 OpenStreetMap(OSM) 사용
  }),
  satellite: new TileLayer({  // 브이월드 위성영상 배경 레이어
    source: new XYZ({
      url: 'https://api.vworld.kr/req/wmts/1.0.0/90173D1E-EEFF-3350-964F-955C6FC31CFC/Satellite/{z}/{y}/{x}.jpeg',
    }),
    visible: false,  // 기본은 OSM만 보이게, 배경지도 선택 시에만 켜짐
  }),
  midnight: new TileLayer({  // 브이월드 midnight 배경 레이어
    source: new XYZ({
      url: 'https://api.vworld.kr/req/wmts/1.0.0/90173D1E-EEFF-3350-964F-955C6FC31CFC/midnight/{z}/{y}/{x}.png',
    }),
    visible: false,  // 기본은 OSM만 보이게, 배경지도 선택 시에만 켜짐
  }),
  hybrid: new TileLayer({  // 브이월드 라벨(도로/지명) 오버레이, 위성지도 위에 겹쳐서 씀
    source: new XYZ({
      url: 'https://api.vworld.kr/req/wmts/1.0.0/90173D1E-EEFF-3350-964F-955C6FC31CFC/Hybrid/{z}/{y}/{x}.png',
    }),
    visible: true,  // 기본은 꺼진 상태, 토글 버튼으로 켬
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