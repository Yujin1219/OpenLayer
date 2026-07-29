import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import subwayLinesStyle from '../styles/subwayLinesStyle';

// 지하철 노선 wfs 데이터 받아오기 (bbox 없이 한 번에 전체를 받아옴)
const subwayLinesSource = new VectorSource();


// getFeature 오퍼레이션 사용
fetch(
  'http://localhost:3004/MapPrimeServer/map/wfs?' +
    'service=WFS&version=1.1.0&request=GetFeature&' +
    'typeName=chap2-workspace:seoul_subway_lines&' +
    'outputFormat=application/json&' +
    'srsName=EPSG:4326'
)
  // response json 문자열 -> json 객체로 변환
  .then((response) => response.json())

  // Json 객체 -> openlayers feature 로 변환
  .then((geojson) => {
    const features = new GeoJSON().readFeatures(geojson, {
      featureProjection: 'EPSG:4326',
    });

    // 변환된 feature를 vectorsource에 추가
    subwayLinesSource.addFeatures(features);

    // feature 로딩 완료 이벤트
    subwayLinesSource.dispatchEvent('featuresloadend');
  });

// 지하철 노선 레이어 생성
const subwayLinesLayer = new VectorLayer({
  source: subwayLinesSource,
  style: subwayLinesStyle,
});

export default subwayLinesLayer;
