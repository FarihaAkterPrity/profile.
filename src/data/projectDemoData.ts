// Illustrative datasets created solely for client-side interactive portfolio demos.

/* ---------------- 1. Student Retention Cohort Data ---------------- */
export interface RetentionCohortRow {
  cohort: string;
  department: 'Computer Science' | 'Business' | 'Electrical Eng.' | 'Architecture';
  intake: number;
  semesters: (number | null)[]; // retention % across Sem 1..Sem 6
  primaryFactor: string;
}

export const RETENTION_COHORTS: RetentionCohortRow[] = [
  {
    cohort: 'Spring 2023',
    department: 'Computer Science',
    intake: 240,
    semesters: [100, 93, 89, 86, 84, 82],
    primaryFactor: 'Strong peer mentoring and lab support kept mid-program attrition low.',
  },
  {
    cohort: 'Fall 2023',
    department: 'Computer Science',
    intake: 265,
    semesters: [100, 92, 87, 83, 81, null],
    primaryFactor: 'Most departures occurred between Sem 2 and Sem 3 during core math courses.',
  },
  {
    cohort: 'Spring 2024',
    department: 'Computer Science',
    intake: 255,
    semesters: [100, 94, 90, 88, null, null],
    primaryFactor: 'Early midterm advising lifted Sem 2 continuation rates.',
  },
  {
    cohort: 'Spring 2023',
    department: 'Business',
    intake: 190,
    semesters: [100, 95, 91, 89, 87, 86],
    primaryFactor: 'Consistent advising and flexible evening sections sustained high retention.',
  },
  {
    cohort: 'Fall 2023',
    department: 'Business',
    intake: 205,
    semesters: [100, 94, 89, 86, 85, null],
    primaryFactor: 'Financial schedule adjustments drove the majority of Sem 3 deferrals.',
  },
  {
    cohort: 'Spring 2023',
    department: 'Electrical Eng.',
    intake: 160,
    semesters: [100, 89, 84, 80, 77, 75],
    primaryFactor: 'High workload in circuit labs correlated with early credit-load drops.',
  },
  {
    cohort: 'Fall 2023',
    department: 'Electrical Eng.',
    intake: 172,
    semesters: [100, 90, 85, 81, 79, null],
    primaryFactor: 'Tutorial clinics improved progression past Sem 2 gateway courses.',
  },
  {
    cohort: 'Spring 2023',
    department: 'Architecture',
    intake: 95,
    semesters: [100, 91, 86, 82, 80, 78],
    primaryFactor: 'Studio pacing and material costs appeared most often in exit feedback.',
  },
];

/* ---------------- 2. Sales Dashboard Data ---------------- */
export type SalesRegion = 'Dhaka' | 'Chattogram' | 'Sylhet' | 'Khulna';
export type SalesQuarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';

export interface SalesRecord {
  id: string;
  quarter: SalesQuarter;
  region: SalesRegion;
  category: 'Analytics Software' | 'Hardware' | 'Consulting' | 'Training';
  revenue: number; // USD equivalent (illustrative)
  cost: number;
  orders: number;
}

export const SALES_RECORDS: SalesRecord[] = [
  { id: 's1', quarter: 'Q1', region: 'Dhaka', category: 'Analytics Software', revenue: 48200, cost: 21500, orders: 64 },
  { id: 's2', quarter: 'Q1', region: 'Dhaka', category: 'Hardware', revenue: 31400, cost: 22100, orders: 39 },
  { id: 's3', quarter: 'Q1', region: 'Chattogram', category: 'Analytics Software', revenue: 26800, cost: 13200, orders: 35 },
  { id: 's4', quarter: 'Q1', region: 'Chattogram', category: 'Consulting', revenue: 19500, cost: 9800, orders: 14 },
  { id: 's5', quarter: 'Q1', region: 'Sylhet', category: 'Training', revenue: 14200, cost: 6400, orders: 22 },
  { id: 's6', quarter: 'Q1', region: 'Khulna', category: 'Hardware', revenue: 16900, cost: 11800, orders: 21 },

  { id: 's7', quarter: 'Q2', region: 'Dhaka', category: 'Analytics Software', revenue: 54600, cost: 23900, orders: 71 },
  { id: 's8', quarter: 'Q2', region: 'Dhaka', category: 'Consulting', revenue: 29400, cost: 14100, orders: 19 },
  { id: 's9', quarter: 'Q2', region: 'Chattogram', category: 'Hardware', revenue: 28900, cost: 20400, orders: 34 },
  { id: 's10', quarter: 'Q2', region: 'Sylhet', category: 'Analytics Software', revenue: 21300, cost: 10200, orders: 27 },
  { id: 's11', quarter: 'Q2', region: 'Khulna', category: 'Training', revenue: 12800, cost: 5900, orders: 18 },
  { id: 's12', quarter: 'Q2', region: 'Chattogram', category: 'Training', revenue: 15600, cost: 7200, orders: 23 },

  { id: 's13', quarter: 'Q3', region: 'Dhaka', category: 'Analytics Software', revenue: 61800, cost: 26400, orders: 79 },
  { id: 's14', quarter: 'Q3', region: 'Dhaka', category: 'Hardware', revenue: 33200, cost: 23400, orders: 41 },
  { id: 's15', quarter: 'Q3', region: 'Chattogram', category: 'Analytics Software', revenue: 32500, cost: 15100, orders: 42 },
  { id: 's16', quarter: 'Q3', region: 'Sylhet', category: 'Consulting', revenue: 18700, cost: 9100, orders: 13 },
  { id: 's17', quarter: 'Q3', region: 'Khulna', category: 'Analytics Software', revenue: 19400, cost: 9400, orders: 25 },
  { id: 's18', quarter: 'Q3', region: 'Sylhet', category: 'Hardware', revenue: 16100, cost: 11200, orders: 19 },

  { id: 's19', quarter: 'Q4', region: 'Dhaka', category: 'Analytics Software', revenue: 68900, cost: 29200, orders: 88 },
  { id: 's20', quarter: 'Q4', region: 'Dhaka', category: 'Consulting', revenue: 36800, cost: 17100, orders: 24 },
  { id: 's21', quarter: 'Q4', region: 'Chattogram', category: 'Hardware', revenue: 34100, cost: 23800, orders: 40 },
  { id: 's22', quarter: 'Q4', region: 'Chattogram', category: 'Analytics Software', revenue: 35600, cost: 16300, orders: 46 },
  { id: 's23', quarter: 'Q4', region: 'Sylhet', category: 'Training', revenue: 19800, cost: 8700, orders: 29 },
  { id: 's24', quarter: 'Q4', region: 'Khulna', category: 'Consulting', revenue: 21500, cost: 10300, orders: 15 },
];

/* ---------------- 3. Inventory SQL Database Data ---------------- */
export interface InventoryProduct {
  sku: string;
  name: string;
  category: 'Electronics' | 'Office' | 'Networking' | 'Accessories';
  supplierId: string;
  stockQty: number;
  reorderLevel: number;
  unitPrice: number;
}

export interface InventorySupplier {
  supplierId: string;
  name: string;
  city: string;
  leadTimeDays: number;
  rating: string;
}

export interface StockMovement {
  movementId: string;
  sku: string;
  type: 'INBOUND' | 'OUTBOUND';
  quantity: number;
  date: string;
  note: string;
}

export const INVENTORY_SUPPLIERS: InventorySupplier[] = [
  { supplierId: 'SUP-01', name: 'Bengal Tech Supply', city: 'Dhaka', leadTimeDays: 3, rating: 'Reliable' },
  { supplierId: 'SUP-02', name: 'Delta Office Co.', city: 'Chattogram', leadTimeDays: 5, rating: 'Standard' },
  { supplierId: 'SUP-03', name: 'Padma Net Systems', city: 'Dhaka', leadTimeDays: 4, rating: 'Reliable' },
  { supplierId: 'SUP-04', name: 'Meghna Gear Ltd.', city: 'Sylhet', leadTimeDays: 6, rating: 'Standard' },
];

export const INVENTORY_PRODUCTS: InventoryProduct[] = [
  { sku: 'PRD-101', name: 'USB-C Docking Station', category: 'Accessories', supplierId: 'SUP-01', stockQty: 8, reorderLevel: 15, unitPrice: 64 },
  { sku: 'PRD-102', name: '27" IPS Monitor', category: 'Electronics', supplierId: 'SUP-01', stockQty: 24, reorderLevel: 10, unitPrice: 245 },
  { sku: 'PRD-103', name: 'Wireless Ergonomic Mouse', category: 'Accessories', supplierId: 'SUP-04', stockQty: 11, reorderLevel: 20, unitPrice: 28 },
  { sku: 'PRD-104', name: 'Dual-Band Mesh Router', category: 'Networking', supplierId: 'SUP-03', stockQty: 6, reorderLevel: 12, unitPrice: 118 },
  { sku: 'PRD-105', name: 'Mechanical Keyboard', category: 'Accessories', supplierId: 'SUP-01', stockQty: 32, reorderLevel: 15, unitPrice: 72 },
  { sku: 'PRD-106', name: 'Thermal Label Printer', category: 'Office', supplierId: 'SUP-02', stockQty: 4, reorderLevel: 8, unitPrice: 140 },
  { sku: 'PRD-107', name: 'Cat6 Patch Cable (Box)', category: 'Networking', supplierId: 'SUP-03', stockQty: 19, reorderLevel: 10, unitPrice: 54 },
  { sku: 'PRD-108', name: 'Document Scanner A4', category: 'Office', supplierId: 'SUP-02', stockQty: 13, reorderLevel: 6, unitPrice: 195 },
];

export const STOCK_MOVEMENTS: StockMovement[] = [
  { movementId: 'MOV-401', sku: 'PRD-102', type: 'INBOUND', quantity: 12, date: '2026-11-18', note: 'Quarterly restock' },
  { movementId: 'MOV-402', sku: 'PRD-101', type: 'OUTBOUND', quantity: 9, date: '2026-11-22', note: 'Lab allocation' },
  { movementId: 'MOV-403', sku: 'PRD-104', type: 'OUTBOUND', quantity: 5, date: '2026-11-26', note: 'Branch deployment' },
  { movementId: 'MOV-404', sku: 'PRD-105', type: 'INBOUND', quantity: 20, date: '2026-12-01', note: 'Supplier batch #B19' },
  { movementId: 'MOV-405', sku: 'PRD-106', type: 'OUTBOUND', quantity: 3, date: '2026-12-04', note: 'Fulfillment desk' },
  { movementId: 'MOV-406', sku: 'PRD-103', type: 'OUTBOUND', quantity: 10, date: '2026-12-09', note: 'Onboarding kits' },
];

/* ---------------- 4. Customer Churn & RFM Data ---------------- */
export type RfmSegment = 'Champions' | 'Loyal' | 'At Risk' | 'Hibernating';

export interface CustomerRecord {
  id: string;
  customer: string;
  city: string;
  recencyDays: number;
  frequency: number;
  monetary: number; // BDT thousands
  churnRisk: number; // 0..100
  segment: RfmSegment;
}

export const CUSTOMER_RECORDS: CustomerRecord[] = [
  { id: 'C-01', customer: 'Ayesha Rahman', city: 'Dhaka', recencyDays: 6, frequency: 18, monetary: 54.2, churnRisk: 8, segment: 'Champions' },
  { id: 'C-02', customer: 'Tanvir Ahmed', city: 'Dhaka', recencyDays: 11, frequency: 14, monetary: 41.8, churnRisk: 14, segment: 'Champions' },
  { id: 'C-03', customer: 'Nusrat Jahan', city: 'Chattogram', recencyDays: 9, frequency: 12, monetary: 38.4, churnRisk: 12, segment: 'Champions' },
  { id: 'C-04', customer: 'Mahmudul Hasan', city: 'Sylhet', recencyDays: 19, frequency: 10, monetary: 29.6, churnRisk: 22, segment: 'Loyal' },
  { id: 'C-05', customer: 'Sadia Islam', city: 'Dhaka', recencyDays: 24, frequency: 9, monetary: 26.1, churnRisk: 27, segment: 'Loyal' },
  { id: 'C-06', customer: 'Rafiul Karim', city: 'Khulna', recencyDays: 28, frequency: 8, monetary: 22.9, churnRisk: 31, segment: 'Loyal' },
  { id: 'C-07', customer: 'Farhana Kabir', city: 'Dhaka', recencyDays: 58, frequency: 6, monetary: 24.5, churnRisk: 64, segment: 'At Risk' },
  { id: 'C-08', customer: 'Imran Chowdhury', city: 'Chattogram', recencyDays: 67, frequency: 5, monetary: 19.2, churnRisk: 71, segment: 'At Risk' },
  { id: 'C-09', customer: 'Mehedi Hossain', city: 'Dhaka', recencyDays: 74, frequency: 4, monetary: 16.8, churnRisk: 76, segment: 'At Risk' },
  { id: 'C-10', customer: 'Tasnim Akter', city: 'Rajshahi', recencyDays: 102, frequency: 2, monetary: 6.4, churnRisk: 88, segment: 'Hibernating' },
  { id: 'C-11', customer: 'Shafiqul Alam', city: 'Sylhet', recencyDays: 118, frequency: 2, monetary: 7.9, churnRisk: 91, segment: 'Hibernating' },
  { id: 'C-12', customer: 'Jannatul Ferdous', city: 'Khulna', recencyDays: 96, frequency: 3, monetary: 9.2, churnRisk: 83, segment: 'Hibernating' },
];

export const SEGMENT_ACTIONS: Record<RfmSegment, string> = {
  Champions: 'Invite to early-access launches and referral rewards to sustain high frequency.',
  Loyal: 'Offer curated bundles and free shipping thresholds to lift average order value.',
  'At Risk': 'Trigger personalized win-back email reminders before crossing the 90-day inactivity mark.',
  Hibernating: 'Send low-cost seasonal discount survey to identify lapsed purchase barriers.',
};

/* ---------------- 5. Personal Finance & Forecasting Data ---------------- */
export interface MonthlyBudgetRow {
  month: string;
  income: number;
  housing: number;
  food: number;
  transport: number;
  education: number;
  utilities: number;
}

export const MONTHLY_BUDGET: MonthlyBudgetRow[] = [
  { month: 'Jan', income: 32000, housing: 9500, food: 6800, transport: 2400, education: 4200, utilities: 1800 },
  { month: 'Feb', income: 32000, housing: 9500, food: 6200, transport: 2100, education: 4000, utilities: 1700 },
  { month: 'Mar', income: 34000, housing: 9500, food: 7100, transport: 2600, education: 4500, utilities: 1950 },
  { month: 'Apr', income: 33500, housing: 9500, food: 6600, transport: 2300, education: 4100, utilities: 2200 },
  { month: 'May', income: 36000, housing: 9500, food: 6900, transport: 2500, education: 4800, utilities: 2400 },
  { month: 'Jun', income: 35500, housing: 9500, food: 6400, transport: 2200, education: 4000, utilities: 2300 },
  { month: 'Jul', income: 38000, housing: 9500, food: 7200, transport: 2700, education: 5100, utilities: 2500 },
  { month: 'Aug', income: 38000, housing: 9500, food: 6700, transport: 2400, education: 4300, utilities: 2450 },
  { month: 'Sep', income: 39500, housing: 9500, food: 6900, transport: 2500, education: 4600, utilities: 2300 },
  { month: 'Oct', income: 40000, housing: 9500, food: 7000, transport: 2600, education: 4400, utilities: 2100 },
  { month: 'Nov', income: 41000, housing: 9500, food: 6800, transport: 2350, education: 4200, utilities: 1900 },
  { month: 'Dec', income: 42500, housing: 9500, food: 7400, transport: 2800, education: 4500, utilities: 1850 },
];

/* ---------------- 6. Hospital SQL Analytics Data ---------------- */
export interface HospitalDeptMetric {
  department: 'Cardiology' | 'Pediatrics' | 'Orthopedics' | 'General Medicine' | 'Neurology';
  appointments: number;
  avgWaitMins: number;
  readmissionRate: number; // %
  noShowRate: number; // %
  utilization: number; // %
}

export const HOSPITAL_DEPTS: HospitalDeptMetric[] = [
  { department: 'Cardiology', appointments: 420, avgWaitMins: 28, readmissionRate: 11.4, noShowRate: 6.2, utilization: 88 },
  { department: 'Pediatrics', appointments: 560, avgWaitMins: 19, readmissionRate: 4.8, noShowRate: 8.5, utilization: 84 },
  { department: 'Orthopedics', appointments: 340, avgWaitMins: 32, readmissionRate: 7.9, noShowRate: 7.1, utilization: 79 },
  { department: 'General Medicine', appointments: 690, avgWaitMins: 24, readmissionRate: 6.3, noShowRate: 9.4, utilization: 91 },
  { department: 'Neurology', appointments: 275, avgWaitMins: 36, readmissionRate: 9.8, noShowRate: 5.6, utilization: 82 },
];

/* ---------------- 7. Course Review Sentiment Data ---------------- */
export type ReviewTopic = 'Instructor' | 'Course Content' | 'Grading' | 'Lab Sessions';
export type ReviewSentiment = 'Positive' | 'Neutral' | 'Negative';

export interface CourseReviewItem {
  id: string;
  course: string;
  topic: ReviewTopic;
  sentiment: ReviewSentiment;
  score: number; // -1 to +1
  text: string;
}

export const COURSE_REVIEWS: CourseReviewItem[] = [
  { id: 'r1', course: 'Data Mining', topic: 'Instructor', sentiment: 'Positive', score: 0.86, text: 'Clear explanations of decision trees and evaluation metrics with practical real-world examples.' },
  { id: 'r2', course: 'Database Systems', topic: 'Lab Sessions', sentiment: 'Positive', score: 0.78, text: 'Hands-on SQL normalization labs made complex joins much easier to understand.' },
  { id: 'r3', course: 'Statistics & Probability', topic: 'Course Content', sentiment: 'Neutral', score: 0.08, text: 'The syllabus is solid overall, though more applied Python notebooks would help.' },
  { id: 'r4', course: 'Machine Learning', topic: 'Grading', sentiment: 'Negative', score: -0.54, text: 'Project rubric arrived late and grading turnaround felt slow before finals.' },
  { id: 'r5', course: 'Data Visualization', topic: 'Instructor', sentiment: 'Positive', score: 0.91, text: 'Great feedback on dashboard hierarchy, color contrast, and storytelling clarity.' },
  { id: 'r6', course: 'Algorithms', topic: 'Course Content', sentiment: 'Neutral', score: -0.05, text: 'Strong theory foundation, but pacing became rushed during the final two weeks.' },
  { id: 'r7', course: 'Database Systems', topic: 'Grading', sentiment: 'Positive', score: 0.62, text: 'Transparent quiz grading and helpful comments on schema design mistakes.' },
  { id: 'r8', course: 'Python Programming', topic: 'Lab Sessions', sentiment: 'Negative', score: -0.48, text: 'Lab workstations needed software updates, leaving less time to finish debugging exercises.' },
  { id: 'r9', course: 'Business Intelligence', topic: 'Course Content', sentiment: 'Positive', score: 0.84, text: 'Building KPI reports from messy CSV files felt genuinely practical for internship prep.' },
  { id: 'r10', course: 'Machine Learning', topic: 'Lab Sessions', sentiment: 'Positive', score: 0.73, text: 'Comparing XGBoost and Random Forest outputs side by side clarified overfitting well.' },
];
