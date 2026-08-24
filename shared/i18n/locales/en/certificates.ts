const certificates = {
  // Page
  certificates: 'Certificates',
  pageTitle: 'Manage certificates',
  pageSubtitle: 'Manage certificates issued to students in the system',
  certificatesList: 'Certificate list',
  certificateHistories: 'Certificate Issuance and Revocation History',
  certificatesListDescription: 'Search certificates',
  manageYourCertificates: 'Manage and monitor the list of certificates in the system',

  // Actions
  refresh: 'Refresh',
  addCertificate: 'Create certificate',
  cancel: 'Cancel',
  createCertificate: 'Create certificate',
  deleteCertificate: 'Delete certificate',
  deleteCertificateDialogTitle: 'Delete certificate',
  deleteCertificateConfirmation:
    "Are you sure you want to delete the certificate '{name}'? This action cannot be undone.",

  // Search & filters
  searchCertificates: 'Search certificates...',
  selectUser: 'Select student',
  searchUsers: 'Search students...',

  // User select empty states
  noUsersFound: 'No students found',
  noUsersAvailable: 'No students available',
  showingUsers: 'Showing {count} of {total} students',
  clearSelection: 'Clear selection',

  // Dialog (add certificate)
  addCertificateDialogTitle: 'Add a new certificate',
  addCertificateDialogDescription: 'Create a new certificate in the system.',

  // Form fields
  certificateName: 'Certificate name',
  certificateNamePlaceholder: 'Enter certificate name',
  description: 'Description',
  descriptionPlaceholder: 'Enter certificate description',
  issuedDate: 'Issued date',
  issuedDatePlaceholder: 'Enter issued date',
  expiryDate: 'Expiry date',
  expiryDatePlaceholder: 'Enter expiry date',
  certificateCodeLabel: 'Certificate code',
  certificateCodePlaceholder: 'Enter certificate code',
  holderFullNameLabel: 'Student name',
  holderFullNamePlaceholder: 'Select student from the list',
  studentCodeLabel: 'Student code',
  studentCodePlaceholder: 'Select student from the list',
  programNameLabel: 'Program name',
  programNamePlaceholder: 'Enter program name',
  majorLabel: 'Major',
  majorPlaceholder: 'Enter major',
  classificationLabel: 'Select classification',
  classificationPlaceholder: 'Select classification',
  degreeTypeLabel: 'Select degree type',
  degreeTypePlaceholder: 'Select degree type',
  gpaLabel: 'GPA',
  gpaPlaceholder: 'Enter GPA',
  graduationYearLabel: 'Graduation year',
  graduationYearPlaceholder: 'Enter graduation year',
  issueDecisionNumberLabel: 'Issuance decision number',
  issueDecisionNumberPlaceholder: 'Enter issuance decision number',
  issueDateLabel: 'Issue date',
  issueDatePlaceholder: 'Enter issue date',

  // Classification options
  classification_good: 'Good',
  classification_average: 'Average',
  classification_fair: 'Fair',

  // Degree type options
  degreeType_bachelor: 'Bachelor',
  degreeType_engineer: 'Engineer',
  degreeType_master: 'Master',
  degreeType_doctorate: 'Doctorate',

  // Table headers
  code: 'ID',
  certificateCode: 'Certificate code',
  eventType: 'Event type',
  issueDate: 'Issue date',
  revokeDate: 'Revoke date',
  actions: 'Actions',

  // Event type labels
  eventTypeIssued: 'Certificate issued',
  eventTypeRevoked: 'Certificate revoked',

  // Status labels
  status: 'Status',
  status_active: 'Active',
  status_expired: 'Expired',
  status_revoked: 'Revoked',

  // Empty state
  noCertificatesYet: 'No certificates yet',

  // Notifications
  downloadSuccess: 'Download successful',
  downloadFailed: 'Download failed',
  viewSuccess: 'Opened certificate in a new tab',
  createCertificateSuccess: 'Certificate created successfully',

  // Certificate Detail Modal
  certificateDetailTitle: 'Certificate Details',
  certificateDetailDescription: 'View detailed information about this certificate',

  // Holder Information Section
  holderInformation: 'Holder Information',
  holderFullName: 'Full Name',
  studentCode: 'Student Code',
  programName: 'Program Name',
  major: 'Major',
  degreeType: 'Degree Type',
  classification: 'Classification',
  gpa: 'GPA',
  graduationYear: 'Graduation Year',

  // Certificate Information Section
  certificateInformation: 'Certificate Information',
  certificateCode: 'Certificate Code',
  tokenId: 'Token ID',
  issueDecisionNumber: 'Decision Number',
  issueDate: 'Issue Date',
  issuedAt: 'Issued At',
  expiresAt: 'Expires At',

  // Blockchain Information Section
  blockchainInformation: 'Blockchain Information',
  certificateCodeHash: 'Certificate Code Hash',
  documentHash: 'Document Hash',
  holderWallet: 'Holder Wallet',
  issuerWallet: 'Issuer Wallet',
  transactionHash: 'Transaction Hash',
  metadataUri: 'Metadata URI',
  documentUri: 'Document URI',

  // Status
  statusLabel: 'Status',
  active: 'Active',
  expired: 'Expired',
  revoked: 'Revoked',

  // Loading & Error States
  loadingCertificate: 'Loading certificate details...',
  certificateNotFound: 'Certificate not found',
  errorLoadingCertificate: 'Error loading certificate details',

  // Actions
  viewDocument: 'View Document',
  viewMetadata: 'View Metadata',

  // Revoke
  revocationReason: 'Revocation Reason',
  revokeCertificate: 'Revoke Certificate',
  revokeCertificateTitle: 'Revoke Certificate',
  revokeCertificateDescription:
    'Revoke this certificate from the blockchain. This action cannot be undone.',
  revokeWarning: 'Warning: This action cannot be undone',
  revokeWarningDescription:
    'The certificate will be permanently revoked on the blockchain and cannot be recovered.',
  revocationReasonPlaceholder: 'Enter the reason for revoking this certificate...',
  revocationReasonHint:
    'The revocation reason will be stored on the blockchain and cannot be changed.',
  reasonRequired: 'Please enter a reason for revocation',
  validationError: 'Validation Error',
  revoking: 'Revoking...',
  revokeSuccess: 'Revocation Successful',
  revokeSuccessDescription: 'Certificate has been revoked successfully',
  revokeFailed: 'Revocation Failed',
  revokeFailedDescription: 'Unable to revoke certificate. Please try again.',
} as const;

export default certificates;
