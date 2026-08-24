const certificates = {
  // Page
  certificates: 'Chứng chỉ',
  pageTitle: 'Quản lý chứng chỉ',
  pageSubtitle: 'Quản lý các chứng chỉ được cấp cho học viên trong hệ thống',
  certificatesList: 'Danh sách chứng chỉ',
  certificateHistories: 'Lịch sử cấp và thu hồi chứng chỉ',
  certificatesListDescription: 'Tìm kiếm chứng chỉ',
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

  // Certificate Detail Modal
  certificateDetailTitle: 'Chi tiết chứng chỉ',
  certificateDetailDescription: 'Xem thông tin chi tiết về chứng chỉ này',

  // Holder Information Section
  holderInformation: 'Thông tin người nhận',
  holderFullName: 'Họ và tên',
  studentCode: 'Mã sinh viên',
  programName: 'Tên chương trình',
  major: 'Chuyên ngành',
  degreeType: 'Loại bằng',
  classification: 'Xếp loại',
  gpa: 'Điểm GPA',
  graduationYear: 'Năm tốt nghiệp',

  // Certificate Information Section
  certificateInformation: 'Thông tin chứng chỉ',
  certificateCode: 'Mã chứng chỉ',
  tokenId: 'Token ID',
  issueDecisionNumber: 'Số quyết định',
  issueDate: 'Ngày cấp bằng',
  issuedAt: 'Ngày phát hành',
  expiresAt: 'Ngày hết hạn',

  // Blockchain Information Section
  blockchainInformation: 'Thông tin Blockchain',
  certificateCodeHash: 'Hash mã chứng chỉ',
  documentHash: 'Hash tài liệu',
  holderWallet: 'Ví người nhận',
  issuerWallet: 'Ví người phát hành',
  transactionHash: 'Hash giao dịch',
  metadataUri: 'Metadata URI',
  documentUri: 'Document URI',

  // Status
  statusLabel: 'Trạng thái',
  active: 'Đang hiệu lực',
  expired: 'Đã hết hạn',
  revoked: 'Đã thu hồi',

  // Loading & Error States
  loadingCertificate: 'Đang tải thông tin chứng chỉ...',
  certificateNotFound: 'Không tìm thấy chứng chỉ',
  errorLoadingCertificate: 'Lỗi khi tải thông tin chứng chỉ',

  // Actions
  viewDocument: 'Xem tài liệu',
  viewMetadata: 'Xem Metadata',

  // Revoke
  revocationReason: 'Lý do thu hồi',
  revokeCertificate: 'Thu hồi chứng chỉ',
  revokeCertificateTitle: 'Thu hồi chứng chỉ',
  revokeCertificateDescription:
    'Thu hồi chứng chỉ này khỏi blockchain. Hành động này không thể hoàn tác.',
  revokeWarning: 'Cảnh báo: Hành động không thể hoàn tác',
  revokeWarningDescription:
    'Chứng chỉ sẽ bị thu hồi vĩnh viễn trên blockchain và không thể khôi phục.',
  revocationReasonPlaceholder: 'Nhập lý do thu hồi chứng chỉ...',
  revocationReasonHint: 'Lý do thu hồi sẽ được lưu trữ trên blockchain và không thể thay đổi.',
  reasonRequired: 'Vui lòng nhập lý do thu hồi',
  validationError: 'Lỗi xác thực',
  revoking: 'Đang thu hồi...',
  revokeSuccess: 'Thu hồi thành công',
  revokeSuccessDescription: 'Chứng chỉ đã được thu hồi thành công',
  revokeFailed: 'Thu hồi thất bại',
  revokeFailedDescription: 'Không thể thu hồi chứng chỉ. Vui lòng thử lại.',
} as const;

export default certificates;
