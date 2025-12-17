/**
 * Class Candidate - Model dữ liệu ứng viên
 * Created by Thế - 16/12/2025
 */
class Candidate {
  constructor(data = {}) {
    this.id = data.id || null;
    this.phone = data.phone || '';
    this.source = data.source || CandidateSource.WEBSITE;
    this.fullName = data.fullName || '';
    this.email = data.email || '';
    this.campaign = data.campaign || '';
    this.position = data.position || '';
    this.job = data.job || '';
    this.status = data.status || CandidateStatus.PENDING;
    this.rating = data.rating || 0;
    this.dateApplied = data.dateApplied || this.getCurrentDate();
    this.educationLevel = data.educationLevel || EducationLevel.BACHELOR;
    this.educationPlace = data.educationPlace || '';
    this.major = data.major || '';
    this.recentWorkplace = data.recentWorkplace || '';
    this.recruiter = data.recruiter || '';
    this.usingUnit = data.usingUnit || '';
    this.fitProfile = data.fitProfile || false;
    this.area = data.area || Area.HANOI;
    this.referrer = data.referrer || '';
    this.contactInfo = data.contactInfo || '';
    this.potentialWarehouse = data.potentialWarehouse || false;
    this.dateOfBirth = data.dateOfBirth || '';
    this.gender = data.gender || Gender.OTHER;
    this.address = data.address || '';
    this.collaborator = data.collaborator || '';
    this.workplace = data.workplace || '';
    this.workPeriod = data.workPeriod || { from: '', to: '' };
    this.jobTitle = data.jobTitle || '';
    this.jobDescription = data.jobDescription || '';
    this.avatarColor = data.avatarColor || AvatarColor.BLUE;
    this.avatarText = data.avatarText || this.getAvatarInitials(data.fullName);
    this.isEmployee = data.isEmployee || false;
  }

  /**
   * Lấy ngày hiện tại định dạng dd/mm/yyyy
   */
  getCurrentDate() {
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  /**
   * Lấy chữ cái đầu từ họ tên
   */
  getAvatarInitials(fullName) {
    if (!fullName) return '?';
    const words = fullName.trim().split(' ');
    if (words.length === 1) return words[0][0].toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  /**
   * Random màu avatar
   */
  getRandomColor() {
    const colors = Object.values(AvatarColor);
    return colors[Math.floor(Math.random() * colors.length)];
  }

  /**
   * Validate dữ liệu
   */
  validate() {
    const errors = [];

    if (!this.fullName.trim()) {
      errors.push('Họ và tên không được để trống');
    }

    if (!this.email.trim()) {
      errors.push('Email không được để trống');
    } else if (!this.isValidEmail(this.email)) {
      errors.push('Email không hợp lệ');
    }

    if (!this.phone.trim()) {
      errors.push('Số điện thoại không được để trống');
    } else if (!this.isValidPhone(this.phone)) {
      errors.push('Số điện thoại không hợp lệ');
    }

    if (!isValidEnumValue(CandidateStatus, this.status)) {
      errors.push('Trạng thái không hợp lệ');
    }

    if (!isValidEnumValue(CandidateSource, this.source)) {
      errors.push('Nguồn ứng viên không hợp lệ');
    }

    if (!isValidEnumValue(EducationLevel, this.educationLevel)) {
      errors.push('Trình độ học vấn không hợp lệ');
    }

    return {
      isValid: errors.length === 0,
      errors: errors,
    };
  }

  /**
   * Kiểm tra email hợp lệ
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Kiểm tra số điện thoại hợp lệ
   */
  isValidPhone(phone) {
    const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  /**
   * Chuyển object thành JSON
   */
  toJSON() {
    return {
      id: this.id,
      phone: this.phone,
      source: this.source,
      fullName: this.fullName,
      email: this.email,
      campaign: this.campaign,
      position: this.position,
      job: this.job,
      status: this.status,
      rating: this.rating,
      dateApplied: this.dateApplied,
      educationLevel: this.educationLevel,
      educationPlace: this.educationPlace,
      major: this.major,
      recentWorkplace: this.recentWorkplace,
      recruiter: this.recruiter,
      usingUnit: this.usingUnit,
      fitProfile: this.fitProfile,
      area: this.area,
      referrer: this.referrer,
      contactInfo: this.contactInfo,
      potentialWarehouse: this.potentialWarehouse,
      dateOfBirth: this.dateOfBirth,
      gender: this.gender,
      address: this.address,
      collaborator: this.collaborator,
      workplace: this.workplace,
      workPeriod: this.workPeriod,
      jobTitle: this.jobTitle,
      jobDescription: this.jobDescription,
      avatarColor: this.avatarColor,
      avatarText: this.avatarText,
      isEmployee: this.isEmployee,
    };
  }
}
