/**
 * Xử lý thêm ứng viên mới
 * Created by Thế - 16/12/2024
 */

/**
 * Khởi tạo form thêm ứng viên
 */
function initAddCandidateForm() {
  const form = document.getElementById('form-add-candidate');
  const btnSave = document.getElementById('btn-save');

  if (!form || !btnSave) {
    console.error('Không tìm thấy form hoặc button save');
    return;
  }

  // Populate dropdowns với enum data
  populateFormDropdowns();

  // Handle avatar upload
  initAvatarUpload();

  // Handle form submit
  btnSave.addEventListener('click', handleSaveCandidate);
}

/**
 * Populate các dropdown từ enum
 */
function populateFormDropdowns() {
  // Giới tính
  const genderSelect = document.querySelector('select[name="gender"]');
  if (genderSelect) {
    genderSelect.innerHTML = '<option value="">Chọn giới tính</option>';
    Object.entries(Gender).forEach(([key, value]) => {
      genderSelect.innerHTML += `<option value="${value}">${value}</option>`;
    });
  }

  // Khu vực
  const areaSelect = document.querySelector('select[name="area"]');
  if (areaSelect) {
    areaSelect.innerHTML = '<option value="">Chọn khu vực</option>';
    Object.entries(Area).forEach(([key, value]) => {
      areaSelect.innerHTML += `<option value="${value}">${value}</option>`;
    });
  }

  // Nguồn ứng viên
  const sourceSelect = document.querySelector('select[name="source"]');
  if (sourceSelect) {
    sourceSelect.innerHTML = '<option value="">Chọn nguồn ứng viên</option>';
    Object.entries(CandidateSource).forEach(([key, value]) => {
      sourceSelect.innerHTML += `<option value="${value}">${value}</option>`;
    });
  }

  // Trình độ đào tạo
  const educationInput = document.querySelector('input[name="educationLevel"]');
  if (educationInput) {
    // Tạo datalist cho autocomplete
    const datalist = document.createElement('datalist');
    datalist.id = 'education-levels';
    Object.entries(EducationLevel).forEach(([key, value]) => {
      const option = document.createElement('option');
      option.value = value;
      datalist.appendChild(option);
    });
    educationInput.setAttribute('list', 'education-levels');
    educationInput.parentElement.appendChild(datalist);
  }
}

/**
 * Xử lý upload avatar
 */
function initAvatarUpload() {
  const btnUpload = document.getElementById('btn-avatar-upload');
  const fileInput = document.getElementById('avatar-upload-input');
  const previewImage = document.getElementById('avatar-preview-image');
  const placeholderText = document.getElementById('avatar-placeholder-text');

  if (!btnUpload || !fileInput) return;

  btnUpload.addEventListener('click', () => {
    fileInput.click();
  });

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        previewImage.src = event.target.result;
        previewImage.style.display = 'block';
        placeholderText.style.display = 'none';
      };
      reader.readAsDataURL(file);
    }
  });
}

/**
 * Lấy dữ liệu từ form
 */
function getFormData() {
  const form = document.getElementById('form-add-candidate');

  // Lấy avatar từ preview image
  const avatarImage = document.getElementById('avatar-preview-image');
  const avatarSrc =
    avatarImage?.style.display === 'block' ? avatarImage.src : null;

  const formData = {
    fullName: form.querySelector('input[name="fullName"]')?.value || '',
    dateOfBirth: form.querySelector('input[name="dateOfBirth"]')?.value || '',
    gender: form.querySelector('select[name="gender"]')?.value || Gender.OTHER,
    area: form.querySelector('select[name="area"]')?.value || Area.HANOI,
    phone: form.querySelector('input[name="phone"]')?.value || '',
    email: form.querySelector('input[name="email"]')?.value || '',
    address: form.querySelector('input[name="address"]')?.value || '',
    avatar: avatarSrc,
    educationLevel:
      form.querySelector('input[name="educationLevel"]')?.value ||
      EducationLevel.BACHELOR,
    educationPlace:
      form.querySelector('input[name="educationPlace"]')?.value || '',
    major: form.querySelector('input[name="major"]')?.value || '',
    dateApplied:
      form.querySelector('input[name="dateApplied"]')?.value ||
      getCurrentDate(),
    source:
      form.querySelector('select[name="source"]')?.value ||
      CandidateSource.WEBSITE,
    recruiter: form.querySelector('select[name="recruiter"]')?.value || '',
    collaborator:
      form.querySelector('select[name="collaborator"]')?.value || '',
    recentWorkplace:
      form.querySelector('input[name="recentWorkplace"]')?.value || '',
    workplace: form.querySelector('input[name="workplace"]')?.value || '',
    workPeriodFrom:
      form.querySelector('input[name="workPeriodFrom"]')?.value || '',
    workPeriodTo: form.querySelector('input[name="workPeriodTo"]')?.value || '',
    jobTitle: form.querySelector('input[name="jobTitle"]')?.value || '',
    jobDescription:
      form.querySelector('textarea[name="jobDescription"]')?.value || '',

    // Default values
    status: CandidateStatus.SUBMITTED,
    rating: 0,
    campaign: '',
    position: '',
    job: '',
    usingUnit: '',
    fitProfile: false,
    referrer: '',
    contactInfo: '',
    potentialWarehouse: false,
    avatarColor: getRandomAvatarColor(),
    isEmployee: false,
  };

  // Tạo avatar text từ fullName
  formData.avatarText = getAvatarInitials(formData.fullName);

  // Format work period
  formData.workPeriod = {
    from: formData.workPeriodFrom,
    to: formData.workPeriodTo,
  };

  delete formData.workPeriodFrom;
  delete formData.workPeriodTo;

  return formData;
}

/**
 * Validate form data
 */
function validateFormData(data) {
  const errors = [];

  if (!data.fullName.trim()) {
    errors.push('Họ và tên không được để trống');
  }

  if (data.phone && !isValidPhone(data.phone)) {
    errors.push('Số điện thoại không hợp lệ');
  }

  if (data.email && !isValidEmail(data.email)) {
    errors.push('Email không hợp lệ');
  }

  if (!data.dateApplied) {
    errors.push('Ngày ứng tuyển không được để trống');
  }

  return errors;
}

/**
 * Xử lý lưu ứng viên
 */
function handleSaveCandidate(e) {
  e.preventDefault();

  console.log('💾 Đang lưu ứng viên...');

  // Lấy dữ liệu từ form
  const formData = getFormData();

  // Validate
  const errors = validateFormData(formData);

  if (errors.length > 0) {
    alert('Lỗi:\n' + errors.join('\n'));
    return;
  }

  try {
    // Thêm vào localStorage (ID sẽ được tự động tạo)
    const newCandidate = addCandidateToStorage(formData);

    console.log('Đã thêm ứng viên:', newCandidate);

    // Đóng modal
    closeModal();

    // Refresh danh sách
    if (typeof renderCandidates === 'function') {
      renderCandidates();
    }

    // Thông báo thành công
    alert('Thêm ứng viên thành công!');
  } catch (error) {
    console.error('Lỗi khi thêm ứng viên:', error);
    alert('Có lỗi xảy ra: ' + error.message);
  }
}

/**
 * Đóng modal
 */
function closeModal() {
  const modal = document.getElementById('modal-add-candidate');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/**
 * Helper functions
 */
function getCurrentDate() {
  const date = new Date();
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function getAvatarInitials(fullName) {
  if (!fullName) return '?';
  const words = fullName.trim().split(' ');
  if (words.length === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

function getRandomAvatarColor() {
  const colors = Object.values(AvatarColor);
  return colors[Math.floor(Math.random() * colors.length)];
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}
