import type {
  Asset,
  AllocationRecord,
  TransferRequest,
  BookingSlot,
  Resource,
  MaintenanceCard,
  AuditRecord,
  AuditCycle,
  ActivityLog,
  Notification,
  Department,
  Category,
  Employee,
} from "@/types";

export const departments: Department[] = [
  { id: "dep-1", name: "IT", head: "Arjun Mehta", parentDept: null, status: "Active", employeeCount: 42 },
  { id: "dep-2", name: "Engineering", head: "Sarah Chen", parentDept: null, status: "Active", employeeCount: 58 },
  { id: "dep-3", name: "Sales", head: "Marcus Brown", parentDept: "Operations", status: "Active", employeeCount: 31 },
  { id: "dep-4", name: "Marketing", head: "Priya Shah", parentDept: "Operations", status: "Active", employeeCount: 24 },
  { id: "dep-5", name: "Operations", head: "David Kim", parentDept: null, status: "Active", employeeCount: 36 },
  { id: "dep-6", name: "Finance", head: "Elena Vasquez", parentDept: null, status: "Active", employeeCount: 18 },
  { id: "dep-7", name: "HR", head: "James Wilson", parentDept: null, status: "Inactive", employeeCount: 12 },
];

export const categories: Category[] = [
  { id: "cat-1", name: "Laptops", description: "Portable computing devices", icon: "Laptop", assetCount: 84 },
  { id: "cat-2", name: "Desktops", description: "Workstation computers", icon: "Monitor", assetCount: 46 },
  { id: "cat-3", name: "Monitors", description: "Display screens", icon: "Monitor", assetCount: 62 },
  { id: "cat-4", name: "Printers", description: "Printing equipment", icon: "Printer", assetCount: 14 },
  { id: "cat-5", name: "Networking", description: "Network equipment", icon: "Network", assetCount: 28 },
  { id: "cat-6", name: "Furniture", description: "Office furniture", icon: "Armchair", assetCount: 120 },
  { id: "cat-7", name: "Conference Rooms", description: "Meeting spaces", icon: "DoorClosed", assetCount: 8 },
];

export const employees: Employee[] = [
  { id: "emp-1", name: "Priya Shah", email: "priya.shah@assetflow.io", role: "Marketing Lead", department: "Marketing", status: "Active", avatar: "PS" },
  { id: "emp-2", name: "Arjun Mehta", email: "arjun.mehta@assetflow.io", role: "IT Manager", department: "IT", status: "Active", avatar: "AM" },
  { id: "emp-3", name: "Sarah Chen", email: "sarah.chen@assetflow.io", role: "VP Engineering", department: "Engineering", status: "Active", avatar: "SC" },
  { id: "emp-4", name: "Marcus Brown", email: "marcus.brown@assetflow.io", role: "Sales Director", department: "Sales", status: "Active", avatar: "MB" },
  { id: "emp-5", name: "David Kim", email: "david.kim@assetflow.io", role: "COO", department: "Operations", status: "Active", avatar: "DK" },
  { id: "emp-6", name: "Elena Vasquez", email: "elena.v@assetflow.io", role: "CFO", department: "Finance", status: "Active", avatar: "EV" },
  { id: "emp-7", name: "James Wilson", email: "james.w@assetflow.io", role: "HR Manager", department: "HR", status: "Inactive", avatar: "JW" },
  { id: "emp-8", name: "Lisa Anderson", email: "lisa.a@assetflow.io", role: "Senior Engineer", department: "Engineering", status: "Active", avatar: "LA" },
  { id: "emp-9", name: "Tom Garcia", email: "tom.garcia@assetflow.io", role: "Sales Rep", department: "Sales", status: "Active", avatar: "TG" },
  { id: "emp-10", name: "Nina Patel", email: "nina.patel@assetflow.io", role: "IT Support", department: "IT", status: "Active", avatar: "NP" },
  { id: "emp-11", name: "Robert Lee", email: "robert.lee@assetflow.io", role: "Marketing Analyst", department: "Marketing", status: "Active", avatar: "RL" },
  { id: "emp-12", name: "Anna Kowalski", email: "anna.k@assetflow.io", role: "Financial Analyst", department: "Finance", status: "Active", avatar: "AK" },
];

export const assets: Asset[] = [
  { id: "ast-1", tag: "AF-0012", name: "Dell Latitude 5540", category: "Laptops", status: "Available", department: null, location: "Bangalore - Storage A", serialNumber: "DL5540-89210", make: "Dell", model: "Latitude 5540", purchaseDate: "2024-03-15", condition: "Excellent", assignedTo: null, lastAuditDate: "2026-06-01", utilizationDays: 320, ageMonths: 28, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-2", tag: "AF-0114", name: "Dell XPS 15", category: "Laptops", status: "Allocated", department: "Marketing", location: "Bangalore - Floor 3", serialNumber: "DXPS15-44120", make: "Dell", model: "XPS 15 9530", purchaseDate: "2023-08-20", condition: "Good", assignedTo: "Priya Shah", lastAuditDate: "2026-06-01", utilizationDays: 410, ageMonths: 35, repairCount: 1, predictedFailureRisk: "Medium" },
  { id: "ast-3", tag: "AF-0018", name: "MacBook Pro 16", category: "Laptops", status: "Allocated", department: "Engineering", location: "Bangalore - Floor 4", serialNumber: "MBP16-77332", make: "Apple", model: "MacBook Pro 16 M2", purchaseDate: "2023-11-10", condition: "Excellent", assignedTo: "Sarah Chen", lastAuditDate: "2026-06-01", utilizationDays: 380, ageMonths: 32, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-4", tag: "AF-0021", name: "HP EliteDesk 800", category: "Desktops", status: "Maintenance", department: "IT", location: "Bangalore - IT Lab", serialNumber: "HP800-55201", make: "HP", model: "EliteDesk 800 G9", purchaseDate: "2022-01-05", condition: "Fair", assignedTo: null, lastAuditDate: "2026-05-15", utilizationDays: 500, ageMonths: 53, repairCount: 3, predictedFailureRisk: "High" },
  { id: "ast-5", tag: "AF-0035", name: 'Dell UltraSharp U2723QE', category: "Monitors", status: "Available", department: null, location: "Bangalore - Storage B", serialNumber: "DUS27-11902", make: "Dell", model: "UltraSharp U2723QE", purchaseDate: "2024-06-12", condition: "Excellent", assignedTo: null, lastAuditDate: "2026-06-01", utilizationDays: 200, ageMonths: 25, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-6", tag: "AF-0042", name: "Cisco Catalyst 9300", category: "Networking", status: "Available", department: null, location: "Bangalore - Server Room", serialNumber: "CSC9300-88401", make: "Cisco", model: "Catalyst 9300", purchaseDate: "2023-02-28", condition: "Good", assignedTo: null, lastAuditDate: "2026-06-01", utilizationDays: 360, ageMonths: 41, repairCount: 1, predictedFailureRisk: "Medium" },
  { id: "ast-7", tag: "AF-0056", name: "HP LaserJet Pro M404", category: "Printers", status: "Allocated", department: "Sales", location: "Bangalore - Floor 2", serialNumber: "HPLJ404-33001", make: "HP", model: "LaserJet Pro M404", purchaseDate: "2021-09-14", condition: "Fair", assignedTo: "Marcus Brown", lastAuditDate: "2026-05-15", utilizationDays: 600, ageMonths: 57, repairCount: 4, predictedFailureRisk: "High" },
  { id: "ast-8", tag: "AF-0067", name: "Logitech Conference Cam", category: "Conference Rooms", status: "Available", department: null, location: "Bangalore - Room B2", serialNumber: "LGCC-78120", make: "Logitech", model: "Rally Bar", purchaseDate: "2024-01-20", condition: "Excellent", assignedTo: null, lastAuditDate: "2026-06-01", utilizationDays: 180, ageMonths: 30, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-9", tag: "AF-0078", name: "Standing Desk Pro", category: "Furniture", status: "Available", department: null, location: "Bangalore - Storage C", serialNumber: "SDP-22110", make: "Steelcase", model: "Series 7 Standing", purchaseDate: "2023-05-01", condition: "Good", assignedTo: null, lastAuditDate: "2026-06-01", utilizationDays: 280, ageMonths: 38, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-10", tag: "AF-0091", name: "MacBook Air M3", category: "Laptops", status: "Allocated", department: "Finance", location: "Bangalore - Floor 5", serialNumber: "MBA-M3-90234", make: "Apple", model: "MacBook Air 13 M3", purchaseDate: "2024-07-01", condition: "Excellent", assignedTo: "Elena Vasquez", lastAuditDate: "2026-06-01", utilizationDays: 120, ageMonths: 24, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-11", tag: "AF-0103", name: "Lenovo ThinkPad X1", category: "Laptops", status: "Available", department: null, location: "New York - Storage A", serialNumber: "TPX1-66002", make: "Lenovo", model: "ThinkPad X1 Carbon", purchaseDate: "2023-10-15", condition: "Good", assignedTo: null, lastAuditDate: "2026-05-20", utilizationDays: 340, ageMonths: 33, repairCount: 1, predictedFailureRisk: "Medium" },
  { id: "ast-12", tag: "AF-0115", name: "Dell PowerEdge R750", category: "Networking", status: "Allocated", department: "IT", location: "Bangalore - Server Room", serialNumber: "PE-R750-44001", make: "Dell", model: "PowerEdge R750", purchaseDate: "2022-06-20", condition: "Good", assignedTo: "Arjun Mehta", lastAuditDate: "2026-05-15", utilizationDays: 550, ageMonths: 48, repairCount: 2, predictedFailureRisk: "Medium" },
  { id: "ast-13", tag: "AF-0120", name: "Epson WorkForce WF", category: "Printers", status: "Maintenance", department: "Operations", location: "Bangalore - Floor 1", serialNumber: "EPWF-33012", make: "Epson", model: "WorkForce WF-7840", purchaseDate: "2021-03-10", condition: "Poor", assignedTo: null, lastAuditDate: "2026-04-20", utilizationDays: 640, ageMonths: 63, repairCount: 5, predictedFailureRisk: "High" },
  { id: "ast-14", tag: "AF-0131", name: "Samsung Odyssey G7", category: "Monitors", status: "Available", department: null, location: "Bangalore - Storage B", serialNumber: "SOG7-55021", make: "Samsung", model: "Odyssey G7 32", purchaseDate: "2024-02-14", condition: "Excellent", assignedTo: null, lastAuditDate: "2026-06-01", utilizationDays: 190, ageMonths: 29, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-15", tag: "AF-0142", name: "Apple Studio Display", category: "Monitors", status: "Allocated", department: "Engineering", location: "Bangalore - Floor 4", serialNumber: "ASD-89100", make: "Apple", model: "Studio Display 27", purchaseDate: "2023-12-01", condition: "Excellent", assignedTo: "Lisa Anderson", lastAuditDate: "2026-06-01", utilizationDays: 310, ageMonths: 31, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-16", tag: "AF-0156", name: "Surface Laptop 5", category: "Laptops", status: "Allocated", department: "Sales", location: "New York - Floor 8", serialNumber: "SL5-44321", make: "Microsoft", model: "Surface Laptop 5", purchaseDate: "2023-04-22", condition: "Good", assignedTo: "Tom Garcia", lastAuditDate: "2026-05-20", utilizationDays: 390, ageMonths: 39, repairCount: 1, predictedFailureRisk: "Medium" },
  { id: "ast-17", tag: "AF-0163", name: "Herman Miller Aeron", category: "Furniture", status: "Available", department: null, location: "London - Storage A", serialNumber: "HMA-11002", make: "Herman Miller", model: "Aeron Chair", purchaseDate: "2022-11-30", condition: "Good", assignedTo: null, lastAuditDate: "2026-04-15", utilizationDays: 450, ageMonths: 44, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-18", tag: "AF-0174", name: "Polycom Studio X30", category: "Conference Rooms", status: "Allocated", department: "Operations", location: "Bangalore - Room A1", serialNumber: "PCX30-77003", make: "Polycom", model: "Studio X30", purchaseDate: "2023-07-18", condition: "Good", assignedTo: "David Kim", lastAuditDate: "2026-06-01", utilizationDays: 260, ageMonths: 35, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-19", tag: "AF-0188", name: "Synology DS923+", category: "Networking", status: "Available", department: null, location: "Bangalore - Server Room", serialNumber: "SNL923-22004", make: "Synology", model: "DS923+", purchaseDate: "2024-05-10", condition: "Excellent", assignedTo: null, lastAuditDate: "2026-06-01", utilizationDays: 150, ageMonths: 26, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-20", tag: "AF-0199", name: "iPad Pro 12.9", category: "Laptops", status: "Allocated", department: "Marketing", location: "Bangalore - Floor 3", serialNumber: "IPP129-66007", make: "Apple", model: "iPad Pro 12.9 M2", purchaseDate: "2023-06-05", condition: "Good", assignedTo: "Robert Lee", lastAuditDate: "2026-06-01", utilizationDays: 370, ageMonths: 37, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-21", tag: "AF-0203", name: "Aruba 2930F Switch", category: "Networking", status: "Maintenance", department: "IT", location: "New York - Server Room", serialNumber: "AR2930-55008", make: "Aruba", model: "2930F 48G", purchaseDate: "2021-12-01", condition: "Fair", assignedTo: null, lastAuditDate: "2026-04-10", utilizationDays: 580, ageMonths: 55, repairCount: 3, predictedFailureRisk: "High" },
  { id: "ast-22", tag: "AF-0215", name: "Canon imageRUNNER 2630", category: "Printers", status: "Available", department: null, location: "Bangalore - Floor 1", serialNumber: "CR2630-88009", make: "Canon", model: "imageRUNNER 2630i", purchaseDate: "2024-04-18", condition: "Excellent", assignedTo: null, lastAuditDate: "2026-06-01", utilizationDays: 170, ageMonths: 27, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-23", tag: "AF-0228", name: "ASUS ProArt PA278CV", category: "Monitors", status: "Allocated", department: "Marketing", location: "Bangalore - Floor 3", serialNumber: "APA278-33010", make: "ASUS", model: "ProArt PA278CV", purchaseDate: "2023-09-25", condition: "Good", assignedTo: "Priya Shah", lastAuditDate: "2026-06-01", utilizationDays: 350, ageMonths: 33, repairCount: 0, predictedFailureRisk: "Low" },
  { id: "ast-24", tag: "AF-0234", name: "ThinkVision T27i-20", category: "Monitors", status: "Available", department: null, location: "New York - Storage B", serialNumber: "TV27-110011", make: "Lenovo", model: "ThinkVision T27i-20", purchaseDate: "2022-08-10", condition: "Good", assignedTo: null, lastAuditDate: "2026-05-20", utilizationDays: 440, ageMonths: 47, repairCount: 1, predictedFailureRisk: "Medium" },
  { id: "ast-25", tag: "AF-0240", name: "iMac 24 M3", category: "Desktops", status: "Allocated", department: "Marketing", location: "Bangalore - Floor 3", serialNumber: "IMAC24-77012", make: "Apple", model: "iMac 24 M3", purchaseDate: "2024-03-01", condition: "Excellent", assignedTo: "Nina Patel", lastAuditDate: "2026-06-01", utilizationDays: 220, ageMonths: 28, repairCount: 0, predictedFailureRisk: "Low" },
];

export const allocationHistory: AllocationRecord[] = [
  { id: "alloc-1", assetTag: "AF-0114", assetName: "Dell XPS 15", assignedTo: "Priya Shah", department: "Marketing", assignedDate: "2024-01-15", returnedDate: null, condition: "Good", notes: "Primary work laptop" },
  { id: "alloc-2", assetTag: "AF-0114", assetName: "Dell XPS 15", assignedTo: "Tom Garcia", department: "Sales", assignedDate: "2023-06-01", returnedDate: "2024-01-10", condition: "Returned", notes: "Returned for upgrade cycle" },
  { id: "alloc-3", assetTag: "AF-0114", assetName: "Dell XPS 15", assignedTo: "Marcus Brown", department: "Sales", assignedDate: "2023-02-20", returnedDate: "2023-05-28", condition: "Returned", notes: "Temporary allocation during onboarding" },
  { id: "alloc-4", assetTag: "AF-0018", assetName: "MacBook Pro 16", assignedTo: "Sarah Chen", department: "Engineering", assignedDate: "2024-02-01", returnedDate: null, condition: "Excellent", notes: "Assigned for engineering work" },
  { id: "alloc-5", assetTag: "AF-0018", assetName: "MacBook Pro 16", assignedTo: "Lisa Anderson", department: "Engineering", assignedDate: "2023-11-15", returnedDate: "2024-01-25", condition: "Returned", notes: "Transferred to Sarah upon promotion" },
  { id: "alloc-6", assetTag: "AF-0056", assetName: "HP LaserJet Pro M404", assignedTo: "Marcus Brown", department: "Sales", assignedDate: "2022-03-10", returnedDate: null, condition: "Fair", notes: "Department printer - shared resource" },
];

export const transferRequests: TransferRequest[] = [
  { id: "trf-1", assetTag: "AF-0114", assetName: "Dell XPS 15", fromEmployee: "Priya Shah", toEmployee: "Lisa Anderson", fromDepartment: "Marketing", toDepartment: "Engineering", reason: "Project transition - asset follows team member for continuity", status: "Pending", requestDate: "2026-07-10" },
  { id: "trf-2", assetTag: "AF-0163", assetName: "Surface Laptop 5", fromEmployee: "Tom Garcia", toEmployee: "Robert Lee", fromDepartment: "Sales", toDepartment: "Marketing", reason: "Cross-department project collaboration", status: "Pending", requestDate: "2026-07-11" },
  { id: "trf-3", assetTag: "AF-0215", assetName: "Aruba 2930F Switch", fromEmployee: "Arjun Mehta", toEmployee: "Nina Patel", fromDepartment: "IT", toDepartment: "IT", reason: "Move to New York office for network expansion", status: "Approved", requestDate: "2026-07-05" },
];

export const resources: Resource[] = [
  { id: "res-1", name: "Conference Room A1", type: "Conference Room", capacity: 20, equipment: ["Projector", "Video Conf", "Whiteboard", "Audio System"], location: "Bangalore - Floor 2", status: "Booked" },
  { id: "res-2", name: "Conference Room B2", type: "Conference Room", capacity: 12, equipment: ["TV Display", "Video Conf", "Whiteboard"], location: "Bangalore - Floor 3", status: "Available" },
  { id: "res-3", name: "Meeting Room C3", type: "Meeting Room", capacity: 8, equipment: ["TV Display", "Whiteboard"], location: "Bangalore - Floor 4", status: "Available" },
  { id: "res-4", name: "Boardroom D1", type: "Conference Room", capacity: 30, equipment: ["Projector", "Video Conf", "Audio System", "Catering Space"], location: "Bangalore - Floor 5", status: "Booked" },
  { id: "res-5", name: "Huddle Room E2", type: "Meeting Room", capacity: 4, equipment: ["Video Conf"], location: "Bangalore - Floor 3", status: "Available" },
  { id: "res-6", name: "Training Room F1", type: "Conference Room", capacity: 50, equipment: ["Projector", "Audio System", "Whiteboard", "Microphones"], location: "Bangalore - Floor 1", status: "Maintenance" },
];

export const bookingSlots: BookingSlot[] = [
  { id: "bkg-1", resourceId: "res-2", resourceName: "Conference Room B2", date: "2026-07-12", startTime: "09:00", endTime: "10:00", bookedBy: "Sarah Chen", purpose: "Engineering Sprint Planning", status: "Confirmed" },
  { id: "bkg-2", resourceId: "res-2", resourceName: "Conference Room B2", date: "2026-07-12", startTime: "11:00", endTime: "12:00", bookedBy: "Marcus Brown", purpose: "Quarterly Sales Review", status: "Confirmed" },
  { id: "bkg-3", resourceId: "res-2", resourceName: "Conference Room B2", date: "2026-07-12", startTime: "14:00", endTime: "15:00", bookedBy: "Priya Shah", purpose: "Marketing Campaign Brief", status: "Confirmed" },
  { id: "bkg-4", resourceId: "res-2", resourceName: "Conference Room B2", date: "2026-07-12", startTime: "16:00", endTime: "17:00", bookedBy: "Elena Vasquez", purpose: "Budget Planning Meeting", status: "Confirmed" },
  { id: "bkg-5", resourceId: "res-1", resourceName: "Conference Room A1", date: "2026-07-12", startTime: "09:30", endTime: "11:00", bookedBy: "David Kim", purpose: "Operations All-Hands", status: "Confirmed" },
  { id: "bkg-6", resourceId: "res-1", resourceName: "Conference Room A1", date: "2026-07-12", startTime: "13:00", endTime: "14:30", bookedBy: "Arjun Mehta", purpose: "IT Infrastructure Review", status: "Confirmed" },
  { id: "bkg-7", resourceId: "res-4", resourceName: "Boardroom D1", date: "2026-07-12", startTime: "10:00", endTime: "12:00", bookedBy: "Sarah Chen", purpose: "Board Meeting", status: "Confirmed" },
];

export const maintenanceCards: MaintenanceCard[] = [
  { id: "mnt-1", assetTag: "AF-0021", assetName: "HP EliteDesk 800", issue: "Overheating - fan failure causing shutdowns", status: "Pending", priority: "High", reportedDate: "2026-07-08", reportedBy: "Nina Patel", technician: null, estimatedCost: 320, category: "Desktops" },
  { id: "mnt-2", assetTag: "AF-0056", assetName: "HP LaserJet Pro M404", issue: "Paper jam recurring - rollers worn out", status: "Pending", priority: "Medium", reportedDate: "2026-07-09", reportedBy: "Tom Garcia", technician: null, estimatedCost: 85, category: "Printers" },
  { id: "mnt-3", assetTag: "AF-0120", assetName: "Epson WorkForce WF", issue: "Noisy compressor during operation", status: "Approved", priority: "Low", reportedDate: "2026-07-07", reportedBy: "Marcus Brown", technician: null, estimatedCost: 150, category: "Printers" },
  { id: "mnt-4", assetTag: "AF-0215", assetName: "Aruba 2930F Switch", issue: "Intermittent port failures - suspected firmware issue", status: "Approved", priority: "Critical", reportedDate: "2026-07-06", reportedBy: "Arjun Mehta", technician: null, estimatedCost: 450, category: "Networking" },
  { id: "mnt-5", assetTag: "AF-0042", assetName: "Cisco Catalyst 9300", issue: "Firmware upgrade needed - security patches", status: "Technician Assigned", priority: "Medium", reportedDate: "2026-07-05", reportedBy: "Arjun Mehta", technician: "Raj Kumar (External)", estimatedCost: 200, category: "Networking" },
  { id: "mnt-6", assetTag: "AF-0131", assetName: "Epson WorkForce WF-7840", issue: "Parts ordered - print head replacement", status: "In Progress", priority: "Medium", reportedDate: "2026-07-03", reportedBy: "David Kim", technician: "Raj Kumar (External)", estimatedCost: 280, category: "Printers" },
  { id: "mnt-7", assetTag: "AF-0091", assetName: "MacBook Air M3", issue: "Battery replacement - degraded capacity", status: "In Progress", priority: "Low", reportedDate: "2026-07-02", reportedBy: "Elena Vasquez", technician: "Nina Patel (IT)", estimatedCost: 130, category: "Laptops" },
  { id: "mnt-8", assetTag: "AF-0035", assetName: "Dell UltraSharp U2723QE", issue: "Dead pixel cluster - panel replacement", status: "Resolved", priority: "Low", reportedDate: "2026-06-28", reportedBy: "Lisa Anderson", technician: "Nina Patel (IT)", estimatedCost: 0, category: "Monitors" },
  { id: "mnt-9", assetTag: "AF-0067", assetName: "Logitech Conference Cam", issue: "Audio cutting out during calls", status: "Resolved", priority: "Medium", reportedDate: "2026-06-25", reportedBy: "David Kim", technician: "Nina Patel (IT)", estimatedCost: 50, category: "Conference Rooms" },
];

export const auditCycle: AuditCycle = {
  id: "aud-cycle-1",
  name: "Q3 2026 Audit - Engineering & IT",
  department: "Engineering",
  startDate: "2026-07-01",
  endDate: "2026-07-31",
  totalAssets: 89,
  verified: 72,
  missing: 2,
  damaged: 3,
  pending: 12,
  status: "Active",
};

export const auditRecords: AuditRecord[] = [
  { id: "aud-1", assetTag: "AF-0018", assetName: "MacBook Pro 16", expectedLocation: "Bangalore - Floor 4", actualLocation: "Bangalore - Floor 4", verificationStatus: "Verified", verifiedBy: "James Wilson", verifiedDate: "2026-07-03", notes: "Found at assigned desk, condition excellent", anomalyFlagged: false, anomalyReason: null },
  { id: "aud-2", assetTag: "AF-0114", assetName: "Dell XPS 15", expectedLocation: "Bangalore - Floor 3", actualLocation: "Bangalore - Floor 3", verificationStatus: "Verified", verifiedBy: "James Wilson", verifiedDate: "2026-07-03", notes: "With Priya Shah, working condition", anomalyFlagged: false, anomalyReason: null },
  { id: "aud-3", assetTag: "AF-0174", assetName: "Herman Miller Aeron", expectedLocation: "New York - Storage A", actualLocation: "London - Storage A", verificationStatus: "Missing", verifiedBy: null, verifiedDate: null, notes: "Not found at expected location", anomalyFlagged: true, anomalyReason: "Asset moved from New York to London office within 1 hour - physically impossible transfer detected" },
  { id: "aud-4", assetTag: "AF-0021", assetName: "HP EliteDesk 800", expectedLocation: "Bangalore - IT Lab", actualLocation: "Bangalore - IT Lab", verificationStatus: "Damaged", verifiedBy: "Nina Patel", verifiedDate: "2026-07-05", notes: "Casing cracked, fan visible damage", anomalyFlagged: false, anomalyReason: null },
  { id: "aud-5", assetTag: "AF-0056", assetName: "HP LaserJet Pro M404", expectedLocation: "Bangalore - Floor 2", actualLocation: "Bangalore - Floor 2", verificationStatus: "Verified", verifiedBy: "James Wilson", verifiedDate: "2026-07-04", notes: "Functional, minor wear on casing", anomalyFlagged: false, anomalyReason: null },
  { id: "aud-6", assetTag: "AF-0103", assetName: "MacBook Air M3", expectedLocation: "Bangalore - Floor 5", actualLocation: null, verificationStatus: "Pending", verifiedBy: null, verifiedDate: null, notes: "Awaiting verification", anomalyFlagged: false, anomalyReason: null },
  { id: "aud-7", assetTag: "AF-0163", assetName: "Surface Laptop 5", expectedLocation: "New York - Floor 8", actualLocation: "London - Floor 3", verificationStatus: "Missing", verifiedBy: null, verifiedDate: null, notes: "Scanned at London office unexpectedly", anomalyFlagged: true, anomalyReason: "Asset transferred from New York to London without transfer request - audit trail gap detected" },
  { id: "aud-8", assetTag: "AF-0120", assetName: "Epson WorkForce WF-7840", expectedLocation: "Bangalore - Floor 1", actualLocation: "Bangalore - Floor 1", verificationStatus: "Damaged", verifiedBy: "Nina Patel", verifiedDate: "2026-07-05", notes: "Noisy compressor, parts worn", anomalyFlagged: false, anomalyReason: null },
] as AuditRecord[];

export const activityLogs: ActivityLog[] = [
  { id: "act-1", type: "allocation", message: "Laptop AF-0114 - allocated to Priya Shah - IT dept", timestamp: "2026-07-12T09:15:00Z", actor: "Arjun Mehta", icon: "PackageCheck" },
  { id: "act-2", type: "booking", message: "Room B2 - booking confirmed - 2:00 to 3:00 PM", timestamp: "2026-07-12T08:45:00Z", actor: "Priya Shah", icon: "CalendarCheck" },
  { id: "act-3", type: "maintenance", message: "AF-0021 - maintenance request raised - overheating issue", timestamp: "2026-07-12T08:30:00Z", actor: "Nina Patel", icon: "Wrench" },
  { id: "act-4", type: "transfer", message: "Transfer request AF-0114 - Marketing to Engineering - pending approval", timestamp: "2026-07-11T16:20:00Z", actor: "Lisa Anderson", icon: "ArrowLeftRight" },
  { id: "act-5", type: "alert", message: "3 assets overdue for return - flagged for follow-up", timestamp: "2026-07-11T14:00:00Z", actor: "System", icon: "AlertTriangle" },
  { id: "act-6", type: "approval", message: "Transfer AF-0215 approved - IT to New York office", timestamp: "2026-07-11T11:30:00Z", actor: "David Kim", icon: "CheckCircle" },
  { id: "act-7", type: "audit", message: "Q3 audit cycle started - Engineering & IT departments", timestamp: "2026-07-10T09:00:00Z", actor: "James Wilson", icon: "ClipboardCheck" },
  { id: "act-8", type: "alert", message: "AI Predictive: AF-0056 flagged for maintenance - high failure risk", timestamp: "2026-07-10T08:00:00Z", actor: "AI Engine", icon: "Sparkles" },
  { id: "act-9", type: "booking", message: "Room A1 - booking confirmed - 1:00 to 2:30 PM", timestamp: "2026-07-09T15:45:00Z", actor: "Arjun Mehta", icon: "CalendarCheck" },
  { id: "act-10", type: "allocation", message: "Monitor AF-0142 - allocated to Lisa Anderson - Engineering dept", timestamp: "2026-07-09T14:20:00Z", actor: "Sarah Chen", icon: "PackageCheck" },
];

export const notifications: Notification[] = [
  { id: "ntf-1", type: "alert", title: "Assets Overdue", message: "3 assets overdue for return - flagged for follow-up", timestamp: "2026-07-12T07:00:00Z", read: false },
  { id: "ntf-2", type: "warning", title: "AI Predictive Alert", message: "AF-0056 (HP LaserJet) predicted to fail within 30 days - schedule maintenance", timestamp: "2026-07-12T06:30:00Z", read: false },
  { id: "ntf-3", type: "approval", title: "Transfer Approval Needed", message: "Transfer request for AF-0114 requires your approval", timestamp: "2026-07-11T16:20:00Z", read: false },
  { id: "ntf-4", type: "booking", title: "Booking Confirmed", message: "Conference Room B2 confirmed for 2:00-3:00 PM today", timestamp: "2026-07-12T08:45:00Z", read: true },
  { id: "ntf-5", type: "info", title: "Audit Cycle Started", message: "Q3 audit cycle is now active for Engineering & IT", timestamp: "2026-07-10T09:00:00Z", read: true },
  { id: "ntf-6", type: "warning", title: "Audit Anomaly Detected", message: "AF-0174 flagged - impossible location transfer detected", timestamp: "2026-07-10T10:15:00Z", read: false },
  { id: "ntf-7", type: "approval", title: "Maintenance Approval", message: "AF-0215 requires maintenance approval - critical priority", timestamp: "2026-07-09T14:00:00Z", read: true },
  { id: "ntf-8", type: "info", title: "Report Ready", message: "Monthly utilization report is available for download", timestamp: "2026-07-08T17:00:00Z", read: true },
];

export const utilizationByDepartment = [
  { department: "IT", allocated: 34, available: 8, total: 42 },
  { department: "Engineering", allocated: 48, available: 10, total: 58 },
  { department: "Sales", allocated: 22, available: 9, total: 31 },
  { department: "Marketing", allocated: 18, available: 6, total: 24 },
  { department: "Operations", allocated: 28, available: 8, total: 36 },
  { department: "Finance", allocated: 12, available: 6, total: 18 },
  { department: "HR", allocated: 5, available: 7, total: 12 },
];

export const maintenanceFrequencyData = [
  { month: "Jan", count: 4, category: "Breakdowns" },
  { month: "Feb", count: 6, category: "Breakdowns" },
  { month: "Mar", count: 3, category: "Breakdowns" },
  { month: "Apr", count: 7, category: "Breakdowns" },
  { month: "May", count: 5, category: "Breakdowns" },
  { month: "Jun", count: 8, category: "Breakdowns" },
  { month: "Jul", count: 6, category: "Breakdowns" },
];

export const mostUsedAssets = [
  { tag: "AF-0018", name: "MacBook Pro 16", usageDays: 380, utilizationRate: 95 },
  { tag: "AF-0114", name: "Dell XPS 15", usageDays: 410, utilizationRate: 92 },
  { tag: "AF-0056", name: "HP LaserJet Pro", usageDays: 600, utilizationRate: 88 },
  { tag: "AF-0042", name: "Cisco Catalyst 9300", usageDays: 360, utilizationRate: 85 },
  { tag: "AF-0156", name: "Surface Laptop 5", usageDays: 390, utilizationRate: 83 },
];

export const idleAssets = [
  { tag: "AF-0091", name: "MacBook Air M3", idleDays: 67, department: "Finance" },
  { tag: "AF-0163", name: "Herman Miller Aeron", idleDays: 72, department: "HR" },
  { tag: "AF-0174", name: "Polycom Studio X30", idleDays: 89, department: "Operations" },
  { tag: "AF-0199", name: "Synology DS923+", idleDays: 61, department: "IT" },
];

export const maintenanceDueAssets = [
  { tag: "AF-0056", name: "HP LaserJet Pro M404", daysUntilDue: 5, reason: "High failure risk - AI predicted" },
  { tag: "AF-0021", name: "HP EliteDesk 800", daysUntilDue: 12, reason: "Age threshold exceeded" },
  { tag: "AF-0215", name: "Aruba 2930F Switch", daysUntilDue: 18, reason: "Firmware update required" },
  { tag: "AF-0120", name: "Epson WorkForce WF", daysUntilDue: 25, reason: "Nearing retirement age" },
];
