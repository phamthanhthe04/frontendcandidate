/**
 * Tìm kiếm và render ứng viên - UI LAYER
 * @param {string} keyword - Từ khóa tìm kiếm
 */
function searchCandidates(keyword) {
  console.log('🔍 Tìm kiếm với keyword:', keyword);

  const tbody = document.getElementById('candidates-table-body');
  if (!tbody) {
    console.error('❌ Không tìm thấy tbody');
    return;
  }

  //Gọi hàm từ candidate-data.js
  const filteredCandidates = searchCandidatesData(keyword);

  console.log('✅ Tìm thấy', filteredCandidates.length, 'kết quả');

  //Render kết quả
  renderCandidates(filteredCandidates);
}

/**
 * Khởi tạo sự kiện tìm kiếm
 */
function initSearchCandidates() {
  const searchInput = document.getElementById('search-candidate-input');
  const searchButton = document.getElementById('search-candidate-button');

  if (!searchInput) {
    console.error('❌ Không tìm thấy search input');
    return;
  }

  // Sự kiện khi gõ
  searchInput.addEventListener('input', (event) => {
    const keyword = event.target.value;
    console.log('📝 Đang gõ:', keyword);
    searchCandidates(keyword);
  });

  // Sự kiện khi click button
  if (searchButton) {
    searchButton.addEventListener('click', () => {
      const keyword = searchInput.value;
      console.log('🔘 Click button search');
      searchCandidates(keyword);
    });
  } else {
    console.warn('Không tìm thấy search button');
  }

  console.log('Đã khởi tạo chức năng tìm kiếm');
}
