/**
 * Lấy class cho badge status - Dùng Enum
 */
function getStatusClass(status) {
  const statusMap = {
    [CandidateStatus.HIRED]: 'status-hired',
    [CandidateStatus.INTERVIEW]: 'status-interview',
    [CandidateStatus.INTERVIEW_2]: 'status-interview',
    [CandidateStatus.SUBMITTED]: 'status-submitted',
    [CandidateStatus.REVIEWING]: 'status-reviewing',
    [CandidateStatus.REJECTED]: 'status-rejected',
    [CandidateStatus.PENDING]: 'status-pending',
  };
  return statusMap[status] || '';
}

/**
 * Lấy màu avatar - Dùng Enum
 */
function getAvatarColor(color) {
  const colors = {
    [AvatarColor.PINK]: '#ff69b4',
    [AvatarColor.BLUE]: '#2196f3',
    [AvatarColor.ORANGE]: '#ff9800',
    [AvatarColor.CYAN]: '#00bcd4',
    [AvatarColor.TEAL]: '#009688',
    [AvatarColor.PURPLE]: '#9c27b0',
    [AvatarColor.GREEN]: '#4caf50',
  };
  return colors[color] || '#999';
}

/**
 * Validate dữ liệu trước khi render
 */
function validateCandidate(candidate) {
  const errors = [];

  // Kiểm tra status
  if (!isValidEnumValue(CandidateStatus, candidate.status)) {
    errors.push(`Invalid status: ${candidate.status}`);
  }

  // Kiểm tra source
  if (!isValidEnumValue(CandidateSource, candidate.source)) {
    errors.push(`Invalid source: ${candidate.source}`);
  }

  // Kiểm tra educationLevel
  if (!isValidEnumValue(EducationLevel, candidate.educationLevel)) {
    errors.push(`Invalid education level: ${candidate.educationLevel}`);
  }

  if (errors.length > 0) {
    console.warn(`Candidate ${candidate.id} validation errors:`, errors);
  }

  return errors.length === 0;
}

/**
 * Render danh sách ứng viên với validation
 */
function renderCandidates(candidatesData = null) {
  const tbody = document.getElementById('candidates-table-body');
  if (!tbody) {
    console.error('Không tìm thấy tbody');
    return;
  }

  // Kiểm tra hàm getAllCandidates có tồn tại không
  if (typeof getAllCandidates !== 'function') {
    console.error('Hàm getAllCandidates chưa được định nghĩa');
    return;
  }

  const candidates = candidatesData || getAllCandidates();
  console.log('Render', candidates.length, 'ứng viên');

  if (!candidates || candidates.length === 0) {
    tbody.innerHTML = '<tr><td colspan="22">Không có ứng viên nào.</td></tr>';
    return;
  }

  // Lọc candidate có ID hợp lệ và sắp xếp theo ID giảm dần (mới nhất lên đầu)
  const sortedCandidates = [...candidates]
    .filter((c) => c.id != null)
    .sort((a, b) => b.id - a.id);

  // Render từng dòng
  let html = '';
  sortedCandidates.forEach((candidate) => {
    html += `
      <tr data-candidate-id="${candidate.id}">
        <td class="col-checkbox">
          <input type="checkbox" />
        </td>
        <td class="col-phone">${candidate.phone || ''}</td>
        <td class="col-source">${candidate.source || ''}</td>
        <td class="col-name">
          <div class="candidate-name">
            <div class="candidate-avatar" style="background-color: ${getAvatarColor(
              candidate.avatarColor
            )}">
              ${candidate.avatarText || ''}
            </div>
            <div>
              <span>${candidate.fullName || ''}</span>
            </div>
            ${
              candidate.isEmployee ? '<span class="badge-employee"></span>' : ''
            }
          </div>
        </td>
        <td class="col-email">${candidate.email || ''}</td>
        <td class="col-campaign">${candidate.campaign || ''}</td>
        <td class="col-position">${candidate.position || ''}</td>
        <td class="col-job">${candidate.job || ''}</td>
        <td class="col-status">
          <span class="badge-status ${getStatusClass(candidate.status)}">
            ${candidate.status || ''}
          </span>
        </td>
        <td class="col-rating">${renderRating(candidate.rating)}</td>
        <td class="col-date-applied">${candidate.dateApplied || ''}</td>
        <td class="col-education-level">${candidate.educationLevel || ''}</td>
        <td class="col-education-place">${candidate.educationPlace || ''}</td>
        <td class="col-major">${candidate.major || ''}</td>
        <td class="col-recent-workplace">${candidate.recentWorkplace || ''}</td>
        <td class="col-recruiter">${candidate.recruiter || ''}</td>
        <td class="col-using-unit">${candidate.usingUnit || ''}</td>
        <td class="col-fit-profile">
          ${candidate.fitProfile ? '<span class="icon-check">✓</span>' : ''}
        </td>
        <td class="col-area">${candidate.area || ''}</td>
        <td class="col-referrer">${candidate.referrer || ''}</td>
        <td class="col-contact-info">${candidate.contactInfo || ''}</td>
        <td class="col-potential-warehouse">
          ${
            candidate.potentialWarehouse
              ? '<span class="icon-check">✓</span>'
              : ''
          }
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
  updatePaginationInfo(candidates.length);

  // Khởi tạo edit button
  initEditButton();
}

/**
 * Khởi tạo button edit cố định bên phải màn hình
 */
function initEditButton() {
  // Xóa button cũ nếu có
  let editBtn = document.getElementById('floating-edit-btn');
  if (!editBtn) {
    editBtn = document.createElement('button');
    editBtn.id = 'floating-edit-btn';
    editBtn.className = 'table-row-edit-icon';
    editBtn.innerHTML = '<div class="icon icon-edit"></div>';
    editBtn.title = 'Sửa thông tin ứng viên';
    document.body.appendChild(editBtn);
  }

  let currentCandidateId = null;

  // Lắng nghe hover trên các row
  const tbody = document.getElementById('candidates-table-body');
  if (tbody) {
    tbody.addEventListener('mouseover', (e) => {
      const row = e.target.closest('tr[data-candidate-id]');
      if (row) {
        const rect = row.getBoundingClientRect();
        const candidateId = row.getAttribute('data-candidate-id');

        editBtn.style.top = rect.top + rect.height / 2 + 'px';
        editBtn.style.display = 'flex';
        currentCandidateId = candidateId;
      }
    });

    tbody.addEventListener('mouseout', (e) => {
      const row = e.target.closest('tr[data-candidate-id]');
      if (
        row &&
        !e.relatedTarget?.closest('tr[data-candidate-id]') &&
        !e.relatedTarget?.closest('#floating-edit-btn')
      ) {
        editBtn.style.display = 'none';
        currentCandidateId = null;
      }
    });
  }

  // Xử lý click button edit
  editBtn.onclick = () => {
    if (currentCandidateId) {
      handleEditCandidate(currentCandidateId);
    }
  };

  // Giữ button hiện khi hover vào button
  editBtn.addEventListener('mouseenter', () => {
    editBtn.style.display = 'flex';
  });

  editBtn.addEventListener('mouseleave', () => {
    editBtn.style.display = 'none';
    currentCandidateId = null;
  });
}
/**
 * Render rating stars
 */
function renderRating(rating) {
  if (!rating || rating === 0) return '';

  let stars = '';
  for (let i = 0; i < 5; i++) {
    stars += i < rating ? '★' : '☆';
  }
  return `<span class="rating-stars">${stars}</span>`;
}

/**
 * Update pagination info
 */
function updatePaginationInfo(total) {
  const paginationInfo = document.querySelector('.pagination-info strong');
  const paginationRange = document.querySelector('.pagination-range');

  if (paginationInfo) {
    paginationInfo.textContent = total;
  }

  if (paginationRange) {
    paginationRange.textContent = `1 - ${Math.min(25, total)} bản ghi`;
  }
}
