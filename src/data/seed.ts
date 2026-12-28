export type Role = 'ADMIN' | 'SALES' | 'ACCOUNTS' | 'ENGINEER' | 'PROPERTY_MANAGER' | 'CLIENT'
export type UnitStatus = 'AVAILABLE' | 'TEMP_LOCKED' | 'BOOKED' | 'SOLD' | 'LANDOWNER_SHARE'
export interface User {
  id: string
  name: string
  email: string
  password: string
  role: Role
}
export interface Unit {
  id: string
  projectId: string
  tower: string
  floor: number
  size: number
  bedrooms: number
  facing: string
  pricePerSqft: number
  parking: number
  status: UnitStatus
}
export interface Lead {
  id: string
  name: string
  phone: string
  interest: string
  stage: string
  budget: number
  source: string
  followUp: string
  type?: string
  unit?: string
  note?: string
}
export interface Booking {
  id: string
  clientId: string
  unitId: string
  total: number
  bookingMoney: number
  date: string
  salesId?: string
  buyerName?: string
  phone?: string
  nid?: string
  nominee?: string
  address?: string
  downPaymentAmount?: number
  plan?: string
  parkingSlots?: string
  status?: string
}
const projects = [
  {
    id: 'p1',
    name: 'Meghna Residential Tower',
    type: 'Residential Tower',
    location: 'Bashundhara R/A, Dhaka',
    towers: ['A', 'B'],
    floors: 8,
    rate: 9500,
    size: 1450,
    beds: 3,
    category: 'Residential',
    status: 'Ongoing',
    handover: 2028,
  },
  {
    id: 'p2',
    name: 'Gulshan Lakeview Condo',
    type: 'Luxury Condo',
    location: 'Gulshan 2, Dhaka',
    towers: ['A'],
    floors: 10,
    rate: 22000,
    size: 2800,
    beds: 4,
    category: 'Residential',
    status: 'Ready',
    handover: 2026,
  },
  {
    id: 'p3',
    name: 'Agrabad Trade Plaza',
    type: 'Commercial Plaza',
    location: 'Agrabad, Chattogram',
    towers: ['A'],
    floors: 9,
    rate: 14000,
    size: 1200,
    beds: 0,
    category: 'Commercial',
    status: 'Upcoming',
    handover: 2030,
  },
  {
    id: 'p4',
    name: 'Uttara Garden Residence',
    type: 'Residential Tower',
    location: 'Uttara Sector 4, Dhaka',
    towers: ['A'],
    floors: 7,
    rate: 11000,
    size: 1600,
    beds: 3,
    category: 'Residential',
    status: 'Upcoming',
    handover: 2029,
  },
]
const cycle: UnitStatus[] = ['AVAILABLE', 'SOLD', 'AVAILABLE', 'BOOKED', 'LANDOWNER_SHARE', 'AVAILABLE', 'TEMP_LOCKED']
const units: Unit[] = projects.flatMap((p) =>
  p.towers.flatMap((tower) =>
    Array.from({ length: p.floors }, (_, f) =>
      [0, 1].map((i): Unit => ({
        id: `${p.id}-${tower}-${f + 1}0${i + 1}`,
        projectId: p.id,
        tower,
        floor: f + 1,
        size: p.size + i * 150,
        bedrooms: p.beds,
        facing: i ? 'North' : 'South',
        pricePerSqft: p.rate + f * 100,
        parking: p.beds > 3 ? 2 : 1,
        status: cycle[(f * 2 + i) % cycle.length],
      })),
    ).flat(),
  ),
)
const u = (id: string, name: string, email: string, role: Role): User => ({
  id,
  name,
  email,
  role,
  password: 'demo123',
})
export const seed = {
  users: [
    u('u1', 'Rafiq Ahmed', 'admin@estatebd.com', 'ADMIN'),
    u('u2', 'Nusrat Jahan', 'sales@estatebd.com', 'SALES'),
    u('u3', 'Kamal Hossain', 'accounts@estatebd.com', 'ACCOUNTS'),
    u('u4', 'Tanvir Islam', 'engineer@estatebd.com', 'ENGINEER'),
    u('u5', 'Sadia Karim', 'manager@estatebd.com', 'PROPERTY_MANAGER'),
    u('u6', 'Mahmud Hasan', 'client@estatebd.com', 'CLIENT'),
  ],
  projects,
  units,
  landRecords: [
    {
      projectId: 'p1',
      mouza: 'Joar Sahara',
      dag: '1204',
      khatiyan: '587',
      landownerShare: 45,
      developerShare: 55,
      deedNo: 'DL-4521',
      katha: 12,
      mutation: 'Mutated',
      signingMoney: 6000000,
      agreement: 'JV signed 2025',
    },
    {
      projectId: 'p2',
      mouza: 'Gulshan',
      dag: '88',
      khatiyan: '112',
      landownerShare: 50,
      developerShare: 50,
      deedNo: 'DL-0932',
      katha: 15,
      mutation: 'Mutated',
      signingMoney: 7500000,
      agreement: 'JV signed 2025',
    },
    {
      projectId: 'p3',
      mouza: 'Agrabad',
      dag: '3321',
      khatiyan: '940',
      landownerShare: 40,
      developerShare: 60,
      deedNo: 'DL-7710',
      katha: 20,
      mutation: 'Pending',
      signingMoney: 10000000,
      agreement: 'JV signed 2025',
    },
    {
      projectId: 'p4',
      mouza: 'Uttara',
      dag: '512',
      khatiyan: '276',
      landownerShare: 45,
      developerShare: 55,
      deedNo: 'DL-8842',
      katha: 10,
      mutation: 'Pending',
      signingMoney: 5000000,
      agreement: 'JV signed 2026',
    },
  ],
  leads: <Lead[]>[
    {
      id: 'demo-contacted',
      name: 'Rezaul Karim',
      phone: '01611-000777',
      interest: 'p1',
      stage: 'CONTACTED',
      budget: 16000000,
      source: 'Walk-in',
      followUp: '2027-01-03',
    },
    {
      id: 'demo-booked',
      name: 'Mahmud Hasan',
      phone: '01715-000888',
      interest: 'p1',
      stage: 'BOOKED',
      budget: 15500000,
      source: 'Referral',
      followUp: '',
    },
    {
      id: 'demo-lost',
      name: 'Tahmina Sultana',
      phone: '01511-000999',
      interest: 'p2',
      stage: 'LOST',
      budget: 40000000,
      source: 'Facebook',
      followUp: '',
    },
    {
      id: 'L0',
      source: 'Facebook',
      followUp: '2026-12-24',
      name: 'Farhana Akter',
      phone: '01711-000111',
      interest: 'p1',
      stage: 'SITE_VISIT',
      budget: 15000000,
    },
    {
      id: 'L1',
      source: 'Referral',
      followUp: '2026-12-30',
      name: 'Imran Chowdhury',
      phone: '01819-000222',
      interest: 'p2',
      stage: 'NEGOTIATION',
      budget: 65000000,
    },
    {
      id: 'L2',
      source: 'Property Fair',
      followUp: '2026-12-29',
      name: 'Shahin Alam',
      phone: '01912-000333',
      interest: 'p3',
      stage: 'NEW',
      budget: 18000000,
    },
  ],
  bookings: <Booking[]>[
    {
      salesId: 'u2',
      id: 'b1',
      clientId: 'u6',
      unitId: 'p1-A-202',
      total: 15360000,
      bookingMoney: 1500000,
      date: '2026-03-10',
    },
  ],
  installments: [
    { bookingId: 'b1', no: 1, due: '2026-06-10', amount: 1155000, status: 'PAID' },
    { bookingId: 'b1', no: 2, due: '2026-09-10', amount: 1155000, status: 'PAID' },
    { bookingId: 'b1', no: 3, due: '2026-12-10', amount: 1155000, status: 'OVERDUE' },
    { bookingId: 'b1', no: 4, due: '2027-03-10', amount: 1155000, status: 'UPCOMING' },
  ],
  pdcs: [
    {
      bookingId: 'b1',
      bank: 'BRAC Bank',
      chequeNo: '004521',
      installmentNo: 4,
      date: '2027-03-10',
      amount: 1155000,
      status: 'PENDING',
    },
  ],
  boq: [
    { projectId: 'p1', head: 'RCC Structure', budget: 85000000, spent: 61000000 },
    { projectId: 'p2', head: 'Finishing', budget: 42000000, spent: 9000000 },
  ],
  requisitions: [{ id: 'MR-101', projectId: 'p1', item: '60 Grade Rod', qty: '25 ton', status: 'PENDING' }],
  purchaseOrders: [{ id: 'PO-55', supplier: 'BSRM', item: '60 Grade Rod', amount: 2375000, status: 'ISSUED' }],
  contractorBills: [
    { contractor: 'Padma Builders', raBill: 'RA-04', projectId: 'p1', amount: 3200000, status: 'SUBMITTED' },
  ],
  siteLogs: [{ date: '2026-12-24', projectId: 'p1', note: '7th floor slab casting completed', progress: 68 }],
  rentals: [
    {
      tenant: 'Arif Traders',
      unitId: 'p3-A-101',
      leaseEnd: '2027-12-31',
      rent: 95000,
      serviceCharge: 8000,
      status: 'DUE',
    },
  ],
  handovers: [{ unitId: 'p1-A-202', electrical: 'OK', plumbing: 'Pending', paint: 'Pending' }],
  tickets: [{ id: 'T-12', unitId: 'p1-A-202', issue: 'Water seepage in bathroom', priority: 'High', status: 'OPEN' }],
  company: {
    name: 'EstateBD',
    phone: '+880 1700-000000',
    email: 'hello@estatebd.com',
    address: 'Bashundhara R/A, Dhaka',
    utility: 350000,
    parkingCharge: 500000,
  },
  commissions: [{ role: 'SALES', percent: 1 }],
  parkingSlots: [
    { projectId: 'p1', code: 'B1-01', unitId: 'p1-A-202' },
    { projectId: 'p1', code: 'B1-02', unitId: '' },
    { projectId: 'p1', code: 'B1-03', unitId: '' },
    { projectId: 'p2', code: 'B1-01', unitId: '' },
    { projectId: 'p3', code: 'B1-01', unitId: '' },
  ],
  holds: <{ unitId: string; by: string; prospect: string; until: number }[]>[],
  targets: [{ userId: 'u2', target: 100000000 }],
  receipts: <
    {
      id: string
      bookingId: string
      no: number
      amount: number
      lateFee: number
      method: string
      ref: string
      date: string
    }[]
  >[],
  refunds: <{ bookingId: string; paidAmount: number; deductionAmount: number; refundAmount: number; date: string }[]>[],
  expenses: [
    { projectId: 'p1', category: 'Materials', amount: 2375000, date: '2026-11-15', note: 'Steel rod' },
    { projectId: 'p1', category: 'Labor', amount: 900000, date: '2026-12-05', note: 'Casting crew' },
  ],
  materials: [
    ['Cement', 'bag', 42000, 540],
    ['Rod', 'ton', 850, 95000],
    ['Sand', 'cft', 120000, 60],
    ['Brick', 'pcs', 900000, 12],
    ['Tiles', 'sft', 95000, 110],
  ].map((m) => ({
    projectId: 'p1',
    material: m[0] as string,
    uom: m[1] as string,
    budgetQty: m[2] as number,
    rate: m[3] as number,
  })),
  materialOrders: [
    {
      id: 'MR-201',
      projectId: 'p1',
      material: 'Rod',
      qty: 25,
      status: 'RECEIVED',
      overBudget: 'No',
      supplier: 'BSRM',
      amount: 2375000,
    },
  ],
  siteUpdates: [
    {
      id: 'S1',
      projectId: 'p1',
      date: '2026-12-24',
      phase: 'Structure',
      progress: 68,
      note: '7th floor slab casting completed',
      photo: '',
    },
  ],
  handoverList: <
    {
      unitId: string
      keys: string
      meters: string
      finishing: string
      signedOn: string
      deedCost: number
      deedPaid: number
    }[]
  >[],
  leases: [
    {
      id: 'LS1',
      unitId: 'p3-A-101',
      tenant: 'Arif Traders',
      phone: '01711-000444',
      start: '2026-01-01',
      end: '2027-12-31',
      deposit: 300000,
      rent: 95000,
      serviceCharge: 8000,
    },
  ],
  rentBills: <{ leaseId: string; month: string; rentAmount: number; serviceCharge: number; status: string }[]>[],
  approvals: [
    { projectId: 'p1', kind: 'RAJUK Plan Pass', refNo: 'RJ-2241', expiry: '2028-03-01', status: 'APPROVED' },
    { projectId: 'p1', kind: 'Fire License', refNo: 'FS-118', expiry: '2027-01-31', status: 'APPROVED' },
    { projectId: 'p3', kind: 'DoE Clearance', refNo: 'Applied', expiry: '2027-06-30', status: 'PENDING' },
  ],
  deeds: <
    {
      unitId: string
      deedAmount: number
      stampDutyAmount: number
      regFeeAmount: number
      registryDate: string
      mutation: string
      delivery: string
    }[]
  >[],
  salaries: [
    { userId: 'u2', basicAmount: 45000 },
    { userId: 'u3', basicAmount: 50000 },
  ],
  attendance: <{ userId: string; date: string; status: string }[]>[],
  leaves: <{ id: string; userId: string; from: string; to: string; reason: string; status: string }[]>[],
  labor: <{ projectId: string; date: string; worker: string; trade: string; days: number; wageAmount: number }[]>[],
  suppliers: [
    { name: 'BSRM', category: 'Rod', phone: '01700-000555' },
    { name: 'Shah Cement', category: 'Cement', phone: '01700-000666' },
  ],
  supplierPayments: [{ supplier: 'BSRM', paidAmount: 2375000, date: '2026-11-15', ref: 'BT-901' }],
  auditLogs: [{ at: '2026-12-27T00:00:00Z', user: 'System', action: 'Demo data created' }],
}
export type EstateData = typeof seed
