import { Style, Stroke } from 'ol/style';

function subwayLinesStyle(feature) {

  const color = feature.get('colour');

  return new Style({
    stroke: new Stroke({
      color,
      width: 2,
    }),
  });
}

export default subwayLinesStyle;