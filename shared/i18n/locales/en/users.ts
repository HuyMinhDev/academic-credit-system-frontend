const users = {
  // Page
  users: 'Users',
  pageTitle: 'Manage users',
  pageSubtitle: 'Manage user information, accounts and permissions in the system',
  usersList: 'User list',
  usersListDescription: 'Search, add or delete users',
  manageYourUsers: 'Manage and monitor the list of users in the system',

  // Actions
  refresh: 'Refresh',
  addUser: 'Add User',
  cancel: 'Cancel',
  createUser: 'Create User',
  deleteUser: 'Delete User',
  deleteUserDialogTitle: 'Delete user',
  deleteUserConfirmation:
    "Are you sure you want to delete the user '{name}'? This action cannot be undone.",

  // Search & filters
  searchUsers: 'Search users...',

  // Dialog (add user)
  addUserDialogTitle: 'Add a new user',
  addUserDialogDescription: 'Create a new user account in the system.',

  // Dialog (edit user)
  editUserDialogTitle: 'Edit user',
  editUserDialogDescription: 'Update user information',
  saveUser: 'Save',
  updateUserSuccess: 'User updated successfully',

  // Notifications
  createUserSuccess: 'User created successfully',

  // Form fields
  fullName: 'Full name',
  fullNamePlaceholder: 'Enter full name',
  email: 'Email',
  emailPlaceholder: 'Enter email address',
  password: 'Password',
  passwordPlaceholder: 'Enter password',
  phone: 'Phone',
  phonePlaceholder: 'e.g. 0912345678',
  birthDay: 'Date of birth',
  birthDayPlaceholder: 'Select date of birth',
  gender: 'Gender',
  gender_male: 'Male',
  gender_female: 'Female',
  gender_other: 'Other',
  walletAddress: 'Wallet address',
  walletAddressPlaceholder: '0x...',
  role: 'Role',

  // Table headers
  code: 'ID',
  avatar: 'Avatar',
  actions: 'Actions',

  // Role labels
  role_student: 'Student',
  role_school_admin: 'School admin',
  role_super_admin: 'Super admin',

  // Empty state
  noUsersYet: 'No users yet',
} as const;

export default users;
