/**
 * Xử lý sửa thông tin ứng viên
 * Created by Thế - 16/12/2024
 */

/**
 * Helper: Lấy màu avatar từ enum
 */
function getAvatarColor(color) {
  const colors = {
    pink: '#ff69b4',
    blue: '#2196f3',
    orange: '#ff9800',
    cyan: '#00bcd4',
    teal: '#009688',
    purple: '#9c27b0',
    green: '#4caf50',
  };
  return colors[color] || '#999';
}

/**
 * Helper: Lấy key từ value của enum
 */
function getEnumKey(enumObj, value) {
  const entry = Object.entries(enumObj).find(([_, val]) => val === value);
  return entry ? entry[0] : '';
}

/**
 * Khởi tạo modal edit candidate
 */
let isEditModalLoaded = false;

function initEditCandidateModal() {
  // Kiểm tra đã load chưa
  if (isEditModalLoaded) {
    return Promise.resolve();
  }

  // Load HTML modal edit
  return fetch('page/page-edit-candidate.html')
    .then((response) => response.text())
    .then((html) => {
      // Tìm modal-container, nếu không có thì tạo mới
      let modalContainer = document.getElementById('modal-container');
      if (!modalContainer) {
        modalContainer = document.createElement('div');
        modalContainer.id = 'modal-container';
        document.body.appendChild(modalContainer);
      }

      modalContainer.innerHTML += html;
      setupEditModalEvents();
      isEditModalLoaded = true;
    })
    .catch((error) => {
      console.error('Lỗi khi load modal edit:', error);
    });
}

/**
 * Setup events cho modal edit
 */
function setupEditModalEvents() {
  const modal = document.getElementById('modal-edit-candidate');
  const btnClose = document.getElementById('btn-close-modal-edit');
  const btnCancel = document.getElementById('btn-cancel-edit');
  const btnSave = document.getElementById('btn-save-edit');
  const avatarInput = document.getElementById('avatar-upload-input-edit');
  const avatarButton = document.getElementById('btn-avatar-upload-edit');

  if (btnSave) {
    const newBtnSave = btnSave.cloneNode(true);
    btnSave.parentNode.replaceChild(newBtnSave, btnSave);

    // Gắn event vào button MỚI
    newBtnSave.addEventListener('click', (e) => {
      e.preventDefault();
      saveEditCandidate();
    });
  }
  // Đóng modal
  if (btnClose) {
    btnClose.addEventListener('click', () => {
      closeEditModal();
    });
  }

  if (btnCancel) {
    btnCancel.addEventListener('click', () => {
      closeEditModal();
    });
  }

  // Click outside to close
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeEditModal();
      }
    });
  }

  // Avatar upload
  if (avatarButton && avatarInput) {
    avatarButton.addEventListener('click', (e) => {
      e.preventDefault();
      avatarInput.click();
    });

    avatarInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const avatarImage = document.getElementById(
            'avatar-preview-image-edit'
          );
          const placeholder = document.getElementById(
            'avatar-placeholder-text-edit'
          );
          if (avatarImage && placeholder) {
            avatarImage.src = event.target.result;
            avatarImage.classList.add('show');
            placeholder.style.display = 'none';
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Submit form
  if (btnSave) {
    btnSave.addEventListener('click', (e) => {
      e.preventDefault();
      saveEditCandidate();
    });
  }
  populateEditFormDropdowns();
}

/**
 * Populate các dropdown với enum data
 */
function populateEditFormDropdowns() {
  // Giới tính
  const genderSelect = document.querySelector(
    '#form-edit-candidate select[name="gender"]'
  );
  if (genderSelect) {
    genderSelect.innerHTML = '<option value="">Chọn giới tính</option>';
    Object.entries(Gender).forEach(([key, value]) => {
      genderSelect.innerHTML += `<option value="${key}">${value}</option>`;
    });
  }

  // Nguồn ứng viên
  const sourceSelect = document.querySelector(
    '#form-edit-candidate select[name="source"]'
  );
  if (sourceSelect) {
    sourceSelect.innerHTML = '<option value="">Chọn nguồn ứng viên</option>';
    Object.entries(CandidateSource).forEach(([key, value]) => {
      sourceSelect.innerHTML += `<option value="${key}">${value}</option>`;
    });
  }

  // Khu vực
  const areaSelect = document.querySelector(
    '#form-edit-candidate select[name="area"]'
  );
  if (areaSelect) {
    areaSelect.innerHTML = '<option value="">Chọn khu vực</option>';
    Object.entries(Area).forEach(([key, value]) => {
      areaSelect.innerHTML += `<option value="${key}">${value}</option>`;
    });
  }

  // Trình độ đào tạo
  const educationInput = document.querySelector(
    '#form-edit-candidate input[name="educationLevel"]'
  );
  const educationDatalist = document.getElementById('education-levels-edit');
  if (educationInput && educationDatalist) {
    educationDatalist.innerHTML = '';
    Object.entries(EducationLevel).forEach(([key, value]) => {
      const option = document.createElement('option');
      option.value = value;
      educationDatalist.appendChild(option);
    });
  }
}

/**
 * Mở modal edit với dữ liệu ứng viên
 */
function openEditModal(candidate) {
  const modal = document.getElementById('modal-edit-candidate');
  if (!modal) {
    console.error('Modal edit không tồn tại');
    return;
  }

  // Điền dữ liệu vào form
  populateEditForm(candidate);

  // Hiện modal
  modal.classList.add('active');
}

/**
 * Đóng modal edit
 */
function closeEditModal() {
  const modal = document.getElementById('modal-edit-candidate');
  if (modal) {
    modal.classList.remove('active');
    // Reset form
    const form = document.getElementById('form-edit-candidate');
    if (form) {
      form.reset();
    }
  }
}

/**
 * Điền dữ liệu ứng viên vào form edit
 */
function populateEditForm(candidate) {
  const form = document.getElementById('form-edit-candidate');
  if (!form) return;

  const avatarButton = document.getElementById('btn-avatar-upload-edit');
  const avatarImage = document.getElementById('avatar-preview-image-edit');
  const placeholder = document.getElementById('avatar-placeholder-text-edit');

  if (avatarImage) {
    avatarImage.classList.remove('show');
    avatarImage.src = '';
  }
  if (placeholder) {
    placeholder.style.display = 'flex';
    placeholder.textContent = 'Ảnh';
  }
  if (avatarButton) {
    avatarButton.style.backgroundColor = '#ffffff';
  }
  // Upload avatar nếu có
  if (candidate.avatar) {
    // Ưu tiên 1: Hiển thị ảnh upload
    if (avatarImage && placeholder) {
      avatarImage.src = candidate.avatar;
      avatarImage.classList.add('show');
      placeholder.style.display = 'none';
    }
  } else if (candidate.avatarText && candidate.avatarColor) {
    // Ưu tiên 2: Hiển thị avatar text + color
    if (placeholder && avatarButton) {
      placeholder.textContent = candidate.avatarText;
      placeholder.style.display = 'flex';
      placeholder.style.color = '#ffffff';

      if (avatarButton) {
        avatarButton.style.backgroundColor = getAvatarColor(
          candidate.avatarColor
        );
      }
      if (avatarImage) {
        avatarImage.classList.remove('show');
      }
    }
  } else {
    if (placeholder && avatarButton) {
      placeholder.textContent = 'Ảnh';
      placeholder.style.display = 'flex';
      avatarButton.style.backgroundColor = '#fafafa';
      placeholder.style.color = 'rgba(0, 0, 0, 0.45)';
    }
  }

  // Điền dữ liệu cơ bản
  form.dataset.candidateId = candidate.id;
  form.fullName.value = candidate.fullName || '';
  form.dateOfBirth.value = candidate.dateOfBirth || '';
  form.gender.value = getEnumKey(Gender, candidate.gender) || '';
  form.source.value = getEnumKey(CandidateSource, candidate.source) || '';
  form.dateApplied.value = candidate.dateApplied || '';
  form.area.value = candidate.area || '';
  form.recruiter.value = candidate.recruiter || '';
  form.collaborator.value = candidate.collaborator || '';

  // Thông tin liên hệ
  form.phone.value = candidate.phone || '';
  form.email.value = candidate.email || '';
  form.address.value = candidate.address || '';
  form.skype.value = candidate.skype || '';
  form.facebook.value = candidate.facebook || '';
  form.zalo.value = candidate.zalo || '';
  form.otherLink.value = candidate.otherLink || '';

  // Học vấn
  form.educationLevel.value = candidate.educationLevel || '';
  form.educationPlace.value = candidate.educationPlace || '';
  form.major.value = candidate.major || '';

  // Kinh nghiệm
  form.recentWorkplace.value = candidate.recentWorkplace || '';
  form.workplace.value = candidate.workplace || '';
  form.workStartDate.value = candidate.workStartDate || '';
  form.workEndDate.value = candidate.workEndDate || '';
  form.jobPosition.value = candidate.jobPosition || '';
  form.jobDescription.value = candidate.jobDescription || '';
}

/**
 * Lưu thông tin chỉnh sửa
 */
function saveEditCandidate() {
  let isSavingCandidate = false;
  if (isSavingCandidate) return; // Ngăn chặn lưu nhiều lần
  const form = document.getElementById('form-edit-candidate');
  if (!form) return;

  const candidateId = form.dataset.candidateId;
  if (!candidateId) {
    alert('Không tìm thấy ID ứng viên');
    return;
  }

  const btnSave = document.getElementById('btn-save-edit');
  if (btnSave) {
    btnSave.disabled = true;
    btnSave.textContent = 'Đang lưu...';
  }
  isSavingCandidate = true;

  try {
    // Lấy thông tin candidate cũ để giữ nguyên avatar data nếu không thay đổi
    const oldCandidate = getCandidateByIdFromStorage(candidateId);

    // Thu thập avatar data
    const avatarImage = document.getElementById('avatar-preview-image-edit');
    const placeholder = document.getElementById('avatar-placeholder-text-edit');

    let avatarData = oldCandidate?.avatar || null;
    let avatarText = oldCandidate?.avatarText || null;
    let avatarColor = oldCandidate?.avatarColor || null;

    // Kiểm tra có ảnh upload mới không
    if (avatarImage && avatarImage.classList.contains('show')) {
      const newAvatar = avatarImage.src;
      // Chỉ cập nhật nếu là ảnh mới (không phải ảnh cũ)
      if (newAvatar !== oldCandidate?.avatar) {
        avatarData = newAvatar; // Base64 string
        // Xóa avatarText và avatarColor vì đã có ảnh
        avatarText = null;
        avatarColor = null;
      }
    }
    // Nếu không có ảnh mới, giữ nguyên avatarText và avatarColor từ candidate cũ

    // Thu thập dữ liệu từ form
    const updatedData = {
      id: parseInt(candidateId),
      fullName: form.fullName.value,
      dateOfBirth: form.dateOfBirth.value,
      gender: form.gender.value,
      source: form.source.value,
      dateApplied: form.dateApplied.value,
      area: form.area.value,
      recruiter: form.recruiter.value,
      collaborator: form.collaborator.value,
      phone: form.phone.value,
      email: form.email.value,
      address: form.address.value,
      skype: form.skype.value,
      facebook: form.facebook.value,
      zalo: form.zalo.value,
      otherLink: form.otherLink.value,
      educationLevel: form.educationLevel.value,
      educationPlace: form.educationPlace.value,
      major: form.major.value,
      recentWorkplace: form.recentWorkplace.value,
      workplace: form.workplace.value,
      workStartDate: form.workStartDate.value,
      workEndDate: form.workEndDate.value,
      jobPosition: form.jobPosition.value,
      jobDescription: form.jobDescription.value,
      avatar: avatarData,
      avatarText: avatarText,
      avatarColor: avatarColor,
    };

    // TODO: Validate dữ liệu

    // Cập nhật vào localStorage
    updateCandidateInStorage(candidateId, updatedData);

    // Refresh bảng
    renderCandidates();

    // Đóng modal
    closeEditModal();

    alert('Cập nhật thông tin ứng viên thành công!');
  } catch (error) {
    console.error('Lỗi khi lưu thông tin ứng viên:', error);
    alert('Có lỗi khi lưu thông tin');
  } finally {
    if (btnSave) {
      btnSave.disabled = false;
      btnSave.textContent = 'Lưu';
    }
    isSavingCandidate = false;
  }
}

/**
 * Cập nhật ứng viên trong storage
 */
function updateCandidateInStorage(candidateId, updatedData) {
  const candidates = getAllCandidates();
  const index = candidates.findIndex((c) => c.id === parseInt(candidateId));

  if (index !== -1) {
    // Merge data cũ với data mới
    candidates[index] = { ...candidates[index], ...updatedData };
    // Lưu vào localStorage với key đúng
    localStorage.setItem('candidates-data', JSON.stringify(candidates));
    console.log('Đã cập nhật ứng viên:', candidates[index]);
  } else {
    console.error('Không tìm thấy ứng viên với ID:', candidateId);
  }
}

/**
 * Xử lý click vào icon edit
 */
function handleEditCandidate(candidateId) {
  console.log('Sửa ứng viên ID:', candidateId);

  // Lấy thông tin ứng viên từ localStorage
  const candidate = getCandidateByIdFromStorage(candidateId);

  if (!candidate) {
    alert('Không tìm thấy thông tin ứng viên!');
    return;
  }

  console.log('Thông tin ứng viên:', candidate);

  // Đảm bảo modal đã được load trước khi mở
  if (!isEditModalLoaded) {
    console.log('Đang load modal edit...');
    initEditCandidateModal().then(() => {
      openEditModal(candidate);
    });
  } else {
    openEditModal(candidate);
  }
}

/**
 * Lấy ứng viên theo ID từ storage
 */
function getCandidateByIdFromStorage(candidateId) {
  const candidates = getAllCandidates();
  return candidates.find((c) => c.id === parseInt(candidateId));
}
