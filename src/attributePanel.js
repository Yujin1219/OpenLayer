const SEARCH_PROPERTIES = ['name', 'name_en', '역사명', '호선']; // 검색용

let elements = null;
let sources = null;
let currentSourceKey = null;
let currentFilter = '';

function initAttributePanel(sourcesByKey) {
  sources = sourcesByKey;

  elements = {
    select: document.getElementById('attribute-layer-select'),
    input: document.getElementById('attribute-filter-input'),
    list: document.getElementById('attribute-results'),
    count: document.getElementById('attribute-result-count'),
  };

  currentSourceKey = elements.select.value;

  elements.select.addEventListener('change', () => {
    currentSourceKey = elements.select.value;
    currentFilter = '';
    elements.input.value = '';
    render();
  });

  elements.input.addEventListener('input', (event) => {
    currentFilter = event.target.value.trim().toLowerCase();
    render();
  });

  // 각 source마다 로딩이 끝날 때 리스너를 걸어두되, 지금 선택된 source일 때만 다시 그림
  Object.entries(sources).forEach(([key, source]) => {
    source.on('featuresloadend', () => {
      if (key === currentSourceKey) {
        render();
      }
    });
  });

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
  const source = sources[currentSourceKey];
  const allFeatures = source.getFeatures();
  const matched = allFeatures.filter(matchesFilter);

  elements.count.textContent = currentFilter
    ? `${matched.length} / ${allFeatures.length}건`
    : `${allFeatures.length}건`;

  if (allFeatures.length === 0) {
    elements.list.innerHTML =
      '<p class="attribute-empty">지도를 이동하면 표시됩니다.</p>';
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
  const geometryType = feature.getGeometry().getType().toLowerCase(); //도형 종류 :getGeometry
  const properties = feature.getProperties();
  delete properties.geometry; // 지오메트리 자체 삭제

  const title = properties.name || properties.역사명 || '(이름 없음)';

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
