/**
 * ENUM - Trạng thái tuyển dụng
 */
const CandidateStatus = {
  HIRED: 'Đã tuyển',
  INTERVIEW: 'Phỏng vấn',
  INTERVIEW_2: 'Phỏng vấn lần 2',
  SUBMITTED: 'Nộp hồ sơ',
  REVIEWING: 'Đang xem xét',
  REJECTED: 'Từ chối',
  PENDING: 'Chờ xử lý',
};

/**
 * ENUM - Nguồn ứng viên
 */
const CandidateSource = {
  WEBSITE: 'Website',
  FACEBOOK: 'Facebook',
  LINKEDIN: 'LinkedIn',
  TOPCV: 'TopCV',
  VIETNAMWORKS: 'VietnamWorks',
  CAREERBUILDER: 'CareerBuilder',
  REFERRAL: 'Giới thiệu',
  OTHER: 'Khác',
};

/**
 * ENUM - Giới tính
 */
const Gender = {
  MALE: 'Nam',
  FEMALE: 'Nữ',
  OTHER: 'Khác',
};

/**
 * ENUM - Trình độ học vấn
 */
const EducationLevel = {
  HIGH_SCHOOL: 'Trung học phổ thông',
  VOCATIONAL: 'Trung cấp',
  COLLEGE: 'Cao đẳng',
  BACHELOR: 'Đại học',
  MASTER: 'Thạc sĩ',
  PHD: 'Tiến sĩ',
};

/**
 * ENUM - Màu avatar
 */
const AvatarColor = {
  PINK: 'pink',
  BLUE: 'blue',
  ORANGE: 'orange',
  CYAN: 'cyan',
  TEAL: 'teal',
  PURPLE: 'purple',
  GREEN: 'green',
};

/**
 * ENUM - Khu vực
 */
const Area = {
  HANOI: 'Hà Nội',
  HCM: 'TP. Hồ Chí Minh',
  DANANG: 'Đà Nẵng',
  HAIPHONG: 'Hải Phòng',
  CANTHO: 'Cần Thơ',
  OTHER: 'Khác',
};

/**
 * Helper - Lấy tất cả giá trị của Enum
 */
function getEnumValues(enumObj) {
  return Object.values(enumObj);
}

/**
 * Helper - Kiểm tra giá trị có hợp lệ không
 */
function isValidEnumValue(enumObj, value) {
  return Object.values(enumObj).includes(value);
}

/**
 * Helper - Lấy key từ value
 */
function getEnumKey(enumObj, value) {
  return Object.keys(enumObj).find((key) => enumObj[key] === value);
}
