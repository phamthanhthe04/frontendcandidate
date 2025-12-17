// Lấy tất cả các sidebar items
const sidebarItems = document.querySelectorAll('.sidebar-item');

// Thêm active class cho item đầu tiên
if (sidebarItems.length > 0) {
  sidebarItems[0].classList.add('active');
}

// Thêm event listener cho mỗi item
sidebarItems.forEach((item) => {
  item.addEventListener('click', function () {
    sidebarItems.forEach((i) => i.classList.remove('active'));
    this.classList.add('active');
  });
});

// Function load modal
function loadModal(modalPath) {
  return fetch(modalPath)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Could not load modal');
      }
      return response.text();
    })
    .then((html) => {
      const modalContainer = document.getElementById('modal-container');
      if (modalContainer) {
        modalContainer.innerHTML = html;
      }
      return html;
    })
    .catch((error) => {
      console.error('Error loading modal:', error);
    });
}

// Function khởi tạo modal
function initializeModal() {
  const btnAddCandidate = document.getElementById('btn-add-candidate');
  if (!btnAddCandidate) {
    console.error('Button "Thêm ứng viên" không tìm thấy!');
    return;
  }

  btnAddCandidate.addEventListener('click', function (e) {
    // e.preventDefault();
    console.log('Button clicked!');

    loadModal('page/page-add-candidate.html').then(() => {
      console.log('Modal loaded!');

      const modalOverlay = document.getElementById('modal-add-candidate');
      const btnCloseModal = document.getElementById('btn-close-modal');
      const btnCancel = document.getElementById('btn-cancel');

      // Hàm đóng modal
      function closeModal() {
        if (modalOverlay) {
          modalOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      }

      //Mở modal ngay sau khi load xong
      if (modalOverlay) {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        console.log('Modal opened!'); // Debug
      } else {
        console.error('Modal overlay không tìm thấy!');
      }
      // Khởi tạo form thêm ứng viên
      if (typeof initAddCandidateForm === 'function') {
        initAddCandidateForm();
      }

      // Đóng modal khi click nút X
      if (btnCloseModal) {
        btnCloseModal.addEventListener('click', closeModal);
      }

      // Đóng modal khi click nút Hủy
      if (btnCancel) {
        btnCancel.addEventListener('click', closeModal);
      }

      // Đóng modal khi click ra ngoài (overlay)
      if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
          if (e.target === modalOverlay) {
            closeModal();
          }
        });
      }

      // Đóng modal khi nhấn phím ESC
      document.addEventListener('keydown', function (e) {
        if (
          e.key === 'Escape' &&
          modalOverlay &&
          modalOverlay.classList.contains('active')
        ) {
          closeModal();
        }
      });
    });
  });
}

// Function load HTML content
function loadContent(filePath) {
  fetch(filePath)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Could not load content');
      }
      return response.text();
    })
    .then((html) => {
      const container = document.getElementById('main-content-container');
      if (container) {
        container.innerHTML = html;
        if (filePath.includes('candidates-content.html')) {
          setTimeout(() => {
            // Khởi tạo model
            initializeModal();

            //Khởi tạo danh sách ứng viên
            if (typeof renderCandidates === 'function') {
              renderCandidates();
            }

            // Khởi tạo chức năng tìm kiếm ứng viên
            if (typeof initSearchCandidates === 'function') {
              initSearchCandidates();
            }
          }, 100);
        }
      }
    })
    .catch((error) => {
      console.error('Error loading content:', error);
      const container = document.getElementById('main-content-container');
      if (container) {
        container.innerHTML =
          '<div style="padding: 24px; text-align: center; color: #999;">Không thể tải nội dung</div>';
      }
    });
}

document
  .getElementById('collapse-sidebar-id')
  .addEventListener('click', function () {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('collapsed');

    // Thay đổi nhãn của nút thu gọn/ mở rộng
    const collapseLabel = this.querySelector('.collapse-label');
    if (sidebar.classList.contains('collapsed')) {
      collapseLabel.textContent = 'Mở rộng';
    } else {
      collapseLabel.textContent = 'Thu gọn';
    }
  });
// Load content when page loads
document.addEventListener('DOMContentLoaded', function () {
  //Khởi tạo localStorage
  if (typeof initializeCandidateStorage === 'function') {
    initializeCandidateStorage();
  }
  //Khởi tạo modal edit
  if (typeof initEditCandidateModal === 'function') {
    initEditCandidateModal();
  }
  // Load candidates page by default
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  loadContent('page/recruitment-news-content.html');
  sidebarItems.forEach((item, index) => {
    item.addEventListener('click', function () {
      // Remove active class from all items
      sidebarItems.forEach((i) => i.classList.remove('active'));
      // Add active class to clicked item
      this.classList.add('active');
      // Load corresponding content based on index
      switch (index) {
        case 0:
          // Tin tuyển dụng
          loadContent('page/recruitment-news-content.html');
          break;
        case 1:
          // Ứng viên
          loadContent('page/candidates-content.html');
          break;
        case 2:
        // // Lịch
        // loadContent('page/calendar-content.html');
        // break;
        case 3:
        // Kho tiềm năng
        // loadContent('page/potential-content.html');
        // break;
        case 4:
        // Chiến dịch tuyển dụng
        // loadContent('page/campaign-content.html');
        // break;
        case 5:
        // Công việc
        // loadContent('page/job-content.html');
        // break;
        case 6:
        // aiMarketing
        // loadContent('page/aimarketing-content.html');
        // break;
        case 7:
        // Trao đổi với ứng viên
        // loadContent('page/communication-content.html');
        // break;
        case 8:
        // Báo cáo
        // loadContent('page/report-content.html');
        // break;
        case 9:
        // Khác
        // loadContent('page/other-content.html');
        // break;
        default:
          loadContent('page/page-not-found.html');
          console.warn('No content mapped for this sidebar item.');
          break;
      }
    });
  });
});

/* debug */
