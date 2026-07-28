import './style.css'
import 'ol/ol.css'
import Map from 'ol/Map.js'
import View from 'ol/View.js'
import TileLayer from 'ol/layer/Tile.js'
import OSM from 'ol/source/OSM.js'
import { fromLonLat } from 'ol/proj.js'

document.querySelector('#app').innerHTML = `
  <div id="map"></div>
`

new Map({
  target: 'map',
  layers: [
    new TileLayer({
      source: new OSM(),
    }),
  ],
  view: new View({
    center: fromLonLat([126.9780, 37.5665]), // 서울
    zoom: 11,
  }),
})
