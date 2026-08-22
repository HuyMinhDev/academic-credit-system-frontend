const certificates = {
  // Page
  certificates: 'Certificates',
  pageTitle: 'Manage certificates',
  pageSubtitle: 'Manage certificates issued to users in the system',
  certificatesList: 'Certificate list',
  certificatesListDescription: 'Search, add or delete certificates',
  manageYourCertificates: 'Manage and monitor the list of certificates in the system',

  // Actions
  refresh: 'Refresh',
  addCertificate: 'Add certificate',
  cancel: 'Cancel',
  createCertificate: 'Create certificate',
  deleteCertificate: 'Delete certificate',
  deleteCertificateDialogTitle: 'Delete certificate',
  deleteCertificateConfirmation:
    "Are you sure you want to delete the certificate '{name}'? This action cannot be undone.",

  // Search & filters
  searchCertificates: 'Search certificates...',

  // Dialog (add certificate)
  addCertificateDialogTitle: 'Add a new certificate',
  addCertificateDialogDescription: 'Create a new certificate in the system.',

  // Form fields
  certificateName: 'Certificate name',
  certificateNamePlaceholder: 'Enter certificate name',
  description: 'Description',
  descriptionPlaceholder: 'Enter certificate description',
  issuedDate: 'Issued date',
  expiryDate: 'Expiry date',

  // Table headers
  code: 'ID',
  actions: 'Actions',

  // Status labels
  status: 'Status',
  status_active: 'Active',
  status_expired: 'Expired',
  status_revoked: 'Revoked',

  // Empty state
  noCertificatesYet: 'No certificates yet',
} as const;

export default certificates;
