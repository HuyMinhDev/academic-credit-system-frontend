const users = {
  // Page
  users: 'Học viên',
  pageTitle: 'Quản lý học viên',
  pageSubtitle: 'Quản lý thông tin, tài khoản và quyền của học viên trong hệ thống',
  usersList: 'Danh sách học viên',
  usersListDescription: 'Tìm kiếm, thêm mới hoặc xóa học viên',
  manageYourUsers: 'Quản lý và giám sát danh sách học viên trong hệ thống',

  // Actions
  refresh: 'Làm mới',
  addUser: 'Thêm học viên',
  cancel: 'Hủy',
  createUser: 'Tạo học viên',
  deleteUser: 'Xóa học viên',
  deleteUserDialogTitle: 'Xóa học viên',
  deleteUserConfirmation:
    "Bạn có chắc chắn muốn xóa học viên '{name}'? Hành động này không thể hoàn tác.",

  // Search & filters
  searchUsers: 'Tìm kiếm học viên...',

  // Dialog (add user)
  addUserDialogTitle: 'Thêm học viên mới',
  addUserDialogDescription: 'Tạo tài khoản học viên mới trong hệ thống.',

  // Dialog (edit user)
  editUserDialogTitle: 'Chỉnh sửa học viên',
  editUserDialogDescription: 'Cập nhật thông tin học viên',
  saveUser: 'Lưu',
  updateUserSuccess: 'Cập nhật học viên thành công',

  // Notifications
  createUserSuccess: 'Tạo học viên thành công',

  // Form fields
  fullName: 'Họ và tên',
  fullNamePlaceholder: 'Nhập họ và tên',
  email: 'Email',
  emailPlaceholder: 'Nhập địa chỉ email',
  password: 'Mật khẩu',
  passwordPlaceholder: 'Nhập mật khẩu',
  phone: 'Số điện thoại',
  phonePlaceholder: 'VD: 0912345678',
  birthDay: 'Ngày sinh',
  birthDayPlaceholder: 'Chọn ngày sinh',
  gender: 'Giới tính',
  gender_male: 'Nam',
  gender_female: 'Nữ',
  gender_other: 'Khác',
  walletAddress: 'Địa chỉ ví',
  walletAddressPlaceholder: '0x...',
  role: 'Vai trò',

  // Table headers
  code: 'Mã',
  avatar: 'Avatar',
  actions: 'Thao tác',

  // Role labels
  role_student: 'Học viên',
  role_school_admin: 'Quản trị trường',
  role_super_admin: 'Quản trị hệ thống',

  // Empty state
  noUsersYet: 'Chưa có học viên nào',
} as const;

export default users;
