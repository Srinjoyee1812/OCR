export interface AdminPatient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female";
  email: string;
  registered: string;
  lastLogin: string;
  totalReports: number;
  healthStatus: "Normal" | "Needs Attention" | "Critical";
}

export interface UploadedReport {
  uploadId: string;
  patientName: string;
  patientId: string;
  reportType: string;
  fileName: string;
  uploadedAt: string;
  ocrStatus: "Success" | "Pending" | "Failed";
  processingTime: string;
  summaryGenerated: boolean;
  status: "Finalized" | "Processing" | "Failed";
  uploadedBy: string;
  pdfGenerated: boolean;
}

export interface OcrLog {
  jobId: string;
  uploadTime: string;
  startTime: string;
  endTime: string;
  duration: string;
  confidence: number;
  parser: string;
  parameters: number;
  status: "Success" | "Failed" | "Running";
  error?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: "Admin" | "Lab Tech" | "Patient" | "System";
  action: string;
  patientId?: string;
  reportId?: string;
  ipAddress: string;
  status: "Success" | "Failed";
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Lab Tech" | "Patient";
  status: "Active" | "Suspended";
  lastActive: string;
}

export const adminStats = {
  totalPatients: 1284,
  totalReports: 8423,
  processedToday: 142,
  ocrSuccessRate: 96.4,
  pendingReports: 23,
  failedOcrJobs: 7,
  avgProcessingTime: "12.4s",
};

export const adminPatients: AdminPatient[] = [
  { id: "P-8821", name: "Alex Rivers", age: 34, gender: "Male", email: "alex.rivers@hemacare.app", registered: "Jan 12, 2023", lastLogin: "Oct 24, 2023", totalReports: 14, healthStatus: "Needs Attention" },
  { id: "P-8822", name: "Maya Chen", age: 29, gender: "Female", email: "maya.chen@hemacare.app", registered: "Feb 03, 2023", lastLogin: "Oct 22, 2023", totalReports: 9, healthStatus: "Normal" },
  { id: "P-8823", name: "Daniel Park", age: 47, gender: "Male", email: "daniel.park@hemacare.app", registered: "Mar 18, 2023", lastLogin: "Oct 20, 2023", totalReports: 21, healthStatus: "Critical" },
  { id: "P-8824", name: "Sofia Alvarez", age: 38, gender: "Female", email: "sofia.alvarez@hemacare.app", registered: "Apr 09, 2023", lastLogin: "Oct 25, 2023", totalReports: 7, healthStatus: "Normal" },
  { id: "P-8825", name: "Jordan Blake", age: 52, gender: "Male", email: "jordan.blake@hemacare.app", registered: "May 22, 2023", lastLogin: "Oct 18, 2023", totalReports: 17, healthStatus: "Needs Attention" },
  { id: "P-8826", name: "Priya Nair", age: 31, gender: "Female", email: "priya.nair@hemacare.app", registered: "Jun 14, 2023", lastLogin: "Oct 26, 2023", totalReports: 5, healthStatus: "Normal" },
  { id: "P-8827", name: "Liam O'Connor", age: 41, gender: "Male", email: "liam.oconnor@hemacare.app", registered: "Jul 02, 2023", lastLogin: "Oct 23, 2023", totalReports: 11, healthStatus: "Normal" },
  { id: "P-8828", name: "Emma Watson", age: 26, gender: "Female", email: "emma.watson@hemacare.app", registered: "Aug 19, 2023", lastLogin: "Oct 24, 2023", totalReports: 4, healthStatus: "Normal" },
];

export const uploadedReports: UploadedReport[] = [
  { uploadId: "U-10421", patientName: "Alex Rivers", patientId: "P-8821", reportType: "CBC", fileName: "alex_cbc_oct24.pdf", uploadedAt: "Oct 24, 2023 09:14", ocrStatus: "Success", processingTime: "11.2s", summaryGenerated: true, status: "Finalized", uploadedBy: "Lab Tech 02", pdfGenerated: true },
  { uploadId: "U-10422", patientName: "Maya Chen", patientId: "P-8822", reportType: "Lipid Profile", fileName: "maya_lipid_oct22.pdf", uploadedAt: "Oct 22, 2023 14:31", ocrStatus: "Success", processingTime: "9.8s", summaryGenerated: true, status: "Finalized", uploadedBy: "Lab Tech 01", pdfGenerated: true },
  { uploadId: "U-10423", patientName: "Daniel Park", patientId: "P-8823", reportType: "Metabolic Panel", fileName: "daniel_metab_oct20.pdf", uploadedAt: "Oct 20, 2023 11:02", ocrStatus: "Failed", processingTime: "—", summaryGenerated: false, status: "Failed", uploadedBy: "Lab Tech 03", pdfGenerated: false },
  { uploadId: "U-10424", patientName: "Sofia Alvarez", patientId: "P-8824", reportType: "ECG", fileName: "sofia_ecg_oct25.pdf", uploadedAt: "Oct 25, 2023 08:45", ocrStatus: "Success", processingTime: "14.6s", summaryGenerated: true, status: "Finalized", uploadedBy: "Lab Tech 02", pdfGenerated: true },
  { uploadId: "U-10425", patientName: "Jordan Blake", patientId: "P-8825", reportType: "X-Ray", fileName: "jordan_xray_oct18.pdf", uploadedAt: "Oct 18, 2023 16:22", ocrStatus: "Success", processingTime: "18.1s", summaryGenerated: true, status: "Finalized", uploadedBy: "Lab Tech 04", pdfGenerated: true },
  { uploadId: "U-10426", patientName: "Priya Nair", patientId: "P-8826", reportType: "CBC", fileName: "priya_cbc_oct26.pdf", uploadedAt: "Oct 26, 2023 10:11", ocrStatus: "Pending", processingTime: "—", summaryGenerated: false, status: "Processing", uploadedBy: "Lab Tech 01", pdfGenerated: false },
];

export const ocrLogs: OcrLog[] = [
  { jobId: "OCR-55012", uploadTime: "Oct 24 09:14:02", startTime: "09:14:03", endTime: "09:14:14", duration: "11.2s", confidence: 98.4, parser: "MedicalPDF v2.3", parameters: 24, status: "Success" },
  { jobId: "OCR-55013", uploadTime: "Oct 22 14:31:09", startTime: "14:31:10", endTime: "14:31:19", duration: "9.8s", confidence: 97.1, parser: "MedicalPDF v2.3", parameters: 18, status: "Success" },
  { jobId: "OCR-55014", uploadTime: "Oct 20 11:02:44", startTime: "11:02:45", endTime: "11:02:50", duration: "—", confidence: 0, parser: "MedicalPDF v2.3", parameters: 0, status: "Failed", error: "Unsupported file encoding" },
  { jobId: "OCR-55015", uploadTime: "Oct 25 08:45:00", startTime: "08:45:01", endTime: "08:45:15", duration: "14.6s", confidence: 95.6, parser: "ECG-OCR v1.2", parameters: 12, status: "Success" },
  { jobId: "OCR-55016", uploadTime: "Oct 26 10:11:31", startTime: "10:11:32", endTime: "—", duration: "—", confidence: 0, parser: "MedicalPDF v2.3", parameters: 0, status: "Running" },
];

export const auditLogs: AuditLog[] = [
  { id: "A-90021", timestamp: "Oct 26 10:11:31", user: "labtech01@hemacare.app", role: "Lab Tech", action: "Report Uploaded", patientId: "P-8826", reportId: "U-10426", ipAddress: "192.168.1.42", status: "Success" },
  { id: "A-90022", timestamp: "Oct 25 08:45:00", user: "labtech02@hemacare.app", role: "Lab Tech", action: "OCR Completed", patientId: "P-8824", reportId: "U-10424", ipAddress: "192.168.1.51", status: "Success" },
  { id: "A-90023", timestamp: "Oct 24 09:14:14", user: "system", role: "System", action: "Summary Generated", patientId: "P-8821", reportId: "U-10421", ipAddress: "—", status: "Success" },
  { id: "A-90024", timestamp: "Oct 24 08:50:02", user: "alex.rivers@hemacare.app", role: "Patient", action: "Login", ipAddress: "73.110.4.21", status: "Success" },
  { id: "A-90025", timestamp: "Oct 20 11:02:50", user: "labtech03@hemacare.app", role: "Lab Tech", action: "OCR Started", patientId: "P-8823", reportId: "U-10423", ipAddress: "192.168.1.66", status: "Failed" },
  { id: "A-90026", timestamp: "Oct 19 17:32:11", user: "admin@hemacare.app", role: "Admin", action: "Report Deleted", patientId: "P-8825", reportId: "U-10398", ipAddress: "10.0.0.4", status: "Success" },
  { id: "A-90027", timestamp: "Oct 18 16:30:45", user: "jordan.blake@hemacare.app", role: "Patient", action: "PDF Downloaded", patientId: "P-8825", reportId: "U-10425", ipAddress: "98.220.5.12", status: "Success" },
];

export const adminUsers: AdminUser[] = [
  { id: "U-001", name: "Dr. Helena Cruz", email: "admin@hemacare.app", role: "Admin", status: "Active", lastActive: "Oct 26, 2023" },
  { id: "U-002", name: "Marco Silva", email: "labtech01@hemacare.app", role: "Lab Tech", status: "Active", lastActive: "Oct 26, 2023" },
  { id: "U-003", name: "Aisha Khan", email: "labtech02@hemacare.app", role: "Lab Tech", status: "Active", lastActive: "Oct 25, 2023" },
  { id: "U-004", name: "Tom Becker", email: "labtech03@hemacare.app", role: "Lab Tech", status: "Suspended", lastActive: "Oct 20, 2023" },
  { id: "U-005", name: "Alex Rivers", email: "alex.rivers@hemacare.app", role: "Patient", status: "Active", lastActive: "Oct 24, 2023" },
];

export const uploadTrends = [
  { day: "Mon", uploads: 84 },
  { day: "Tue", uploads: 102 },
  { day: "Wed", uploads: 96 },
  { day: "Thu", uploads: 118 },
  { day: "Fri", uploads: 142 },
  { day: "Sat", uploads: 76 },
  { day: "Sun", uploads: 54 },
];

export const reportTypeDistribution = [
  { type: "CBC", value: 38 },
  { type: "Lipid", value: 22 },
  { type: "Metabolic", value: 18 },
  { type: "ECG", value: 12 },
  { type: "X-Ray", value: 10 },
];

export const patientTimeline = (patientId: string): UploadedReport[] =>
  uploadedReports.filter((r) => r.patientId === patientId).concat(
    patientId === "P-8821"
      ? [
          { uploadId: "U-10380", patientName: "Alex Rivers", patientId: "P-8821", reportType: "Lipid Profile", fileName: "alex_lipid_aug12.pdf", uploadedAt: "Aug 12, 2023 10:21", ocrStatus: "Success", processingTime: "10.4s", summaryGenerated: true, status: "Finalized", uploadedBy: "Lab Tech 01", pdfGenerated: true },
          { uploadId: "U-10310", patientName: "Alex Rivers", patientId: "P-8821", reportType: "CBC", fileName: "alex_cbc_may03.pdf", uploadedAt: "May 03, 2023 13:02", ocrStatus: "Success", processingTime: "9.1s", summaryGenerated: true, status: "Finalized", uploadedBy: "Lab Tech 02", pdfGenerated: true },
        ]
      : []
  );
