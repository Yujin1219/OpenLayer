const SEARCH_PROPERTIES = ['name', 'name_en']; // 검색용

let elements = null;
let source = null;
let currentFilter = '';

function initAttributePanel(layer) {
  elements = {
    input: document.getElementById('attribute-filter-input'),
    list: document.getElementById('attribute-results'),
    count: document.getElementById('attribute-result-count'),
  };

  source = layer.getSource();

  elements.input.addEventListener('input', (event) => {
    currentFilter = event.target.value.trim().toLowerCase();
    render();
  });

  // 지도를 이동/확대할 때마다 bbox 전략으로 새로 불러오는 feature에 맞춰 다시 렌더링
  source.on('featuresloadend', render);

  render();
}

//검색어 필터링
function matchesFilter(feature) {
  if (!currentFilter) return true;
  return SEARCH_PROPERTIES.some((key) => {
    const value = feature.get(key);
    return typeof value === 'string' && value.toLowerCase().includes(currentFilter);
  });
}

function render() {
  const allFeatures = source.getFeatures();
  const matched = allFeatures.filter(matchesFilter); 

  elements.count.textContent = currentFilter
    ? `${matched.length} / ${allFeatures.length}건`
    : `${allFeatures.length}건`;

  if (allFeatures.length === 0) {
    elements.list.innerHTML =
      '<p class="attribute-empty">지도를 이동하면 노선이 표시됩니다.</p>';
    return;
  }

  if (matched.length === 0) {
    elements.list.innerHTML = '<p class="attribute-empty">일치하는 결과가 없습니다.</p>';
    return;
  }

  elements.list.innerHTML = matched.map(featureToCardHtml).join('');
}

//카드
function featureToCardHtml(feature) {
  const geometryType = feature.getGeometry().getType().toLowerCase();
  const properties = feature.getProperties();
  delete properties.geometry; // 지오메트리 자체 삭제
  console.log(properties)
  const title = properties.name || '(이름 없음)';

  const rows = Object.entries(properties)
    .map(
      ([key, value]) => `
        <div class="attribute-row">
          <span class="attribute-key">${escapeHtml(key)}</span>
          <span class="attribute-value">${escapeHtml(String(value ?? ''))}</span>
        </div>`
    )
    .join('');

  return `
    <div class="attribute-card">
      <div class="attribute-card-header">
        <h4 class="attribute-title">${escapeHtml(title)}</h4>
        <span class="attribute-badge">${escapeHtml(geometryType)}</span>
      </div>
      ${rows}
    </div>`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

export default initAttributePanel;
