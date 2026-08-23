const certificates = {
  // Page
  certificates: 'Chứng chỉ',
  pageTitle: 'Quản lý chứng chỉ',
  pageSubtitle: 'Quản lý các chứng chỉ được cấp cho học viên trong hệ thống',
  certificatesList: 'Danh sách chứng chỉ',
  certificateHistories: 'Lịch sử cấp và thu hồi chứng chỉ',
  certificatesListDescription: 'Tìm kiếm, thêm mới hoặc xóa chứng chỉ',
  manageYourCertificates: 'Quản lý và giám sát danh sách chứng chỉ trong hệ thống',

  // Actions
  refresh: 'Làm mới',
  addCertificate: 'Tạo chứng chỉ',
  cancel: 'Hủy',
  createCertificate: 'Tạo chứng chỉ',
  deleteCertificate: 'Xóa chứng chỉ',
  deleteCertificateDialogTitle: 'Xóa chứng chỉ',
  deleteCertificateConfirmation:
    "Bạn có chắc chắn muốn xóa chứng chỉ '{name}'? Hành động này không thể hoàn tác.",

  // Search & filters
  searchCertificates: 'Tìm kiếm chứng chỉ...',
  selectUser: 'Chọn học viên',
  searchUsers: 'Tìm kiếm học viên...',

  // User select empty states
  noUsersFound: 'Không tìm thấy học viên',
  noUsersAvailable: 'Không có học viên nào',
  showingUsers: 'Hiển thị {count} trong {total} học viên',
  clearSelection: 'Xóa lựa chọn',

  // Dialog (add certificate)
  addCertificateDialogTitle: 'Thêm chứng chỉ mới',
  addCertificateDialogDescription: 'Tạo chứng chỉ mới trong hệ thống.',

  // Form fields
  certificateName: 'Tên chứng chỉ',
  certificateNamePlaceholder: 'Nhập tên chứng chỉ',
  description: 'Mô tả',
  descriptionPlaceholder: 'Nhập mô tả chứng chỉ',
  issuedDate: 'Ngày cấp',
  issuedDatePlaceholder: 'Nhập ngày cấp',
  expiryDate: 'Ngày hết hạn',
  expiryDatePlaceholder: 'Nhập ngày hết hạn',
  certificateCodeLabel: 'Mã chứng chỉ',
  certificateCodePlaceholder: 'Nhập mã chứng chỉ',
  holderFullNameLabel: 'Tên học viên',
  holderFullNamePlaceholder: 'Chọn học viên từ danh sách',
  studentCodeLabel: 'Mã học viên',
  studentCodePlaceholder: 'Chọn học viên từ danh sách',
  programNameLabel: 'Tên chương trình',
  programNamePlaceholder: 'Nhập tên chương trình',
  majorLabel: 'Chuyên ngành',
  majorPlaceholder: 'Nhập chuyên ngành',
  classificationLabel: 'Chọn xếp loại',
  classificationPlaceholder: 'Chọn xếp loại',
  degreeTypeLabel: 'Chọn loại bằng',
  degreeTypePlaceholder: 'Chọn loại bằng',
  gpaLabel: 'Điểm GPA',
  gpaPlaceholder: 'Nhập điểm GPA',
  graduationYearLabel: 'Năm tốt nghiệp',
  graduationYearPlaceholder: 'Nhập năm tốt nghiệp',
  issueDecisionNumberLabel: 'Số quyết định cấp bằng',
  issueDecisionNumberPlaceholder: 'Nhập số quyết định cấp bằng',
  issueDateLabel: 'Ngày cấp bằng',
  issueDatePlaceholder: 'Nhập ngày cấp bằng',

  // Classification options
  classification_good: 'Giỏi',
  classification_average: 'Khá',
  classification_fair: 'Trung bình',

  // Degree type options
  degreeType_bachelor: 'Cử nhân',
  degreeType_engineer: 'Kỹ sư',
  degreeType_master: 'Thạc sĩ',
  degreeType_doctorate: 'Tiến sĩ',

  // Table headers
  code: 'Mã',
  certificateCode: 'Mã chứng chỉ',
  eventType: 'Loại sự kiện',
  issueDate: 'Ngày cấp',
  revokeDate: 'Ngày thu hồi',
  actions: 'Thao tác',

  // Event type labels
  eventTypeIssued: 'Đã cấp chứng chỉ',
  eventTypeRevoked: 'Đã thu hồi chứng chỉ',

  // Status labels
  status: 'Trạng thái',
  status_active: 'Đang hiệu lực',
  status_expired: 'Đã hết hạn',
  status_revoked: 'Đã thu hồi',

  // Empty state
  noCertificatesYet: 'Chưa có chứng chỉ nào',

  // Notifications
  downloadSuccess: 'Tải xuống thành công',
  downloadFailed: 'Không thể tải xuống',
  viewSuccess: 'Đã mở chứng chỉ trong tab mới',
  createCertificateSuccess: 'Tạo chứng chỉ thành công',
} as const;

export default certificates;
