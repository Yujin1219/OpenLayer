import TileLayer from 'ol/layer/Tile';
import WMTS from 'ol/source/WMTS';
import WMTSTileGrid from 'ol/tilegrid/WMTS';
import { get as getProjection } from 'ol/proj';
import { getTopLeft, getWidth } from 'ol/extent';

// EPSG:4326(위경도) 좌표계 정보를 가져옴 - GoogleCRS84Quad가 이 좌표계 기준이라서 필요
const projection = getProjection('EPSG:4326');
const projectionExtent = projection.getExtent(); // 현재 좌표계 전체 범위

const matrixIds = [];   // 줌 레벨별 TileMatrix 식별자 (예: 'GoogleCRS84Quad_0', '_1', ...)
const resolutions = []; // 줌 레벨별 해상도

// 레벨 0에서 타일 1개가 담당하는 범위(도 단위) / 타일 픽셀 크기(256)
const size = getWidth(projectionExtent) / 256;

//0~18까지, 레벨이 올라갈 때마다 해상도를 절반씩 줄여가며 계산
for (let z = 0; z <= 18; z++) {
  matrixIds[z] = 'GoogleCRS84Quad_' + z;
  resolutions[z] = size / Math.pow(2, z);
}

// 서초구 행정경계 WMTS 타일을 요청하는 source
const boundarySource = new WMTS({
  url: 'http://localhost:3004/MapPrimeServer/map/wmts',

  // 필수 
  layer: 'chap2-workspace:seoul_admin_boundary', 
  matrixSet: 'GoogleCRS84Quad',                
  format: 'image/png',
  style: '', // 서버 기본 스타일(빈 값)
  tileGrid: new WMTSTileGrid({
    origin: getTopLeft(projectionExtent), // 타일 격자의 시작 좌표(왼쪽 위)
    resolutions: resolutions,  // 위에서 계산한 줌 레벨별 해상도
    matrixIds: matrixIds // 위에서 만든 줌 레벨별 식별자
  })
});

// source를 Layer로 감싸서 지도에 올릴 수 있게 만듦
const boundaryLayer = new TileLayer({
  source: boundarySource
});

export default boundaryLayer;
