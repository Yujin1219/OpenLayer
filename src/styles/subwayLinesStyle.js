import { Style, Stroke, Text, Fill } from 'ol/style';

function subwayLinesStyle(feature) {

  const color = feature.get('colour');

  return new Style({

    stroke: new Stroke({
      color,
      width: 2,
    }),

    text: new Text({
        text: feature.get('name'),
        fill: new Fill({ color: '#000' }),
        placement: 'line', // 선따라
        offsetY: -8, //위쪽으로 8px 이동
    })
  });
}

export default subwayLinesStyle;