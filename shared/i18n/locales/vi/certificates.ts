const certificates = {
  // Page
  certificates: 'Chứng chỉ',
  pageTitle: 'Quản lý chứng chỉ',
  pageSubtitle: 'Quản lý các chứng chỉ được cấp cho học viên trong hệ thống',
  certificatesList: 'Danh sách chứng chỉ',
  certificatesListDescription: 'Tìm kiếm, thêm mới hoặc xóa chứng chỉ',
  manageYourCertificates: 'Quản lý và giám sát danh sách chứng chỉ trong hệ thống',

  // Actions
  refresh: 'Làm mới',
  addCertificate: 'Thêm chứng chỉ',
  cancel: 'Hủy',
  createCertificate: 'Tạo chứng chỉ',
  deleteCertificate: 'Xóa chứng chỉ',
  deleteCertificateDialogTitle: 'Xóa chứng chỉ',
  deleteCertificateConfirmation:
    "Bạn có chắc chắn muốn xóa chứng chỉ '{name}'? Hành động này không thể hoàn tác.",

  // Search & filters
  searchCertificates: 'Tìm kiếm chứng chỉ...',

  // Dialog (add certificate)
  addCertificateDialogTitle: 'Thêm chứng chỉ mới',
  addCertificateDialogDescription: 'Tạo chứng chỉ mới trong hệ thống.',

  // Form fields
  certificateName: 'Tên chứng chỉ',
  certificateNamePlaceholder: 'Nhập tên chứng chỉ',
  description: 'Mô tả',
  descriptionPlaceholder: 'Nhập mô tả chứng chỉ',
  issuedDate: 'Ngày cấp',
  expiryDate: 'Ngày hết hạn',

  // Table headers
  code: 'Mã',
  actions: 'Thao tác',

  // Status labels
  status: 'Trạng thái',
  status_active: 'Đang hiệu lực',
  status_expired: 'Đã hết hạn',
  status_revoked: 'Đã thu hồi',

  // Empty state
  noCertificatesYet: 'Chưa có chứng chỉ nào',
} as const;

export default certificates;
