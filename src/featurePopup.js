import Overlay from 'ol/Overlay';

// XSS 방지용 - 속성값에 특수문자가 있어도 안전하게 이스케이프
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function initFeaturePopup(map, stationsSource) {
  const element = document.getElementById('feature-popup');
  const content = document.getElementById('feature-popup-content');
  const closer = document.getElementById('feature-popup-closer');

  // 지도 좌표에 붙어서 같이 움직이는 팝업(Overlay) 생성
  const popupOverlay = new Overlay({
    element,
    autoPan: { animation: { duration: 250 } }, // 팝업이 화면 밖으로 나가면 지도를 자동으로 살짝 이동
  });
  map.addOverlay(popupOverlay);

  // 닫기(×) 버튼 - 위치를 undefined로 만들면 OpenLayers가 알아서 숨겨줌
  closer.addEventListener('click', () => {
    popupOverlay.setPosition(undefined);
  });

  // 지도 클릭 시 그 위치의 역 정보를 서버에 물어봄
  map.on('click', (event) => {
    const view = map.getView();

    // 클릭 좌표 기준으로 WMS GetFeatureInfo 요청 URL을 자동으로 조립
    const url = stationsSource.getFeatureInfoUrl(
      event.coordinate, // 사용자가 클릭한 위치(좌표)
      view.getResolution(), // 현재 해상도
      view.getProjection(), // 좌표계
      { INFO_FORMAT: 'application/json' }
    );

    if (!url) {
      popupOverlay.setPosition(undefined);
      return;
    }

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        // 클릭한 자리에 역이 없으면 feature가 비어있음 -> 팝업 숨김
        if (!data.features || data.features.length === 0) {
          popupOverlay.setPosition(undefined);
          return;
        }

        // 속성값들을 key: value 한 줄씩으로 만들어서 팝업 내용 채움
        const properties = data.features[0].properties;
        content.innerHTML = Object.entries(properties)
          .map(([key, value]) => `<div><b>${escapeHtml(key)}</b>: ${escapeHtml(String(value ?? ''))}</div>`)
          .join('');

        // 팝업을 클릭한 지도 좌표 위치에 띄움
        popupOverlay.setPosition(event.coordinate);
      });
  });
}

export default initFeaturePopup;
