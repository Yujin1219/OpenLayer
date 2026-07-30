import { Style, Stroke, Text, Fill } from 'ol/style';
import { getUid } from 'ol/util';

const colorCache = new Map(); // feature별로 한 번 정한 색을 계속 유지

function randomColor() {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}

function subwayLinesRandomStyle(feature) {
  const uid = getUid(feature);
  if (!colorCache.has(uid)) {
    colorCache.set(uid, randomColor());
  }

  return new Style({
    stroke: new Stroke({
      color: colorCache.get(uid),
      width: 2,
    }),
    text: new Text({
      text: feature.get('name'),
      fill: new Fill({ color: '#000' }),
      placement: 'line',
      offsetY: -8,
    }),
  });
}

export default subwayLinesRandomStyle;
