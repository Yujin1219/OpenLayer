import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';

// 지도에는 안 올리고, 속성 검색 패널 전용으로만 쓰는 WFS 데이터 소스
const subwayStationsFeaturesSource = new VectorSource();

fetch(
  'http://localhost:3004/MapPrimeServer/map/wfs?' +
    'service=WFS&version=1.1.0&request=GetFeature&' +
    'typeName=chap2-workspace:seoul_subway_stations&' +
    'outputFormat=application/json&' +
    'srsName=EPSG:4326'
)
  .then((response) => response.json())
  .then((geojson) => {
    const features = new GeoJSON().readFeatures(geojson, {
      featureProjection: 'EPSG:4326',
    });
    subwayStationsFeaturesSource.addFeatures(features);
    subwayStationsFeaturesSource.dispatchEvent('featuresloadend');
  });

export default subwayStationsFeaturesSource;
