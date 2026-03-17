export const applicationsEn = {
  breadcrumbs: {
    home: "Home",
    myApplications: "My Applications",
    transferToResearcher: "Transfer to Researcher",
    statisticalDataRequest: "Statistical Data Request",
  },
  transferToResearcher: {
    title: "Transfer to Researcher",
    instructions: "Instructions",
    userDetails: "User Details",
    steps: {
      step1: "1",
      step2: "2",
      step3: "3",
    },
    stepDescriptions: {
      step1: "Read service instructions",
      step2: "Review your details",
      step3: "Fill and submit the form",
    },
    form: {
      reason: "Reason for Transfer",
      reasonPlaceholder: "Enter the reason for transfer",
      attachment: "Attachment",
      attachmentPdfOnly: "Upload PDF files only",
      confirmation:
        "I acknowledge that I have read the instructions and agree to the transfer request",
      submit: "Submit",
      errorMessages: {
        reasonRequired: "Reason for transfer is required",
        reasonMinLength: "Reason must be at least 2 characters",
        attachmentRequired: "Attachment is required",
        acknowledgementRequired: "You must acknowledge the instructions",
      },
    },
    toast: {
      success: "Request submitted successfully",
      error: "An error occurred while submitting the request",
    },
  },
  myApplications: {
    title: "My Applications",
    search: "Search",
    searchPlaceholder: "Search applications",
    dateFilter: "Date",
    fromDate: "From Date",
    toDate: "To Date",
    empty: "No applications found",
    table: {
      id: "ID",
      status: "Status",
      createdAt: "Created At",
    },
    statuses: {
      draft: "Draft",
      submitted: "Submitted",
      active: "Active",
      paused: "Paused",
      completed: "Completed",
      cancelled: "Cancelled",
      rejected: "Rejected",
      failed: "Failed",
      archived: "Archived",
    },
  },
  applicationDetails: {
    title: "Application Details",
    applicationNumber: "Application Number",
    reason: "Reason",
    attachment: "Attachment",
    downloadAttachment: "Download Attachment",
  },
};
