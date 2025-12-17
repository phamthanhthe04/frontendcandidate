const STORAGE_KEY = 'candidates-data';
/*
 *khởi tạo localstorage từ file mẫu
 *Created by Thế - 16/12/2024
 */
function initializeCandidateStorage() {
  const existingData = localStorage.getItem(STORAGE_KEY);
  if (!existingData) {
    if (typeof candidatesData !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(candidatesData));
      console.log('Đã khởi tạo dữ liệu ứng viên mẫu trong localStorage');
    } else {
      console.warn('Dữ liệu mẫu candidatesData không được định nghĩa');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    }
  } else {
    const parsedData = JSON.parse(existingData);
    console.log('Dữ liệu ứng viên đã tồn tại trong localStorage', parsedData);
  }
}
/* Lấy tất cả ứng viên từ localStorage */

function getAllCandidatesFromStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    console.warn('Không có dữ liệu ứng viên trong localStorage');
    return [];
  }
  return JSON.parse(data);
}

/*
 *Lấy ứng viên theo id từ localStorage
 */
function getCandidateByIdFromStorage(id) {
  const candidates = getAllCandidatesFromStorage();
  return candidates.find((candidate) => candidate.id === id) || null;
}

/**
 * Thêm ứng viên mới vào localStorage
 */

function addCandidateToStorage(candidate) {
  const candidates = getAllCandidatesFromStorage();

  const newCandidateId =
    candidates.length > 0 ? Math.max(...candidates.map((c) => c.id)) + 1 : 1;
  const newCandidate = { id: newCandidateId, ...candidate };
  candidates.push(newCandidate);
  //Lưu vào localStorage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
  return newCandidate;
}
// Khởi tạo khi load trang
initializeCandidateStorage();
