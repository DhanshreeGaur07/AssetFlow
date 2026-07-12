export type AssetStatus = "Available" | "Allocated" | "Maintenance" | "Retired";

export type DepartmentName =
  | "IT"
  | "Engineering"
  | "Sales"
  | "Marketing"
  | "Operations"
  | "Finance"
  | "HR";

export interface Department {
  id: string;
  name: DepartmentName;
  head: string;
  parentDept: string | null;
  status: "Active" | "Inactive";
  employeeCount: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  assetCount: number;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: DepartmentName;
  status: "Active" | "Inactive";
  avatar: string;
}

export interface Asset {
  id: string;
  tag: string;
  name: string;
  category: string;
  status: AssetStatus;
  department: DepartmentName | null;
  location: string;
  serialNumber: string;
  make: string;
  model: string;
  purchaseDate: string;
  condition: "Excellent" | "Good" | "Fair" | "Poor";
  assignedTo: string | null;
  lastAuditDate: string;
  utilizationDays: number;
  ageMonths: number;
  repairCount: number;
  predictedFailureRisk: "Low" | "Medium" | "High";
}

export interface AllocationRecord {
  id: string;
  assetTag: string;
  assetName: string;
  assignedTo: string;
  department: DepartmentName;
  assignedDate: string;
  returnedDate: string | null;
  condition: "Excellent" | "Good" | "Fair" | "Returned";
  notes: string;
}

export interface TransferRequest {
  id: string;
  assetTag: string;
  assetName: string;
  fromEmployee: string;
  toEmployee: string;
  fromDepartment: DepartmentName;
  toDepartment: DepartmentName;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  requestDate: string;
}

export interface BookingSlot {
  id: string;
  resourceId: string;
  resourceName: string;
  date: string;
  startTime: string;
  endTime: string;
  bookedBy: string;
  purpose: string;
  status: "Confirmed" | "Pending" | "Cancelled";
}

export interface Resource {
  id: string;
  name: string;
  type: "Conference Room" | "Meeting Room" | "Equipment" | "Vehicle";
  capacity: number;
  equipment: string[];
  location: string;
  status: "Available" | "Booked" | "Maintenance";
}

export interface MaintenanceCard {
  id: string;
  assetTag: string;
  assetName: string;
  issue: string;
  status: "Pending" | "Approved" | "Technician Assigned" | "In Progress" | "Resolved";
  priority: "Low" | "Medium" | "High" | "Critical";
  reportedDate: string;
  reportedBy: string;
  technician: string | null;
  estimatedCost: number;
  category: string;
}

export interface AuditRecord {
  id: string;
  assetTag: string;
  assetName: string;
  expectedLocation: string;
  actualLocation: string | null;
  verificationStatus: "Verified" | "Missing" | "Damaged" | "Pending";
  verifiedBy: string | null;
  verifiedDate: string | null;
  notes: string;
  anomalyFlagged: boolean;
  anomalyReason: string | null;
}

export interface AuditCycle {
  id: string;
  name: string;
  department: DepartmentName;
  startDate: string;
  endDate: string;
  totalAssets: number;
  verified: number;
  missing: number;
  damaged: number;
  pending: number;
  status: "Active" | "Closed";
}

export interface ActivityLog {
  id: string;
  type: "allocation" | "transfer" | "booking" | "maintenance" | "audit" | "alert" | "approval";
  message: string;
  timestamp: string;
  actor: string;
  icon: string;
}

export interface Notification {
  id: string;
  type: "alert" | "approval" | "booking" | "info" | "warning";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ParsedInvoiceData {
  make: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  vendor: string;
  amount: string;
  confidence: number;
}
