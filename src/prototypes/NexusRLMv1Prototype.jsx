import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Users,
  Building2,
  Plus,
  AlertTriangle,
  Bell,
  Plane,
  XCircle,
  MapPin,
  ClipboardCheck,
  Gift,
  UserCheck,
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  X,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  FileCheck2,
  History,
  RotateCcw,
  RefreshCw,
  ExternalLink,
  Trello,
  Phone,
  Mail,
  List as ListIcon,
  LayoutGrid,
  Sparkles,
  ArrowRight,
  Send,
  Edit3,
  Check,
  Info,
  Zap,
  Database
} from 'lucide-react';

// ============================================================================
// BRAND & HEXAGONAL NETWORK NODE LOGO (BRD v4.2 Visual Identity)
// ============================================================================
function NexusHexLogo({ compact = true }: { compact?: boolean }) {
  return (
    <div className="flex flex-col items-center select-none">
      <div className="relative w-11 h-11 flex items-center justify-center">
        <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
          {/* Outer Hexagon */}
          <polygon
            points="32,4 56,18 56,46 32,60 8,46 8,18"
            stroke="#F38F27"
            strokeWidth="2.5"
            fill="#15365C"
          />
          {/* Inner Network Spokes */}
          <line x1="32" y1="4" x2="32" y2="16" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="56" y1="18" x2="45" y2="24" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="56" y1="46" x2="45" y2="40" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="32" y1="60" x2="32" y2="48" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="8" y1="46" x2="19" y2="40" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="8" y1="18" x2="19" y2="24" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity="0.6" />
          {/* Vertex Nodes */}
          <circle cx="32" cy="4" r="3" fill="#F38F27" />
          <circle cx="56" cy="18" r="3" fill="#38BDF8" />
          <circle cx="56" cy="46" r="3" fill="#F38F27" />
          <circle cx="32" cy="60" r="3" fill="#38BDF8" />
          <circle cx="8" cy="46" r="3" fill="#F38F27" />
          <circle cx="8" cy="18" r="3" fill="#38BDF8" />
          {/* Central N */}
          <text
            x="32"
            y="40"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="24"
            fontWeight="800"
            fontFamily="Inter, system-ui, sans-serif"
          >
            N
          </text>
        </svg>
      </div>
      {!compact && (
        <span className="mt-1 text-[10px] font-bold tracking-[0.2em] text-white uppercase">
          NEXUS RLM
        </span>
      )}
    </div>
  );
}

// ============================================================================
// INITIAL DATA (Australian Student Accommodation: Sydney & Brisbane)
// ============================================================================
interface DiffEntry {
  id: string;
  timestamp: string;
  userId: string;
  userRole: string;
  actionSummary: string;
  field: string;
  beforeValue: string;
  afterValue: string;
  source: 'Nexus Core' | 'Validation Gate' | 'Ops Manual Edit';
}

interface ResidentRecord {
  id: string;
  bookingId: string;
  name: string;
  gender: 'Female' | 'Male';
  dob: string;
  nationality: string;
  passportNo: string;
  university: string;
  status: 'Moving Out' | 'Offshore' | 'Ongoing' | 'Arriving';
  city: 'Sydney' | 'Brisbane';
  suburb: string;
  propertyAddress: string;
  roomLabel: string;
  bedSlot: string;
  phone: string;
  email: string;
  moveIn: string;
  moveOut: string;
  flightInfo?: string;
  trelloCardId: string;
  portalSyncStatus: 'Synced' | 'Pending Push';
  calendarSyncStatus: 'Synced' | 'Pending Push';
  history: DiffEntry[];
}

interface UrgentFlag {
  id: string;
  type: 'Flight change' | 'Move-in cancellation' | 'Address change' | 'Duplicate entry warning';
  icon: 'plane' | 'cancel' | 'pin' | 'duplicate';
  residentId: string;
  residentName: string;
  address: string;
  city: 'Sydney' | 'Brisbane';
  detail: string;
  updateDate: string;
  updateTime: string;
  resolved?: boolean;
}

interface OperationalTask {
  id: string;
  type: '14-Day Move-out Alert' | 'Birthday Reminder' | 'New Arrival Prep';
  icon: 'bond' | 'gift' | 'arrival';
  residentId: string;
  residentName: string;
  address: string;
  city: 'Sydney' | 'Brisbane';
  dateLabel: string;
  dateValue: string;
  subDetail: string;
  actionLabel: string;
  actionCompletedLabel: string;
  actionTriggered: boolean;
  done: boolean;
}

interface ApprovedBookingCandidate {
  bookingId: string;
  directorApprovedAt: string;
  approvedBy: string;
  assignedCity: 'Sydney' | 'Brisbane';
  assignedSuburb: string;
  assignedProperty: string;
  assignedRoom: string;
  assignedBed: string;
  moveInDate: string;
  moveOutDate: string;
  portalRaw: {
    fullName: string;
    givenName: string;
    familyName: string;
    gender: 'Male' | 'Female';
    dob: string;
    nationality: string;
    passportNumber: string;
    email: string;
    phone: string;
    university: string;
  };
  passportVerified: {
    fullName: string;
    givenName: string;
    familyName: string;
    gender: 'Male' | 'Female';
    dob: string;
    nationality: string;
    passportNumber: string;
    mrzLine1: string;
    mrzLine2: string;
    expiryDate: string;
  };
  mismatchFields: Array<'gender' | 'givenName'>;
}

const INITIAL_RESIDENTS: ResidentRecord[] = [
  {
    id: 'RES-8821',
    bookingId: 'BK-88210',
    name: 'Poppin Moe',
    gender: 'Female',
    dob: '13 May 2003',
    nationality: 'Myanmar',
    passportNo: 'MD894210',
    university: 'UNSW Sydney • Commerce',
    status: 'Moving Out',
    city: 'Sydney',
    suburb: 'Kensington',
    propertyAddress: '17 Kensington Street',
    roomLabel: 'Room 2 (Twin Share)',
    bedSlot: 'Bed A',
    phone: '+61 400 864 732',
    email: 'poppin.moe@student.unsw.edu.au',
    moveIn: '01 Dec 2025',
    moveOut: '20 Apr 2026',
    flightInfo: 'SQ222 Departing SYD 21:45',
    trelloCardId: 'TRL-4291',
    portalSyncStatus: 'Synced',
    calendarSyncStatus: 'Synced',
    history: [
      {
        id: 'DIFF-104',
        timestamp: '06 Apr 2026, 02:14 PM',
        userId: 'OPS-MGR-01 (Clarissa T.)',
        userRole: 'Operations & Admin Manager',
        actionSummary: 'Updated move-out date after bond notice',
        field: 'Move-out Date',
        beforeValue: '16 Apr 2026',
        afterValue: '20 Apr 2026',
        source: 'Ops Manual Edit'
      },
      {
        id: 'DIFF-103',
        timestamp: '29 Mar 2026, 10:05 AM',
        userId: 'PM-SYD-02 (Everlast L.)',
        userRole: 'Sydney Property Manager',
        actionSummary: 'Confirmed pre-departure inspection slot',
        field: 'Lifecycle Status',
        beforeValue: 'Ongoing',
        afterValue: 'Moving Out',
        source: 'Ops Manual Edit'
      },
      {
        id: 'DIFF-101',
        timestamp: '24 Nov 2025, 04:42 PM',
        userId: 'OPS-MGR-01 (Clarissa T.)',
        userRole: 'Operations & Admin Manager',
        actionSummary: 'Imported via Targeted Validation Gate',
        field: 'Record Creation',
        beforeValue: '—',
        afterValue: 'Verified against Passport MD894210',
        source: 'Validation Gate'
      }
    ]
  },
  {
    id: 'RES-8840',
    bookingId: 'BK-88405',
    name: 'Rakhal Joshi',
    gender: 'Male',
    dob: '19 Sep 2002',
    nationality: 'India',
    passportNo: 'Z5419082',
    university: 'University of Sydney • IT',
    status: 'Arriving',
    city: 'Sydney',
    suburb: 'Kogarah',
    propertyAddress: '486 Princess Highway, Kogarah',
    roomLabel: 'Room 1 (Twin Share)',
    bedSlot: 'Bed A',
    phone: '+61 412 390 118',
    email: 'rakhal.joshi@sydney.edu.au',
    moveIn: '10 Apr 2026',
    moveOut: '10 Oct 2026',
    flightInfo: 'QF128 Delayed → New ETA 18:30',
    trelloCardId: 'TRL-4308',
    portalSyncStatus: 'Pending Push',
    calendarSyncStatus: 'Synced',
    history: [
      {
        id: 'DIFF-202',
        timestamp: '08 Apr 2026, 08:36 AM',
        userId: 'OPS-MGR-01 (Clarissa T.)',
        userRole: 'Operations & Admin Manager',
        actionSummary: 'Logged airline schedule delay for airport pickup',
        field: 'Flight Arrival ETA',
        beforeValue: 'QF128 • 14:15 PM',
        afterValue: 'QF128 Delayed → New ETA 18:30',
        source: 'Ops Manual Edit'
      },
      {
        id: 'DIFF-201',
        timestamp: '02 Apr 2026, 11:20 AM',
        userId: 'OPS-MGR-01 (Clarissa T.)',
        userRole: 'Operations & Admin Manager',
        actionSummary: 'Imported via Validation Gate (Corrected Gender)',
        field: 'Gender',
        beforeValue: 'Female (Legacy Portal Error)',
        afterValue: 'Male (Passport Verified)',
        source: 'Validation Gate'
      }
    ]
  },
  {
    id: 'RES-8852',
    bookingId: 'BK-88521',
    name: 'Eden Huygens',
    gender: 'Female',
    dob: '12 Apr 2004',
    nationality: 'Netherlands',
    passportNo: 'NLD992814',
    university: 'UQ Brisbane • Environmental Science',
    status: 'Ongoing',
    city: 'Brisbane',
    suburb: 'St Lucia',
    propertyAddress: '42 Macquarie Street, St Lucia',
    roomLabel: 'Room 1 (Twin Share)',
    bedSlot: 'Bed A',
    phone: '+61 431 772 904',
    email: 'e.huygens@uq.net.au',
    moveIn: '12 Jan 2026',
    moveOut: '12 Jul 2026',
    trelloCardId: 'TRL-4199',
    portalSyncStatus: 'Synced',
    calendarSyncStatus: 'Synced',
    history: [
      {
        id: 'DIFF-301',
        timestamp: '10 Jan 2026, 03:15 PM',
        userId: 'OPS-MGR-01 (Clarissa T.)',
        userRole: 'Operations & Admin Manager',
        actionSummary: 'Checked in & key handover completed',
        field: 'Lifecycle Status',
        beforeValue: 'Arriving',
        afterValue: 'Ongoing',
        source: 'Ops Manual Edit'
      }
    ]
  },
  {
    id: 'RES-8864',
    bookingId: 'BK-88649',
    name: 'Mark Henderson',
    gender: 'Male',
    dob: '04 Nov 2001',
    nationality: 'United Kingdom',
    passportNo: '539104822',
    university: 'QUT Brisbane • Architecture',
    status: 'Offshore',
    city: 'Brisbane',
    suburb: 'South Bank',
    propertyAddress: '88 Tribune Street, South Bank',
    roomLabel: 'Room 2 (Twin Share)',
    bedSlot: 'Bed A',
    phone: '+61 455 109 883',
    email: 'mark.henderson@hdr.qut.edu.au',
    moveIn: '16 Apr 2026',
    moveOut: '16 Dec 2026',
    flightInfo: 'EK430 Arriving BNE 06:40',
    trelloCardId: 'TRL-4319',
    portalSyncStatus: 'Pending Push',
    calendarSyncStatus: 'Synced',
    history: [
      {
        id: 'DIFF-402',
        timestamp: '06 Apr 2026, 09:12 AM',
        userId: 'PM-BNE-01 (Marcus C.)',
        userRole: 'Brisbane Property Manager',
        actionSummary: 'Reassigned apartment due to twin-share gender match',
        field: 'Property Address',
        beforeValue: '14 Merivale St, South Bank',
        afterValue: '88 Tribune Street, South Bank',
        source: 'Ops Manual Edit'
      }
    ]
  },
  {
    id: 'RES-8871',
    bookingId: 'BK-88712',
    name: 'Mike Ross',
    gender: 'Male',
    dob: '13 May 2003',
    nationality: 'Canada',
    passportNo: 'GA449120',
    university: 'UTS Sydney • Law Exchange',
    status: 'Moving Out',
    city: 'Sydney',
    suburb: 'Kensington',
    propertyAddress: '17 Kensington Street',
    roomLabel: 'Room 1 (Twin Share)',
    bedSlot: 'Bed A',
    phone: '+61 402 551 902',
    email: 'mike.ross@student.uts.edu.au',
    moveIn: '01 Dec 2025',
    moveOut: '10 Apr 2026',
    trelloCardId: 'TRL-4270',
    portalSyncStatus: 'Synced',
    calendarSyncStatus: 'Synced',
    history: [
      {
        id: 'DIFF-501',
        timestamp: '01 Apr 2026, 05:00 PM',
        userId: 'OPS-MGR-01 (Clarissa T.)',
        userRole: 'Operations & Admin Manager',
        actionSummary: 'Bond refund checklist initiated (14-day window)',
        field: 'Bond Refund Form',
        beforeValue: 'Not Sent',
        afterValue: 'Sent via Portal Link',
        source: 'Ops Manual Edit'
      }
    ]
  },
  {
    id: 'RES-8879',
    bookingId: 'BK-88795',
    name: 'Poppi Scott',
    gender: 'Female',
    dob: '22 Aug 2004',
    nationality: 'Singapore',
    passportNo: 'K8821044B',
    university: 'UNSW Sydney • Media',
    status: 'Arriving',
    city: 'Sydney',
    suburb: 'Kogarah',
    propertyAddress: '486 Princess Highway, Kogarah',
    roomLabel: 'Room 1 (Twin Share)',
    bedSlot: 'Bed B',
    phone: '+61 419 882 310',
    email: 'poppi.scott@student.unsw.edu.au',
    moveIn: '16 Apr 2026',
    moveOut: '16 Nov 2026',
    flightInfo: 'SQ231 Arriving SYD 11:20',
    trelloCardId: 'TRL-4325',
    portalSyncStatus: 'Synced',
    calendarSyncStatus: 'Synced',
    history: [
      {
        id: 'DIFF-601',
        timestamp: '05 Apr 2026, 01:40 PM',
        userId: 'OPS-MGR-01 (Clarissa T.)',
        userRole: 'Operations & Admin Manager',
        actionSummary: 'Imported via Validation Gate',
        field: 'Record Creation',
        beforeValue: '—',
        afterValue: 'Verified against Passport K8821044B',
        source: 'Validation Gate'
      }
    ]
  }
];

const INITIAL_URGENT_FLAGS: UrgentFlag[] = [
  {
    id: 'URG-1',
    type: 'Flight change',
    icon: 'plane',
    residentId: 'RES-8840',
    residentName: 'Rakhal Joshi',
    address: '486 Princess Hwy, Kogarah',
    city: 'Sydney',
    detail: 'QF128 arrival delayed 4h 15m (New ETA 18:30) — airport transfer driver notified.',
    updateDate: '08 Apr 2026',
    updateTime: '08:36 am'
  },
  {
    id: 'URG-2',
    type: 'Duplicate entry warning',
    icon: 'duplicate',
    residentId: 'RES-8821',
    residentName: 'Poppin Moe',
    address: '17 Kensington Street',
    city: 'Sydney',
    detail: 'Legacy portal sync detected duplicate booking ID BK-88210B; merged into Nexus Core.',
    updateDate: '07 Apr 2026',
    updateTime: '04:12 pm'
  },
  {
    id: 'URG-3',
    type: 'Address change',
    icon: 'pin',
    residentId: 'RES-8864',
    residentName: 'Mark Henderson',
    address: '88 Tribune St, South Bank',
    city: 'Brisbane',
    detail: 'Reassigned from 14 Merivale St to preserve all-male twin-share room pairing.',
    updateDate: '06 Apr 2026',
    updateTime: '09:12 am'
  },
  {
    id: 'URG-4',
    type: 'Move-in cancellation',
    icon: 'cancel',
    residentId: 'RES-8879',
    residentName: 'Lucas Tan (Withdrawn)',
    address: '42 Macquarie St, St Lucia',
    city: 'Brisbane',
    detail: 'Student visa deferred to Term 3; bed slot reopened in Brisbane St Lucia inventory.',
    updateDate: '05 Apr 2026',
    updateTime: '11:45 am'
  }
];

const INITIAL_OPS_TASKS: OperationalTask[] = [
  {
    id: 'OPS-1',
    type: '14-Day Move-out Alert',
    icon: 'bond',
    residentId: 'RES-8821',
    residentName: 'Poppin Moe',
    address: '17 Kensington Street (SYD)',
    city: 'Sydney',
    dateLabel: 'Move out',
    dateValue: '20 Apr 2026',
    subDetail: '14-day window open • Bond refund & key return instructions due',
    actionLabel: 'Send Bond Refund Form',
    actionCompletedLabel: 'Bond Form Sent & Logged',
    actionTriggered: false,
    done: false
  },
  {
    id: 'OPS-2',
    type: 'Birthday Reminder',
    icon: 'gift',
    residentId: 'RES-8852',
    residentName: 'Eden Huygens',
    address: '42 Macquarie St, St Lucia (BNE)',
    city: 'Brisbane',
    dateLabel: 'Birthday',
    dateValue: '12 Apr 2004 (Turning 22)',
    subDetail: 'Community engagement milestone • Send greeting on resident Discord',
    actionLabel: 'Log Discord Greeting',
    actionCompletedLabel: 'Discord Greeting Sent',
    actionTriggered: false,
    done: false
  },
  {
    id: 'OPS-3',
    type: 'New Arrival Prep',
    icon: 'arrival',
    residentId: 'RES-8879',
    residentName: 'Poppi Scott',
    address: '486 Princess Hwy, Kogarah (SYD)',
    city: 'Sydney',
    dateLabel: 'Move in',
    dateValue: '16 Apr 2026',
    subDetail: 'Twin-share welcome pack, bedroom key cut & Trello check-in card ready',
    actionLabel: 'Verify Room Readiness',
    actionCompletedLabel: 'Room Verified Ready',
    actionTriggered: false,
    done: false
  }
];

const APPROVED_BOOKINGS_FOR_GATE: ApprovedBookingCandidate[] = [
  {
    bookingId: 'BK-90412',
    directorApprovedAt: '08 Apr 2026, 09:15 AM',
    approvedBy: 'Director (A. Sterling)',
    assignedCity: 'Sydney',
    assignedSuburb: 'Kensington',
    assignedProperty: '17 Kensington Street',
    assignedRoom: 'Room 2 (Twin Share)',
    assignedBed: 'Bed B',
    moveInDate: '22 Apr 2026',
    moveOutDate: '22 Oct 2026',
    portalRaw: {
      fullName: 'Kaito Takahashi',
      givenName: 'Kaito',
      familyName: 'Takahashi',
      gender: 'Male',
      dob: '14 Aug 2003',
      nationality: 'Japan',
      passportNumber: 'TZ7492018',
      email: 'k.takahashi@student.unsw.edu.au',
      phone: '+61 481 204 991',
      university: 'UNSW Sydney • Design'
    },
    passportVerified: {
      fullName: 'Kaitlyn Takahashi',
      givenName: 'Kaitlyn',
      familyName: 'Takahashi',
      gender: 'Female',
      dob: '14 Aug 2003',
      nationality: 'Japan',
      passportNumber: 'TZ7492018',
      mrzLine1: 'P<JPNTAKAHASHI<<KAITLYN<<<<<<<<<<<<<<<<<<<<<',
      mrzLine2: 'TZ74920184JPN0308149F2908142<<<<<<<<<<<<<<04',
      expiryDate: '14 Aug 2029'
    },
    mismatchFields: ['gender', 'givenName']
  },
  {
    bookingId: 'BK-90488',
    directorApprovedAt: '08 Apr 2026, 10:02 AM',
    approvedBy: 'Director (A. Sterling)',
    assignedCity: 'Brisbane',
    assignedSuburb: 'St Lucia',
    assignedProperty: '42 Macquarie Street, St Lucia',
    assignedRoom: 'Room 1 (Twin Share)',
    assignedBed: 'Bed B',
    moveInDate: '25 Apr 2026',
    moveOutDate: '25 Nov 2026',
    portalRaw: {
      fullName: 'Chloe Nguyen',
      givenName: 'Chloe',
      familyName: 'Nguyen',
      gender: 'Male',
      dob: '03 Mar 2004',
      nationality: 'Vietnam',
      passportNumber: 'C9281740',
      email: 'chloe.nguyen@uq.net.au',
      phone: '+61 422 910 448',
      university: 'UQ Brisbane • Pharmacy'
    },
    passportVerified: {
      fullName: 'Chloe Nguyen',
      givenName: 'Chloe',
      familyName: 'Nguyen',
      gender: 'Female',
      dob: '03 Mar 2004',
      nationality: 'Vietnam',
      passportNumber: 'C9281740',
      mrzLine1: 'P<VNMNGUYEN<<CHLOE<<<<<<<<<<<<<<<<<<<<<<<<<<',
      mrzLine2: 'C92817402VNM0403031F3003038<<<<<<<<<<<<<<08',
      expiryDate: '03 Mar 2030'
    },
    mismatchFields: ['gender']
  }
];

interface CalendarTurnoverEvent {
  id: string;
  residentId: string;
  residentName: string;
  type: 'move-in' | 'move-out'; // Strictly ONLY Move-ins (#F38F27) & Move-outs (#15365C) per BRD v4.2
  propertyCode: string;
  city: 'Sydney' | 'Brisbane';
  time: string;
}

const APRIL_2026_EVENTS: Record<number, CalendarTurnoverEvent[]> = {
  2: [
    { id: 'EV-1', residentId: 'RES-8840', residentName: 'Farrah H.', type: 'move-in', propertyCode: '17K SYD', city: 'Sydney', time: '10:00 AM' },
    { id: 'EV-2', residentId: 'RES-8821', residentName: 'Liam K.', type: 'move-out', propertyCode: '486P SYD', city: 'Sydney', time: '02:00 PM' }
  ],
  4: [
    { id: 'EV-3', residentId: 'RES-8852', residentName: 'Sora M.', type: 'move-in', propertyCode: '42M BNE', city: 'Brisbane', time: '11:30 AM' }
  ],
  10: [
    { id: 'EV-4', residentId: 'RES-8840', residentName: 'Rakhal J.', type: 'move-in', propertyCode: '486P SYD', city: 'Sydney', time: '06:30 PM' },
    { id: 'EV-5', residentId: 'RES-8871', residentName: 'Mike R.', type: 'move-out', propertyCode: '17K SYD', city: 'Sydney', time: '10:00 AM' },
    { id: 'EV-6', residentId: 'RES-8864', residentName: 'Amina P.', type: 'move-in', propertyCode: '88T BNE', city: 'Brisbane', time: '01:00 PM' },
    { id: 'EV-7', residentId: 'RES-8821', residentName: 'Daniel W.', type: 'move-out', propertyCode: '42M BNE', city: 'Brisbane', time: '03:00 PM' },
    { id: 'EV-8', residentId: 'RES-8879', residentName: 'Mei L.', type: 'move-in', propertyCode: '17K SYD', city: 'Sydney', time: '04:30 PM' }
  ],
  16: [
    { id: 'EV-9', residentId: 'RES-8864', residentName: 'Mark H.', type: 'move-in', propertyCode: '88T BNE', city: 'Brisbane', time: '09:00 AM' },
    { id: 'EV-10', residentId: 'RES-8879', residentName: 'Poppi S.', type: 'move-in', propertyCode: '486P SYD', city: 'Sydney', time: '01:30 PM' },
    { id: 'EV-11', residentId: 'RES-8871', residentName: 'Noah B.', type: 'move-out', propertyCode: '17K SYD', city: 'Sydney', time: '11:00 AM' },
    { id: 'EV-12', residentId: 'RES-8852', residentName: 'Zoe C.', type: 'move-out', propertyCode: '42M BNE', city: 'Brisbane', time: '02:00 PM' },
    { id: 'EV-13', residentId: 'RES-8840', residentName: 'Arjun S.', type: 'move-in', propertyCode: '486P SYD', city: 'Sydney', time: '05:00 PM' },
    { id: 'EV-14', residentId: 'RES-8821', residentName: 'Hannah G.', type: 'move-out', propertyCode: '88T BNE', city: 'Brisbane', time: '04:00 PM' }
  ],
  20: [
    { id: 'EV-15', residentId: 'RES-8821', residentName: 'Poppin Moe', type: 'move-out', propertyCode: '17K SYD', city: 'Sydney', time: '10:00 AM' },
    { id: 'EV-16', residentId: 'RES-8852', residentName: 'Tariq A.', type: 'move-in', propertyCode: '42M BNE', city: 'Brisbane', time: '02:30 PM' }
  ],
  25: [
    { id: 'EV-17', residentId: 'RES-8879', residentName: 'Elena V.', type: 'move-in', propertyCode: '17K SYD', city: 'Sydney', time: '11:00 AM' },
    { id: 'EV-18', residentId: 'RES-8864', residentName: 'Samir K.', type: 'move-out', propertyCode: '88T BNE', city: 'Brisbane', time: '01:00 PM' }
  ]
};

interface PropertyUnit {
  id: string;
  city: 'Sydney' | 'Brisbane';
  suburb: string;
  address: string;
  propertyManager: string;
  phone: string;
  totalRooms: number;
  rooms: Array<{
    roomLabel: string;
    roomType: 'Twin Share' | 'Single';
    genderRule: 'Female Only' | 'Male Only' | 'Single Occupancy';
    slots: Array<{
      bedSlot: string;
      residentId: string | null;
    }>;
  }>;
}

const INITIAL_PROPERTIES: PropertyUnit[] = [
  {
    id: 'PROP-SYD-01',
    city: 'Sydney',
    suburb: 'Kensington',
    address: '17 Kensington Street',
    propertyManager: 'Everlast L.',
    phone: '+61 400 123 456',
    totalRooms: 5,
    rooms: [
      {
        roomLabel: 'Room 1 (Twin Share)',
        roomType: 'Twin Share',
        genderRule: 'Male Only',
        slots: [
          { bedSlot: 'Bed A', residentId: 'RES-8871' },
          { bedSlot: 'Bed B', residentId: null }
        ]
      },
      {
        roomLabel: 'Room 2 (Twin Share)',
        roomType: 'Twin Share',
        genderRule: 'Female Only',
        slots: [
          { bedSlot: 'Bed A', residentId: 'RES-8821' },
          { bedSlot: 'Bed B', residentId: null }
        ]
      }
    ]
  },
  {
    id: 'PROP-SYD-02',
    city: 'Sydney',
    suburb: 'Kogarah',
    address: '486 Princess Highway, Kogarah',
    propertyManager: 'Everlast L.',
    phone: '+61 400 982 114',
    totalRooms: 5,
    rooms: [
      {
        roomLabel: 'Room 1 (Twin Share)',
        roomType: 'Twin Share',
        genderRule: 'Female Only',
        slots: [
          { bedSlot: 'Bed A', residentId: 'RES-8840' },
          { bedSlot: 'Bed B', residentId: 'RES-8879' }
        ]
      }
    ]
  },
  {
    id: 'PROP-BNE-01',
    city: 'Brisbane',
    suburb: 'St Lucia',
    address: '42 Macquarie Street, St Lucia',
    propertyManager: 'Marcus C.',
    phone: '+61 411 204 889',
    totalRooms: 5,
    rooms: [
      {
        roomLabel: 'Room 1 (Twin Share)',
        roomType: 'Twin Share',
        genderRule: 'Female Only',
        slots: [
          { bedSlot: 'Bed A', residentId: 'RES-8852' },
          { bedSlot: 'Bed B', residentId: null }
        ]
      }
    ]
  },
  {
    id: 'PROP-BNE-02',
    city: 'Brisbane',
    suburb: 'South Bank',
    address: '88 Tribune Street, South Bank',
    propertyManager: 'Sarah N.',
    phone: '+61 433 771 029',
    totalRooms: 5,
    rooms: [
      {
        roomLabel: 'Room 2 (Twin Share)',
        roomType: 'Twin Share',
        genderRule: 'Male Only',
        slots: [
          { bedSlot: 'Bed A', residentId: 'RES-8864' },
          { bedSlot: 'Bed B', residentId: null }
        ]
      }
    ]
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation & Primary State
  const [activePage, setActivePage] = useState<'action-hub' | 'directory' | 'audit-core'>('action-hub');
  const [residents, setResidents] = useState<ResidentRecord[]>(INITIAL_RESIDENTS);
  const [properties, setProperties] = useState<PropertyUnit[]>(INITIAL_PROPERTIES);
  const [urgentFlags, setUrgentFlags] = useState<UrgentFlag[]>(INITIAL_URGENT_FLAGS);
  const [opsTasks, setOpsTasks] = useState<OperationalTask[]>(INITIAL_OPS_TASKS);
  const [calendarEvents, setCalendarEvents] = useState<Record<number, CalendarTurnoverEvent[]>>(APRIL_2026_EVENTS);

  // Slide-out Resident Context & Version History Drawer
  const [selectedResidentId, setSelectedResidentId] = useState<string | null>(null);
  const [drawerTab, setDrawerTab] = useState<'context' | 'history'>('context');

  // Targeted Import & Validation Gate Modal
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<string>('BK-90412');
  const [gateStep, setGateStep] = useState<'lookup' | 'verify'>('verify');
  const [resolvedFields, setResolvedFields] = useState<Record<string, boolean>>({});
  const [importedBookingIds, setImportedBookingIds] = useState<string[]>([]);

  // Quick Report Urgent Update Modal
  const [isUrgentModalOpen, setIsUrgentModalOpen] = useState(false);
  const [newUrgentType, setNewUrgentType] = useState<UrgentFlag['type']>('Flight change');
  const [newUrgentResidentId, setNewUrgentResidentId] = useState<string>('RES-8821');
  const [newUrgentDetail, setNewUrgentDetail] = useState<string>('');

  // Selected Day Breakdown Popover/Modal
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number | null>(null);

  // Toast Notification Banner
  const [toastMessage, setToastMessage] = useState<{ title: string; subtitle: string } | null>(null);

  // Collapsible Portfolio Demo Guide
  const [isDemoGuideOpen, setIsDemoGuideOpen] = useState(true);

  const triggerToast = (title: string, subtitle: string) => {
    setToastMessage({ title, subtitle });
    setTimeout(() => {
      setToastMessage((prev) => (prev?.title === title ? null : prev));
    }, 4200);
  };

  const selectedResident = useMemo(
    () => residents.find((r) => r.id === selectedResidentId) || null,
    [residents, selectedResidentId]
  );

  const openResidentDrawer = (residentId: string, initialTab: 'context' | 'history' = 'context') => {
    setSelectedResidentId(residentId);
    setDrawerTab(initialTab);
  };

  // Handler: Trigger 14-day Bond Refund Form / Discord Greeting / Arrival Check
  const handleTriggerOpsAction = (taskId: string) => {
    setOpsTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const nextTriggered = !task.actionTriggered;
        if (nextTriggered) {
          // Stamp audit log on linked resident
          setResidents((resList) =>
            resList.map((r) =>
              r.id === task.residentId
                ? {
                    ...r,
                    history: [
                      {
                        id: `DIFF-${Date.now()}`,
                        timestamp: 'Just now (08 Apr 2026)',
                        userId: 'OPS-MGR-01 (Clarissa T.)',
                        userRole: 'Operations & Admin Manager',
                        actionSummary: `Triggered "${task.actionLabel}" from Action Hub`,
                        field: task.type,
                        beforeValue: 'Pending Action',
                        afterValue: task.actionCompletedLabel,
                        source: 'Ops Manual Edit'
                      },
                      ...r.history
                    ]
                  }
                : r
            )
          );
          triggerToast(
            task.actionCompletedLabel,
            `Logged to ${task.residentName}'s Nexus Core audit trail`
          );
        }
        return { ...task, actionTriggered: nextTriggered };
      })
    );
  };

  const handleToggleOpsDone = (taskId: string) => {
    setOpsTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    );
  };

  // Handler: Report Urgent Update
  const handleAddUrgentFlag = (e: React.FormEvent) => {
    e.preventDefault();
    const targetRes = residents.find((r) => r.id === newUrgentResidentId) || residents[0];
    const iconMap: Record<UrgentFlag['type'], UrgentFlag['icon']> = {
      'Flight change': 'plane',
      'Move-in cancellation': 'cancel',
      'Address change': 'pin',
      'Duplicate entry warning': 'duplicate'
    };
    const created: UrgentFlag = {
      id: `URG-${Date.now()}`,
      type: newUrgentType,
      icon: iconMap[newUrgentType],
      residentId: targetRes.id,
      residentName: targetRes.name,
      address: targetRes.propertyAddress,
      city: targetRes.city,
      detail: newUrgentDetail.trim() || 'Flagged by Ops Manager for immediate schedule coordination.',
      updateDate: '08 Apr 2026',
      updateTime: 'Just now'
    };
    setUrgentFlags((prev) => [created, ...prev]);
    setIsUrgentModalOpen(false);
    setNewUrgentDetail('');
    triggerToast('Urgent Flag Published', `${newUrgentType} logged for ${targetRes.name}`);
  };

  // Handler: Commit Validated Booking from Validation Gate into Nexus Data Core
  const activeGateCandidate = useMemo(
    () =>
      APPROVED_BOOKINGS_FOR_GATE.find((b) => b.bookingId === selectedBookingId) ||
      APPROVED_BOOKINGS_FOR_GATE[0],
    [selectedBookingId]
  );

  const allMismatchesResolved = activeGateCandidate.mismatchFields.every(
    (field) => resolvedFields[field]
  );

  const handleCommitValidatedBooking = () => {
    if (!allMismatchesResolved) return;
    const newResId = `RES-${Math.floor(8900 + Math.random() * 900)}`;
    const verified = activeGateCandidate.passportVerified;

    const newResident: ResidentRecord = {
      id: newResId,
      bookingId: activeGateCandidate.bookingId,
      name: verified.fullName,
      gender: verified.gender,
      dob: verified.dob,
      nationality: verified.nationality,
      passportNo: verified.passportNumber,
      university: activeGateCandidate.portalRaw.university,
      status: 'Arriving',
      city: activeGateCandidate.assignedCity,
      suburb: activeGateCandidate.assignedSuburb,
      propertyAddress: activeGateCandidate.assignedProperty,
      roomLabel: activeGateCandidate.assignedRoom,
      bedSlot: activeGateCandidate.assignedBed,
      phone: activeGateCandidate.portalRaw.phone,
      email: activeGateCandidate.portalRaw.email,
      moveIn: activeGateCandidate.moveInDate,
      moveOut: activeGateCandidate.moveOutDate,
      flightInfo: 'Awaiting flight manifest upload',
      trelloCardId: `TRL-${Math.floor(4400 + Math.random() * 500)}`,
      portalSyncStatus: 'Synced',
      calendarSyncStatus: 'Synced',
      history: [
        {
          id: `DIFF-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userId: 'OPS-MGR-01 (Clarissa T.)',
          userRole: 'Operations & Admin Manager',
          actionSummary: `Committed ${activeGateCandidate.bookingId} via Validation Gate (Resolved ${activeGateCandidate.mismatchFields.join(' & ')})`,
          field: 'Gender & Identity Gate',
          beforeValue: `Portal: ${activeGateCandidate.portalRaw.givenName} (${activeGateCandidate.portalRaw.gender})`,
          afterValue: `Passport: ${verified.givenName} (${verified.gender})`,
          source: 'Validation Gate'
        }
      ]
    };

    // 1. Add to Nexus Data Core
    setResidents((prev) => [newResident, ...prev]);

    // 2. Place into assigned twin-share room bed slot
    setProperties((prev) =>
      prev.map((prop) => {
        if (prop.address !== activeGateCandidate.assignedProperty) return prop;
        return {
          ...prop,
          rooms: prop.rooms.map((room) => {
            if (room.roomLabel !== activeGateCandidate.assignedRoom) return room;
            return {
              ...room,
              slots: room.slots.map((slot) =>
                slot.bedSlot === activeGateCandidate.assignedBed
                  ? { ...slot, residentId: newResId }
                  : slot
              )
            };
          })
        };
      })
    );

    // 3. Add Move-in pill (#F38F27) onto Workload Planner Calendar (Day 22)
    setCalendarEvents((prev) => ({
      ...prev,
      22: [
        ...(prev[22] || []),
        {
          id: `EV-${Date.now()}`,
          residentId: newResId,
          residentName: verified.fullName,
          type: 'move-in',
          propertyCode: activeGateCandidate.assignedCity === 'Sydney' ? '17K SYD' : '42M BNE',
          city: activeGateCandidate.assignedCity,
          time: '02:00 PM'
        }
      ]
    }));

    setImportedBookingIds((prev) => [...prev, activeGateCandidate.bookingId]);
    setIsGateOpen(false);
    setResolvedFields({});
    triggerToast(
      `Committed ${verified.fullName} to Nexus Core`,
      `Placed in ${activeGateCandidate.assignedProperty} (${activeGateCandidate.assignedRoom}) & synced to Calendar`
    );
  };

  // Handler: Edit Resident Field inside Context Drawer (creates immediate Diff stamp)
  const handleUpdateResidentField = (
    residentId: string,
    fieldLabel: string,
    key: keyof ResidentRecord,
    newValue: string
  ) => {
    setResidents((prev) =>
      prev.map((r) => {
        if (r.id !== residentId) return r;
        const oldVal = String(r[key] || '—');
        if (oldVal === newValue) return r;
        const diffEntry: DiffEntry = {
          id: `DIFF-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userId: 'OPS-MGR-01 (Clarissa T.)',
          userRole: 'Operations & Admin Manager',
          actionSummary: `Edited ${fieldLabel} in Nexus Core`,
          field: fieldLabel,
          beforeValue: oldVal,
          afterValue: newValue,
          source: 'Ops Manual Edit'
        };
        return {
          ...r,
          [key]: newValue,
          portalSyncStatus: 'Pending Push',
          history: [diffEntry, ...r.history]
        };
      })
    );
    triggerToast(
      'Change Stamped to Version History',
      `User ID OPS-MGR-01 recorded on ${fieldLabel}`
    );
  };

  // Handler: One-way Targeted Push Sync
  const handlePushSync = (residentId: string, target: 'portal' | 'trello') => {
    setResidents((prev) =>
      prev.map((r) => {
        if (r.id !== residentId) return r;
        const diffEntry: DiffEntry = {
          id: `DIFF-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userId: 'OPS-MGR-01 (Clarissa T.)',
          userRole: 'Operations & Admin Manager',
          actionSummary:
            target === 'portal'
              ? 'One-way push to Legacy Booking Portal'
              : `Synced status to Trello Card ${r.trelloCardId}`,
          field: target === 'portal' ? 'Legacy Portal Sync' : 'Trello Ops Handshake',
          beforeValue: 'Pending Push',
          afterValue: 'Synced (1-Way Verified)',
          source: 'Nexus Core'
        };
        return {
          ...r,
          portalSyncStatus: target === 'portal' ? 'Synced' : r.portalSyncStatus,
          history: [diffEntry, ...r.history]
        };
      })
    );
    triggerToast(
      target === 'portal' ? 'Pushed to Legacy Portal' : 'Trello Card Updated',
      'Single source of truth preserved — zero spreadsheet drift'
    );
  };

  // Handler: Revert a Diff Entry
  const handleRevertDiff = (residentId: string, diff: DiffEntry) => {
    if (diff.beforeValue === '—' || diff.beforeValue.includes('Legacy Portal Error')) {
      triggerToast('Protected Record', 'Initial Validation Gate records cannot be reverted to unverified portal data.');
      return;
    }
    setResidents((prev) =>
      prev.map((r) => {
        if (r.id !== residentId) return r;
        const updates: Partial<ResidentRecord> = {};
        if (diff.field === 'Move-out Date') updates.moveOut = diff.beforeValue;
        if (diff.field === 'Flight Arrival ETA') updates.flightInfo = diff.beforeValue;
        if (diff.field === 'Property Address') updates.propertyAddress = diff.beforeValue;
        if (diff.field === 'Lifecycle Status') updates.status = diff.beforeValue as ResidentRecord['status'];

        const revertStamp: DiffEntry = {
          id: `DIFF-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userId: 'OPS-MGR-01 (Clarissa T.)',
          userRole: 'Operations & Admin Manager',
          actionSummary: `Reverted ${diff.field} to prior snapshot`,
          field: diff.field,
          beforeValue: diff.afterValue,
          afterValue: diff.beforeValue,
          source: 'Ops Manual Edit'
        };
        return {
          ...r,
          ...updates,
          history: [revertStamp, ...r.history]
        };
      })
    );
    triggerToast('Snapshot Restored', `Reverted ${diff.field} to "${diff.beforeValue}"`);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1E2939] flex font-sans antialiased">
      {/* ====================================================================
          1. SLIM PRIMARY NAVY NAVIGATION RAIL (#15365C)
      ==================================================================== */}
      <aside className="fixed left-0 top-0 bottom-0 w-20 bg-[#15365C] flex flex-col items-center py-5 z-30 shadow-xl border-r border-white/10">
        <button
          onClick={() => setActivePage('action-hub')}
          className="focus:outline-none group"
          title="Nexus RLM — Action Hub"
        >
          <NexusHexLogo compact />
        </button>

        <nav className="mt-8 flex flex-col gap-3 w-full px-2.5">
          <NavRailButton
            active={activePage === 'action-hub'}
            onClick={() => setActivePage('action-hub')}
            icon={<LayoutDashboard size={21} />}
            label="Action Hub"
            badge={urgentFlags.filter((u) => !u.resolved).length}
          />
          <NavRailButton
            active={activePage === 'directory'}
            onClick={() => setActivePage('directory')}
            icon={<Building2 size={21} />}
            label="Properties"
          />
          <NavRailButton
            active={activePage === 'audit-core'}
            onClick={() => setActivePage('audit-core')}
            icon={<History size={21} />}
            label="Audit Log"
          />
        </nav>

        {/* Bottom Targeted Import Trigger (#F38F27 Action Orange) */}
        <div className="mt-auto flex flex-col items-center gap-3 w-full px-2.5">
          <button
            onClick={() => {
              setGateStep('verify');
              setResolvedFields({});
              setIsGateOpen(true);
            }}
            className="w-full aspect-square rounded-xl bg-[#F38F27] hover:bg-[#e07d16] text-white flex flex-col items-center justify-center shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            title="Targeted Import & Validation Gate (Booking ID)"
          >
            <Plus size={22} strokeWidth={2.6} />
            <span className="text-[9px] font-bold tracking-wide uppercase mt-0.5">Import</span>
          </button>

          <div
            className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[11px] font-bold text-white"
            title="Logged in: Clarissa T. (Operations & Admin Manager)"
          >
            CT
          </div>
        </div>
      </aside>

      {/* ====================================================================
          MAIN WORKSPACE CANVAS
      ==================================================================== */}
      <div className="flex-1 ml-20 flex flex-col min-w-0">
        {/* Top Operational Context Strip (Replaces the 3 Siloed Spreadsheets) */}
        <header className="bg-white border-b border-gray-200 px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#15365C]">
              NEXUS RLM
            </span>
            <span className="text-gray-300">|</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
              <Building2 size={13} className="text-[#15365C]" />
              Sydney (15) &amp; Brisbane (20) • 35 Properties • 334 Twin-Share Beds
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#066839]/10 border border-[#066839]/20 text-[#066839] text-xs font-semibold">
              <Database size={13} />
              <span>Nexus Data Core Active (3 Spreadsheets Retired)</span>
            </div>
            <button
              onClick={() => {
                setGateStep('verify');
                setResolvedFields({});
                setIsGateOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F38F27] hover:bg-[#df7e18] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <ShieldCheck size={14} />
              <span>Import Approved Booking</span>
            </button>
          </div>
        </header>

        {/* Active Page View */}
        {activePage === 'action-hub' && (
          <ActionHubView
            urgentFlags={urgentFlags}
            opsTasks={opsTasks}
            calendarEvents={calendarEvents}
            residents={residents}
            onOpenResident={openResidentDrawer}
            onTriggerOpsAction={handleTriggerOpsAction}
            onToggleOpsDone={handleToggleOpsDone}
            onOpenUrgentModal={() => setIsUrgentModalOpen(true)}
            selectedDay={selectedCalendarDay}
            onSelectDay={setSelectedCalendarDay}
          />
        )}

        {activePage === 'directory' && (
          <PropertyDirectoryView
            properties={properties}
            residents={residents}
            onOpenResident={openResidentDrawer}
            onOpenImportGate={() => {
              setGateStep('verify');
              setResolvedFields({});
              setIsGateOpen(true);
            }}
          />
        )}

        {activePage === 'audit-core' && (
          <GlobalAuditTrailView
            residents={residents}
            onOpenResident={openResidentDrawer}
          />
        )}
      </div>

      {/* ====================================================================
          3. TARGETED IMPORT & VALIDATION GATE MODAL (BRD v4.2)
      ==================================================================== */}
      {isGateOpen && (
        <ValidationGateModal
          step={gateStep}
          setStep={setGateStep}
          selectedBookingId={selectedBookingId}
          setSelectedBookingId={(id) => {
            setSelectedBookingId(id);
            setResolvedFields({});
          }}
          candidate={activeGateCandidate}
          resolvedFields={resolvedFields}
          onToggleResolveField={(field) =>
            setResolvedFields((prev) => ({ ...prev, [field]: !prev[field] }))
          }
          allResolved={allMismatchesResolved}
          alreadyImported={importedBookingIds.includes(activeGateCandidate.bookingId)}
          onCommit={handleCommitValidatedBooking}
          onClose={() => setIsGateOpen(false)}
        />
      )}

      {/* ====================================================================
          QUICK REPORT URGENT UPDATE MODAL
      ==================================================================== */}
      {isUrgentModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-[1px] z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl border border-gray-200 overflow-hidden">
            <div className="bg-[#fef2f2] px-6 py-4 border-b border-red-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle size={18} className="text-[#EC221F]" />
                <h3 className="font-bold text-gray-900 text-base">Report Urgent Operational Flag</h3>
              </div>
              <button
                onClick={() => setIsUrgentModalOpen(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddUrgentFlag} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Alert Category
                </label>
                <select
                  value={newUrgentType}
                  onChange={(e) => setNewUrgentType(e.target.value as UrgentFlag['type'])}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#15365C]"
                >
                  <option value="Flight change">Flight change</option>
                  <option value="Move-in cancellation">Move-in cancellation</option>
                  <option value="Address change">Address change</option>
                  <option value="Duplicate entry warning">Duplicate entry warning</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Affected Resident
                </label>
                <select
                  value={newUrgentResidentId}
                  onChange={(e) => setNewUrgentResidentId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#15365C]"
                >
                  {residents.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {r.propertyAddress} ({r.city})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Operational Note
                </label>
                <textarea
                  rows={3}
                  value={newUrgentDetail}
                  onChange={(e) => setNewUrgentDetail(e.target.value)}
                  placeholder="e.g., Flight QF12 delayed 3 hours; update driver & twin-share roommate..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#15365C]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUrgentModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#15365C] text-white rounded-lg text-sm font-semibold hover:bg-[#0f2947]"
                >
                  Publish to Action Hub
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ====================================================================
          5. SLIDE-OUT RESIDENT CONTEXT & VERSION HISTORY ("DIFF") DRAWER
      ==================================================================== */}
      {selectedResident && (
        <ResidentDrawer
          resident={selectedResident}
          activeTab={drawerTab}
          setActiveTab={setDrawerTab}
          onClose={() => setSelectedResidentId(null)}
          onUpdateField={handleUpdateResidentField}
          onPushSync={handlePushSync}
          onRevertDiff={handleRevertDiff}
        />
      )}

      {/* ====================================================================
          TOAST FEEDBACK BANNER
      ==================================================================== */}
      {toastMessage && (
        <div className="fixed bottom-5 left-24 z-50 bg-[#15365C] text-white px-4 py-3 rounded-xl shadow-2xl border border-white/15 flex items-center gap-3 max-w-md animate-in fade-in slide-in-from-bottom-3">
          <div className="w-8 h-8 rounded-lg bg-[#066839] flex items-center justify-center shrink-0">
            <CheckCircle2 size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight">{toastMessage.title}</p>
            <p className="text-xs text-blue-100 mt-0.5">{toastMessage.subtitle}</p>
          </div>
        </div>
      )}

      {/* ====================================================================
          6. UNOBTRUSIVE FLOATING PORTFOLIO CASE STUDY GUIDE
      ==================================================================== */}
      <div className="fixed bottom-4 right-4 z-40">
        {isDemoGuideOpen ? (
          <div className="w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="bg-[#15365C] px-4 py-2.5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#F38F27]" />
                <span className="text-xs font-bold tracking-wide uppercase">
                  Case Study Walkthrough (BRD v4.2)
                </span>
              </div>
              <button
                onClick={() => setIsDemoGuideOpen(false)}
                className="text-white/70 hover:text-white text-xs font-medium"
                title="Minimize guide"
              >
                Hide
              </button>
            </div>
            <div className="p-3.5 space-y-2 text-xs">
              <p className="text-gray-500 leading-relaxed">
                Explore how <strong className="text-gray-800">Nexus RLM</strong> collapses 3 siloed spreadsheets into a single command center:
              </p>
              <button
                onClick={() => {
                  setActivePage('action-hub');
                  setSelectedResidentId(null);
                }}
                className="w-full text-left p-2 rounded-lg hover:bg-blue-50 border border-gray-100 flex items-center justify-between group transition-colors cursor-pointer"
              >
                <span>
                  <strong className="text-[#15365C]">1. Action Hub:</strong> Priority alerts &amp; Busy Day turnover calendar
                </span>
                <ArrowRight size={13} className="text-gray-400 group-hover:text-[#15365C]" />
              </button>
              <button
                onClick={() => {
                  setSelectedBookingId('BK-90412');
                  setGateStep('verify');
                  setResolvedFields({});
                  setIsGateOpen(true);
                }}
                className="w-full text-left p-2 rounded-lg hover:bg-orange-50 border border-gray-100 flex items-center justify-between group transition-colors cursor-pointer"
              >
                <span>
                  <strong className="text-[#F38F27]">2. Validation Gate:</strong> Catch Portal vs. Passport gender mismatch
                </span>
                <ArrowRight size={13} className="text-gray-400 group-hover:text-[#F38F27]" />
              </button>
              <button
                onClick={() => {
                  setActivePage('directory');
                  setSelectedResidentId(null);
                }}
                className="w-full text-left p-2 rounded-lg hover:bg-blue-50 border border-gray-100 flex items-center justify-between group transition-colors cursor-pointer"
              >
                <span>
                  <strong className="text-[#15365C]">3. Property Drilldown:</strong> Twin-share rooms across SYD &amp; BNE
                </span>
                <ArrowRight size={13} className="text-gray-400 group-hover:text-[#15365C]" />
              </button>
              <button
                onClick={() => openResidentDrawer('RES-8821', 'history')}
                className="w-full text-left p-2 rounded-lg hover:bg-emerald-50 border border-gray-100 flex items-center justify-between group transition-colors cursor-pointer"
              >
                <span>
                  <strong className="text-[#066839]">4. &ldquo;Who Edited This?&rdquo; Diff:</strong> User ID &amp; timestamp audit trail
                </span>
                <ArrowRight size={13} className="text-gray-400 group-hover:text-[#066839]" />
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsDemoGuideOpen(true)}
            className="bg-[#15365C] hover:bg-[#0f2947] text-white px-3.5 py-2 rounded-full shadow-xl border border-white/15 flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer"
          >
            <Sparkles size={14} className="text-[#F38F27]" />
            <span>Portfolio Demo Guide</span>
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// NAVIGATION RAIL BUTTON
// ============================================================================
function NavRailButton({
  active,
  onClick,
  icon,
  label,
  badge
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full py-2.5 rounded-xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
        active
          ? 'bg-white/15 text-white shadow-inner'
          : 'text-white/65 hover:text-white hover:bg-white/5'
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium tracking-tight">{label}</span>
      {typeof badge === 'number' && badge > 0 && (
        <span className="absolute top-1.5 right-2 w-4 h-4 rounded-full bg-[#EC221F] text-white text-[10px] font-bold flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
}

// ============================================================================
// VIEW 1: ACTION HUB (CONTROL TOWER + WORKLOAD PLANNER CALENDAR)
// ============================================================================
function ActionHubView({
  urgentFlags,
  opsTasks,
  calendarEvents,
  residents,
  onOpenResident,
  onTriggerOpsAction,
  onToggleOpsDone,
  onOpenUrgentModal,
  selectedDay,
  onSelectDay
}: {
  urgentFlags: UrgentFlag[];
  opsTasks: OperationalTask[];
  calendarEvents: Record<number, CalendarTurnoverEvent[]>;
  residents: ResidentRecord[];
  onOpenResident: (id: string, tab?: 'context' | 'history') => void;
  onTriggerOpsAction: (id: string) => void;
  onToggleOpsDone: (id: string) => void;
  onOpenUrgentModal: () => void;
  selectedDay: number | null;
  onSelectDay: (day: number | null) => void;
}) {
  const [cityFilter, setCityFilter] = useState<'ALL' | 'Sydney' | 'Brisbane'>('ALL');
  const [calendarView, setCalendarView] = useState<'month' | 'week'>('month');

  const filteredUrgent = useMemo(
    () => urgentFlags.filter((u) => cityFilter === 'ALL' || u.city === cityFilter),
    [urgentFlags, cityFilter]
  );

  const filteredOps = useMemo(
    () => opsTasks.filter((t) => cityFilter === 'ALL' || t.city === cityFilter),
    [opsTasks, cityFilter]
  );

  // April 2026 starts on Wednesday (offset 3 from Sunday)
  const aprilDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const startOffset = 3; // Sun=0, Mon=1, Tue=2, Wed=3

  return (
    <main className="p-5 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full space-y-7">
      {/* Page Title & City Filter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-[30px] font-bold text-[#1E2939] tracking-tight">
            Action Hub
          </h1>
          <p className="text-sm md:text-[15px] text-[#757575] mt-0.5">
            Control Tower for urgent schedule disruptions, 14-day bond alerts, and move-in/move-out workload.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-gray-200 shadow-xs self-start">
          {(['ALL', 'Sydney', 'Brisbane'] as const).map((city) => (
            <button
              key={city}
              onClick={() => setCityFilter(city)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                cityFilter === city
                  ? 'bg-[#15365C] text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {city === 'ALL' ? 'All Regions (35)' : city === 'Sydney' ? 'Sydney (15)' : 'Brisbane (20)'}
            </button>
          ))}
        </div>
      </div>

      {/* ====================================================================
          PART A: PRIORITY TASK ENGINE (2-Column Bento Cards)
      ==================================================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Urgent Flags */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden flex flex-col">
          <div className="bg-[#fef2f2] px-5 py-3.5 border-b border-red-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <AlertTriangle size={18} className="text-[#EC221F]" />
              <div>
                <h2 className="font-bold text-[#1E2939] text-base leading-tight">Urgent updates</h2>
                <p className="text-[11px] text-[#EC221F] font-medium">
                  Immediate schedule &amp; data-integrity exceptions
                </p>
              </div>
            </div>
            <span className="text-2xl font-extrabold text-[#EC221F]">{filteredUrgent.length}</span>
          </div>

          <div className="divide-y divide-gray-200 flex-1">
            {filteredUrgent.map((item) => (
              <div
                key={item.id}
                className="px-5 py-4 hover:bg-red-50/20 transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1.5 max-w-md">
                  <div className="flex items-center gap-2">
                    {item.icon === 'plane' && <Plane size={15} className="text-[#F38F27]" />}
                    {item.icon === 'cancel' && <XCircle size={15} className="text-[#EC221F]" />}
                    {item.icon === 'pin' && <MapPin size={15} className="text-[#15365C]" />}
                    {item.icon === 'duplicate' && <ShieldAlert size={15} className="text-[#EC221F]" />}
                    <span className="font-semibold text-sm text-[#1E2939]">{item.type}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                      {item.city}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.detail}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 pt-0.5">
                    <span>
                      <strong className="text-gray-700">Resident:</strong> {item.residentName}
                    </span>
                    <span>
                      <strong className="text-gray-700">Property:</strong> {item.address}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded border border-gray-200 bg-gray-50 text-[11px] text-gray-700">
                      {item.updateDate}
                    </span>
                    <span className="px-2 py-0.5 rounded border border-gray-200 bg-gray-50 text-[11px] text-gray-700">
                      {item.updateTime}
                    </span>
                  </div>
                  <button
                    onClick={() => onOpenResident(item.residentId, 'history')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1455A1] hover:underline cursor-pointer"
                  >
                    <History size={13} />
                    <span>Inspect &amp; Diff</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-gray-50/70 border-t border-gray-200 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onOpenResident('RES-8840', 'history')}
              className="flex-1 py-2.5 px-4 rounded-lg border border-[#1455A1] text-[#1455A1] text-xs font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
            >
              View audit history log
            </button>
            <button
              onClick={onOpenUrgentModal}
              className="flex-1 py-2.5 px-4 rounded-lg bg-[#15365C] text-white text-xs font-semibold hover:bg-[#0f2947] transition-colors cursor-pointer"
            >
              + Report an urgent update
            </button>
          </div>
        </div>

        {/* Card 2: Operational Updates */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden flex flex-col">
          <div className="bg-[#ebffee] px-5 py-3.5 border-b border-emerald-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Bell size={18} className="text-[#066839]" />
              <div>
                <h2 className="font-bold text-[#1E2939] text-base leading-tight">
                  Operational updates
                </h2>
                <p className="text-[11px] text-[#066839] font-medium">
                  14-day move-out bond triggers &amp; resident milestones
                </p>
              </div>
            </div>
            <span className="text-2xl font-extrabold text-[#066839]">
              {filteredOps.filter((t) => !t.done).length}
            </span>
          </div>

          <div className="divide-y divide-gray-200 flex-1">
            {filteredOps.map((task) => (
              <div
                key={task.id}
                className={`px-5 py-4 transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                  task.done ? 'bg-gray-50/80 opacity-60' : 'hover:bg-emerald-50/20'
                }`}
              >
                <div className="space-y-1.5 max-w-md">
                  <div className="flex items-center gap-2">
                    {task.icon === 'bond' && <ClipboardCheck size={15} className="text-[#15365C]" />}
                    {task.icon === 'gift' && <Gift size={15} className="text-[#066839]" />}
                    {task.icon === 'arrival' && <UserCheck size={15} className="text-[#F38F27]" />}
                    <span
                      className={`font-semibold text-sm ${
                        task.done ? 'line-through text-gray-500' : 'text-[#1E2939]'
                      }`}
                    >
                      {task.type}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                      {task.city}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">{task.subDetail}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                    <button
                      onClick={() => onOpenResident(task.residentId, 'context')}
                      className="text-left hover:underline cursor-pointer"
                    >
                      <strong className="text-gray-700">Resident:</strong>{' '}
                      <span className="text-[#1455A1] font-medium">{task.residentName}</span>
                    </button>
                    <span>
                      <strong className="text-gray-700">{task.dateLabel}:</strong> {task.dateValue}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <button
                    onClick={() => onTriggerOpsAction(task.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      task.actionTriggered
                        ? 'bg-[#066839] text-white shadow-xs'
                        : 'bg-[#F38F27]/15 text-[#b86209] border border-[#F38F27]/30 hover:bg-[#F38F27] hover:text-white'
                    }`}
                  >
                    {task.actionTriggered ? <Check size={13} /> : <Send size={12} />}
                    <span>
                      {task.actionTriggered ? task.actionCompletedLabel : task.actionLabel}
                    </span>
                  </button>

                  <button
                    onClick={() => onToggleOpsDone(task.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1455A1] hover:underline cursor-pointer"
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                        task.done
                          ? 'bg-[#066839] border-[#066839] text-white'
                          : 'border-gray-400 bg-white'
                      }`}
                    >
                      {task.done && <Check size={10} strokeWidth={3} />}
                    </span>
                    <span>{task.done ? 'Completed' : 'Mark as done'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-gray-50/70 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
            <span>Auto-surfaced from Nexus Core lifecycle dates (T-14d Move-out &amp; Birthdays)</span>
            <span className="font-semibold text-[#066839]">Zero manual spreadsheet checks</span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          PART B: WORKLOAD PLANNER CALENDAR (BRD v4.2 Strict Rules)
          - Shows ONLY Move-ins (#F38F27 Orange) and Move-outs (#15365C Navy)
          - Zero daily occupancy/gap bars
          - Visual "Busy Day" badges on high-turnover days
      ==================================================================== */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CalendarIcon size={20} className="text-[#15365C]" />
            <div>
              <h2 className="text-lg md:text-xl font-bold text-[#1E2939]">
                Workload Planner Calendar
              </h2>
              <p className="text-xs text-gray-500">
                High-signal turnover view — displays Move-ins &amp; Move-outs only (no noisy occupancy bars)
              </p>
            </div>
          </div>

          {/* Strict BRD v4.2 Legend + View Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-[#F38F27]">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#F38F27]" />
                Move-in
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#15365C]">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#15365C]" />
                Move-out
              </span>
              <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                <Zap size={11} className="text-[#F38F27]" />
                Busy Day (4+ Turnovers)
              </span>
            </div>

            <div className="flex bg-gray-200/80 p-0.5 rounded-lg text-xs font-semibold">
              <button
                onClick={() => setCalendarView('month')}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  calendarView === 'month'
                    ? 'bg-white text-[#15365C] shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setCalendarView('week')}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  calendarView === 'week'
                    ? 'bg-white text-[#15365C] shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Peak Week (Apr 12–18)
              </button>
            </div>
          </div>
        </div>

        {/* Calendar Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
          {/* Month Bar */}
          <div className="px-5 py-3.5 border-b border-gray-200 flex items-center justify-between bg-gray-50/50">
            <div className="flex items-center gap-3">
              <span className="font-bold text-base text-[#15365C]">April 2026</span>
              <span className="text-xs text-gray-500">
                • Click any event pill to inspect resident or day cell for turnover manifest
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="px-2.5 py-1 rounded bg-white border border-gray-200 font-medium text-gray-700">
                Today: 08 Apr 2026
              </span>
            </div>
          </div>

          {calendarView === 'month' ? (
            <div className="overflow-x-auto">
              <div className="min-w-[820px]">
                {/* Day Headers */}
                <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50/40">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <div
                      key={d}
                      className="py-2.5 text-center text-xs font-bold uppercase tracking-wider text-gray-500 border-r border-gray-100 last:border-r-0"
                    >
                      {d}
                    </div>
                  ))}
                </div>

                {/* Month Grid */}
                <div className="grid grid-cols-7">
                  {Array.from({ length: startOffset }).map((_, idx) => (
                    <div
                      key={`empty-${idx}`}
                      className="min-h-[132px] bg-gray-50/50 border-b border-r border-gray-100"
                    />
                  ))}

                  {aprilDays.map((day) => {
                    const rawEvents = calendarEvents[day] || [];
                    const dayEvents = rawEvents.filter(
                      (ev) => cityFilter === 'ALL' || ev.city === cityFilter
                    );
                    const isBusyDay = dayEvents.length >= 4;
                    const isToday = day === 8;

                    return (
                      <div
                        key={day}
                        onClick={() => dayEvents.length > 0 && onSelectDay(day)}
                        className={`min-h-[132px] p-2 border-b border-r border-gray-100 transition-colors flex flex-col gap-1.5 ${
                          dayEvents.length > 0 ? 'cursor-pointer hover:bg-blue-50/30' : ''
                        } ${isToday ? 'bg-blue-50/40 ring-2 ring-inset ring-[#15365C]/40' : ''}`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                              isToday
                                ? 'bg-[#15365C] text-white'
                                : 'text-gray-700'
                            }`}
                          >
                            {day}
                          </span>

                          {isBusyDay && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-extrabold">
                              <Zap size={10} className="text-[#F38F27]" />
                              Busy Day ({dayEvents.length})
                            </span>
                          )}
                        </div>

                        <div className="space-y-1">
                          {dayEvents.slice(0, 3).map((ev) => (
                            <button
                              key={ev.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenResident(ev.residentId, 'context');
                              }}
                              className={`w-full text-left px-2 py-1 rounded text-[11px] font-semibold text-white flex items-center justify-between gap-1 shadow-2xs hover:brightness-110 transition-all cursor-pointer ${
                                ev.type === 'move-in' ? 'bg-[#F38F27]' : 'bg-[#15365C]'
                              }`}
                            >
                              <span className="truncate">
                                {ev.type === 'move-in' ? '↘ ' : '↖ '}
                                {ev.residentName}
                              </span>
                              <span className="text-[9px] opacity-90 shrink-0 font-mono">
                                {ev.propertyCode}
                              </span>
                            </button>
                          ))}
                          {dayEvents.length > 3 && (
                            <div className="text-[10px] font-bold text-[#15365C] pl-1">
                              + {dayEvents.length - 3} more turnovers →
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {Array.from({ length: 35 - (aprilDays.length + startOffset) }).map((_, idx) => (
                    <div
                      key={`trail-${idx}`}
                      className="min-h-[132px] bg-gray-50/50 border-b border-r border-gray-100"
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Peak Week View (Apr 12 - Apr 18) */
            <div className="grid grid-cols-1 md:grid-cols-7 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              {[12, 13, 14, 15, 16, 17, 18].map((day, idx) => {
                const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                const dayEvents = (calendarEvents[day] || []).filter(
                  (ev) => cityFilter === 'ALL' || ev.city === cityFilter
                );
                const isBusy = dayEvents.length >= 4;

                return (
                  <div key={day} className="p-3 min-h-[260px] flex flex-col gap-2">
                    <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                      <div>
                        <span className="text-[11px] font-bold uppercase text-gray-400 block">
                          {dayNames[idx]}
                        </span>
                        <span className="text-lg font-extrabold text-[#15365C]">{day} Apr</span>
                      </div>
                      {isBusy && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-bold">
                          <Zap size={10} className="text-[#F38F27]" />
                          Busy Day
                        </span>
                      )}
                    </div>

                    {dayEvents.length === 0 ? (
                      <p className="text-xs text-gray-400 italic py-6 text-center">
                        No scheduled turnovers
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {dayEvents.map((ev) => (
                          <button
                            key={ev.id}
                            onClick={() => onOpenResident(ev.residentId, 'context')}
                            className={`w-full text-left p-2.5 rounded-lg text-white shadow-xs hover:brightness-110 transition-all cursor-pointer ${
                              ev.type === 'move-in' ? 'bg-[#F38F27]' : 'bg-[#15365C]'
                            }`}
                          >
                            <div className="flex items-center justify-between text-[10px] font-bold uppercase opacity-90">
                              <span>{ev.type === 'move-in' ? 'Move-In' : 'Move-Out'}</span>
                              <span>{ev.time}</span>
                            </div>
                            <p className="text-xs font-bold mt-0.5">{ev.residentName}</p>
                            <p className="text-[10px] opacity-85 mt-0.5 font-mono">{ev.propertyCode}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Selected Day Turnover Manifest Modal */}
      {selectedDay !== null && (
        <div className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full shadow-2xl border border-gray-200 overflow-hidden">
            <div className="bg-[#15365C] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">
                  Turnover Manifest — {selectedDay} April 2026
                </h3>
                <p className="text-xs text-blue-200">
                  {(calendarEvents[selectedDay] || []).length} scheduled Move-in / Move-out operations
                </p>
              </div>
              <button
                onClick={() => onSelectDay(null)}
                className="text-white/70 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-5 space-y-2.5 max-h-[65vh] overflow-y-auto">
              {(calendarEvents[selectedDay] || []).map((ev) => (
                <div
                  key={ev.id}
                  onClick={() => {
                    onSelectDay(null);
                    onOpenResident(ev.residentId, 'context');
                  }}
                  className="p-3 rounded-lg border border-gray-200 hover:border-[#15365C] flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-1 rounded text-xs font-bold text-white ${
                        ev.type === 'move-in' ? 'bg-[#F38F27]' : 'bg-[#15365C]'
                      }`}
                    >
                      {ev.type === 'move-in' ? 'Move-In' : 'Move-Out'}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{ev.residentName}</p>
                      <p className="text-xs text-gray-500">
                        Property: {ev.propertyCode} • {ev.city}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-gray-700 block">{ev.time}</span>
                    <span className="text-[11px] text-[#1455A1] font-medium">Open Context →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

// ============================================================================
// VIEW 2: PROPERTY-CENTRIC & GLOBAL RESIDENTS DIRECTORY
// ============================================================================
function PropertyDirectoryView({
  properties,
  residents,
  onOpenResident,
  onOpenImportGate
}: {
  properties: PropertyUnit[];
  residents: ResidentRecord[];
  onOpenResident: (id: string, tab?: 'context' | 'history') => void;
  onOpenImportGate: () => void;
}) {
  const [viewMode, setViewMode] = useState<'address' | 'global'>('address');
  const [cityFilter, setCityFilter] = useState<'ALL' | 'Sydney' | 'Brisbane'>('ALL');
  const [pmFilter, setPmFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      if (cityFilter !== 'ALL' && p.city !== cityFilter) return false;
      if (pmFilter !== 'ALL' && p.propertyManager !== pmFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesProp =
          p.address.toLowerCase().includes(q) || p.suburb.toLowerCase().includes(q);
        const matchesResident = p.rooms.some((rm) =>
          rm.slots.some((s) => {
            const res = residents.find((r) => r.id === s.residentId);
            return res?.name.toLowerCase().includes(q);
          })
        );
        return matchesProp || matchesResident;
      }
      return true;
    });
  }, [properties, cityFilter, pmFilter, searchQuery, residents]);

  const filteredResidentsList = useMemo(() => {
    return residents.filter((r) => {
      if (cityFilter !== 'ALL' && r.city !== cityFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          r.name.toLowerCase().includes(q) ||
          r.propertyAddress.toLowerCase().includes(q) ||
          r.bookingId.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [residents, cityFilter, searchQuery]);

  const getStatusPillStyle = (status: ResidentRecord['status']) => {
    switch (status) {
      case 'Moving Out':
        return 'bg-[#FEE9E7] text-[#EC221F] border-[#ef4444]/30';
      case 'Arriving':
        return 'bg-[#F38F27]/15 text-[#b86209] border-[#F38F27]/40';
      case 'Offshore':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Ongoing':
        return 'bg-[#066839]/10 text-[#066839] border-[#066839]/30';
    }
  };

  return (
    <main className="p-5 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-[30px] font-bold text-[#1E2939] tracking-tight">
            Property &amp; Twin-Share Directory
          </h1>
          <p className="text-sm text-[#757575] mt-0.5">
            Drill down by street address &amp; bedroom slot to verify gender-matched twin-share occupancy.
          </p>
        </div>

        {/* Toggle Per Address vs Global List */}
        <div className="flex items-center gap-1 bg-gray-200/80 p-1 rounded-lg self-start">
          <button
            onClick={() => setViewMode('address')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'address'
                ? 'bg-white text-[#15365C] shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <LayoutGrid size={14} />
            <span>Per Address (Rooms)</span>
          </button>
          <button
            onClick={() => setViewMode('global')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'global'
                ? 'bg-white text-[#15365C] shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <ListIcon size={14} />
            <span>Global Resident Table</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative min-w-[230px] flex-1 max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search address, suburb, or resident..."
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#15365C]"
            />
          </div>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value as 'ALL' | 'Sydney' | 'Brisbane')}
            className="px-3 py-2 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#15365C]"
          >
            <option value="ALL">All Cities (Sydney &amp; Brisbane)</option>
            <option value="Sydney">Sydney Portfolio (15 Properties)</option>
            <option value="Brisbane">Brisbane Portfolio (20 Properties)</option>
          </select>

          <select
            value={pmFilter}
            onChange={(e) => setPmFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#15365C]"
          >
            <option value="ALL">All Property Managers</option>
            <option value="Everlast L.">PM: Everlast L. (Sydney)</option>
            <option value="Marcus C.">PM: Marcus C. (Brisbane)</option>
            <option value="Sarah N.">PM: Sarah N. (Brisbane)</option>
          </select>
        </div>

        <button
          onClick={onOpenImportGate}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#15365C] text-white text-xs font-semibold hover:bg-[#0f2947] transition-colors cursor-pointer"
        >
          <Plus size={14} />
          <span>Assign Approved Booking</span>
        </button>
      </div>

      {viewMode === 'address' ? (
        <div className="space-y-6">
          {filteredProperties.map((prop) => (
            <div
              key={prop.id}
              className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden"
            >
              {/* Property Header */}
              <div className="px-6 py-4 bg-gray-50/70 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 rounded bg-[#15365C] text-white text-[11px] font-bold">
                      {prop.city}
                    </span>
                    <h2 className="text-lg font-bold text-[#1E2939]">{prop.address}</h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 mt-1 text-xs text-gray-500">
                    <span>Suburb: {prop.suburb}</span>
                    <span>•</span>
                    <span>PM: {prop.propertyManager}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Phone size={12} /> {prop.phone}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-600 bg-white px-3 py-1.5 rounded-lg border border-gray-200">
                  {prop.totalRooms} Rooms • 90% Twin-Share Config
                </span>
              </div>

              {/* Rooms Grid */}
              <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
                {prop.rooms.map((room) => (
                  <div
                    key={room.roomLabel}
                    className="border border-gray-200 rounded-xl p-4 bg-[#F8F9FA]/50 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-[#1E2939]">{room.roomLabel}</h3>
                      <span className="px-2.5 py-1 rounded-md border border-gray-300 bg-white text-xs font-semibold text-gray-700">
                        {room.genderRule}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {room.slots.map((slot) => {
                        const res = residents.find((r) => r.id === slot.residentId);
                        if (!res) {
                          return (
                            <div
                              key={slot.bedSlot}
                              className="border border-dashed border-gray-300 rounded-xl p-4 bg-white flex flex-col items-center justify-center text-center min-h-[175px]"
                            >
                              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                {slot.bedSlot} • Vacant
                              </span>
                              <p className="text-xs text-gray-500 mt-1 mb-3">
                                Ready for Director-approved booking import
                              </p>
                              <button
                                onClick={onOpenImportGate}
                                className="px-3 py-1.5 rounded-lg border border-[#1455A1] text-[#1455A1] text-xs font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
                              >
                                + Import via Booking ID
                              </button>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={slot.bedSlot}
                            onClick={() => onOpenResident(res.id, 'context')}
                            className="border border-gray-200 hover:border-[#15365C] rounded-xl bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                          >
                            <div className="p-3.5 border-b border-gray-100 flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-9 h-9 rounded-lg bg-[#15365C] text-white font-bold text-xs flex items-center justify-center shrink-0">
                                  {res.name
                                    .split(' ')
                                    .map((n) => n[0])
                                    .join('')
                                    .slice(0, 2)}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-bold text-sm text-gray-900 truncate">
                                    {res.name}
                                  </p>
                                  <p className="text-[11px] text-gray-500">
                                    {slot.bedSlot} • {res.gender === 'Female' ? 'F' : 'M'} •{' '}
                                    {res.nationality}
                                  </p>
                                </div>
                              </div>
                              <span
                                className={`px-2 py-0.5 rounded text-[11px] font-bold border shrink-0 ${getStatusPillStyle(
                                  res.status
                                )}`}
                              >
                                {res.status}
                              </span>
                            </div>

                            <div className="p-3.5 space-y-1.5 text-xs text-gray-600">
                              <div className="flex items-center gap-1.5 truncate">
                                <Mail size={12} className="text-gray-400 shrink-0" />
                                <span className="truncate">{res.email}</span>
                              </div>
                              <div className="flex items-center justify-between text-[11px] pt-1 text-gray-500">
                                <span>In: {res.moveIn}</span>
                                <span>Out: {res.moveOut}</span>
                              </div>
                            </div>

                            <div className="px-3.5 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[11px]">
                              <span className="font-mono text-gray-500">{res.bookingId}</span>
                              <span className="font-semibold text-[#1455A1]">
                                Context &amp; Diff →
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Global Table View */
        <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200 text-[11px] font-bold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-3.5">Resident</th>
                <th className="px-5 py-3.5">Booking ID</th>
                <th className="px-5 py-3.5">Property &amp; Room</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Move-In / Move-Out</th>
                <th className="px-5 py-3.5">Last Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-xs">
              {filteredResidentsList.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => onOpenResident(r.id, 'context')}
                  className="hover:bg-blue-50/30 transition-colors cursor-pointer"
                >
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-gray-900">{r.name}</p>
                    <p className="text-gray-500">
                      {r.gender} • {r.nationality}
                    </p>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-gray-700">{r.bookingId}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-gray-800">{r.propertyAddress}</p>
                    <p className="text-gray-500">
                      {r.city} • {r.roomLabel} ({r.bedSlot})
                    </p>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`px-2.5 py-1 rounded text-[11px] font-bold border ${getStatusPillStyle(
                        r.status
                      )}`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-gray-600">
                    <div>In: {r.moveIn}</div>
                    <div>Out: {r.moveOut}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-gray-700 font-medium block">
                      {r.history[0]?.userId.split(' ')[0]}
                    </span>
                    <span className="text-gray-400">{r.history[0]?.timestamp}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

// ============================================================================
// VIEW 3: GLOBAL AUDIT TRAIL ("WHO EDITED THIS?" RESOLVER)
// ============================================================================
function GlobalAuditTrailView({
  residents,
  onOpenResident
}: {
  residents: ResidentRecord[];
  onOpenResident: (id: string, tab?: 'context' | 'history') => void;
}) {
  const allDiffs = useMemo(() => {
    const flattened: Array<DiffEntry & { residentId: string; residentName: string; bookingId: string }> = [];
    residents.forEach((r) => {
      r.history.forEach((h) => {
        flattened.push({
          ...h,
          residentId: r.id,
          residentName: r.name,
          bookingId: r.bookingId
        });
      });
    });
    return flattened;
  }, [residents]);

  return (
    <main className="p-5 md:p-6 lg:p-8 max-w-[1400px] mx-auto w-full space-y-6">
      <div>
        <h1 className="text-2xl md:text-[30px] font-bold text-[#1E2939] tracking-tight">
          Nexus Data Core — Audit &amp; Version History
        </h1>
        <p className="text-sm text-[#757575] mt-0.5">
          Every edit is stamped with User ID &amp; Timestamp—permanently eliminating &ldquo;Who edited this?!&rdquo; spreadsheet conflicts.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-xs divide-y divide-gray-200">
        {allDiffs.map((entry) => (
          <div
            key={entry.id}
            onClick={() => onOpenResident(entry.residentId, 'history')}
            className="p-5 hover:bg-gray-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#15365C] text-white text-[11px] font-bold">
                  {entry.userId}
                </span>
                <span className="text-xs text-gray-500">{entry.timestamp}</span>
                <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[11px] font-semibold">
                  {entry.source}
                </span>
              </div>
              <p className="text-sm font-bold text-gray-900">
                {entry.residentName}{' '}
                <span className="font-mono text-xs font-normal text-gray-500">
                  ({entry.bookingId})
                </span>{' '}
                — {entry.actionSummary}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs pt-0.5">
                <span className="font-semibold text-gray-600">{entry.field}:</span>
                <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 line-through">
                  {entry.beforeValue}
                </span>
                <ArrowRight size={12} className="text-gray-400" />
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-[#066839] font-semibold">
                  {entry.afterValue}
                </span>
              </div>
            </div>

            <span className="text-xs font-semibold text-[#1455A1] shrink-0">
              Open Diff Sidebar →
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}

// ============================================================================
// MODAL: TARGETED IMPORT & SIDE-BY-SIDE VALIDATION GATE (BRD v4.2)
// ============================================================================
function ValidationGateModal({
  step,
  setStep,
  selectedBookingId,
  setSelectedBookingId,
  candidate,
  resolvedFields,
  onToggleResolveField,
  allResolved,
  alreadyImported,
  onCommit,
  onClose
}: {
  step: 'lookup' | 'verify';
  setStep: (s: 'lookup' | 'verify') => void;
  selectedBookingId: string;
  setSelectedBookingId: (id: string) => void;
  candidate: ApprovedBookingCandidate;
  resolvedFields: Record<string, boolean>;
  onToggleResolveField: (field: string) => void;
  allResolved: boolean;
  alreadyImported: boolean;
  onCommit: () => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-[#15365C] text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#F38F27] flex items-center justify-center text-white">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">
                Targeted Import &amp; Validation Gate
              </h2>
              <p className="text-xs text-blue-200">
                BRD v4.2 Gatekeeper — Cross-check Raw Legacy Portal Data vs. Passport before committing to Nexus Core
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/75 hover:text-white cursor-pointer">
            <X size={22} />
          </button>
        </div>

        {/* Scope Guardrail Banner */}
        <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-amber-900">
            <Info size={14} className="text-[#F38F27] shrink-0" />
            <span>
              <strong>Upstream Boundary:</strong> Booking approval, room allocation &amp; contract generation are already completed by the Director.
            </span>
          </div>

          {/* Quick Booking ID Selector */}
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-amber-900">Approved ID:</span>
            {APPROVED_BOOKINGS_FOR_GATE.map((b) => (
              <button
                key={b.bookingId}
                onClick={() => {
                  setSelectedBookingId(b.bookingId);
                  setStep('verify');
                }}
                className={`px-2.5 py-1 rounded font-mono font-bold transition-colors cursor-pointer ${
                  selectedBookingId === b.bookingId
                    ? 'bg-[#15365C] text-white'
                    : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-100'
                }`}
              >
                {b.bookingId}
              </button>
            ))}
          </div>
        </div>

        {/* Body: Side-by-Side Comparison */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Director Pre-Assignment Summary Strip */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-gray-500">Director Approval:</span>{' '}
              <strong className="text-gray-900">{candidate.approvedBy}</strong> ({candidate.directorApprovedAt})
            </div>
            <div>
              <span className="text-gray-500">Pre-Assigned Bed:</span>{' '}
              <strong className="text-[#15365C]">
                {candidate.assignedProperty} • {candidate.assignedRoom} ({candidate.assignedBed})
              </strong>
            </div>
            <div>
              <span className="text-gray-500">Lease:</span>{' '}
              <strong className="text-gray-900">
                {candidate.moveInDate} → {candidate.moveOutDate}
              </strong>
            </div>
          </div>

          {/* Mismatch Alert Callout */}
          {!alreadyImported && !allResolved && (
            <div className="bg-[#fef2f2] border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <ShieldAlert size={20} className="text-[#EC221F] shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <p className="font-bold text-[#EC221F] text-sm">
                  {candidate.mismatchFields.length} Identity Mismatch
                  {candidate.mismatchFields.length > 1 ? 'es' : ''} Detected Between Legacy Portal &amp; Passport
                </p>
                <p className="text-gray-700">
                  Committing unverified portal data causes twin-share gender placement errors and contract discrepancies. Review highlighted fields below and accept the verified Passport values to unlock import.
                </p>
              </div>
            </div>
          )}

          {/* Side-by-Side Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* LEFT: Raw Legacy Portal Data */}
            <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
              <div className="px-4 py-3 bg-gray-100 border-b border-gray-200 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                  1. Raw Legacy Portal Data
                </span>
                <span className="text-[11px] font-mono text-gray-500">
                  Source: Legacy Booking API
                </span>
              </div>

              <div className="p-4 space-y-3 text-xs">
                {/* Given Name */}
                <div
                  className={`p-3 rounded-lg border ${
                    candidate.mismatchFields.includes('givenName')
                      ? resolvedFields['givenName']
                        ? 'bg-gray-50 border-gray-200 opacity-60'
                        : 'bg-red-50 border-red-300'
                      : 'bg-gray-50 border-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-medium">Given Name</span>
                    {candidate.mismatchFields.includes('givenName') && (
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-red-100 text-[#EC221F]">
                        Mismatch
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-gray-900 mt-0.5">
                    {candidate.portalRaw.givenName}
                  </p>
                </div>

                {/* Family Name */}
                <div className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <span className="text-gray-500 font-medium block">Family Name</span>
                  <p className="text-sm font-bold text-gray-900 mt-0.5">
                    {candidate.portalRaw.familyName}
                  </p>
                </div>

                {/* Gender */}
                <div
                  className={`p-3 rounded-lg border ${
                    candidate.mismatchFields.includes('gender')
                      ? resolvedFields['gender']
                        ? 'bg-gray-50 border-gray-200 opacity-60'
                        : 'bg-red-50 border-red-300'
                      : 'bg-gray-50 border-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-medium">Gender (Portal Entry)</span>
                    {candidate.mismatchFields.includes('gender') && (
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-red-100 text-[#EC221F]">
                        Critical Twin-Share Conflict
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-gray-900 mt-0.5">
                    {candidate.portalRaw.gender}
                  </p>
                </div>

                {/* Passport Number & DOB */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                    <span className="text-gray-500 font-medium block">Passport No.</span>
                    <p className="text-xs font-mono font-bold text-gray-900 mt-0.5">
                      {candidate.portalRaw.passportNumber}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                    <span className="text-gray-500 font-medium block">Date of Birth</span>
                    <p className="text-xs font-bold text-gray-900 mt-0.5">
                      {candidate.portalRaw.dob}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Uploaded Passport Document & Verified Bio Data */}
            <div className="border-2 border-[#15365C]/25 rounded-xl overflow-hidden bg-white">
              <div className="px-4 py-3 bg-[#15365C] text-white flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">
                  2. Uploaded Passport Bio-Page (Source of Truth)
                </span>
                <span className="text-[11px] text-blue-200">Verified Document</span>
              </div>

              <div className="p-4 space-y-3 text-xs">
                {/* Simulated Crisp Passport Bio Card */}
                <div className="rounded-xl bg-gradient-to-br from-[#15365C] via-[#1d487a] to-[#0f2947] text-white p-3.5 shadow-inner border border-blue-400/30">
                  <div className="flex items-center justify-between text-[9px] uppercase tracking-widest text-blue-200 border-b border-white/15 pb-1.5 mb-2.5">
                    <span>Passport • Bio Data Page</span>
                    <span>No. {candidate.passportVerified.passportNumber}</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <div className="w-14 h-16 rounded bg-white/15 border border-white/25 flex flex-col items-center justify-center shrink-0">
                      <UserCheck size={22} className="text-blue-200" />
                      <span className="text-[8px] uppercase tracking-wider text-blue-200 mt-1">
                        Photo ID
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] flex-1">
                      <div>
                        <span className="text-[9px] uppercase text-blue-200 block">Surname</span>
                        <span className="font-bold">{candidate.passportVerified.familyName}</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase text-blue-200 block">Given Names</span>
                        <span className="font-bold text-[#F38F27]">
                          {candidate.passportVerified.givenName}
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase text-blue-200 block">Sex</span>
                        <span className="font-bold text-emerald-300">
                          {candidate.passportVerified.gender === 'Female' ? 'F (Female)' : 'M (Male)'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase text-blue-200 block">DOB</span>
                        <span className="font-bold">{candidate.passportVerified.dob}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2.5 pt-1.5 border-t border-white/15 font-mono text-[9px] tracking-wider text-blue-100/80 overflow-x-auto">
                    <div>{candidate.passportVerified.mrzLine1}</div>
                    <div>{candidate.passportVerified.mrzLine2}</div>
                  </div>
                </div>

                {/* One-Click Resolution Controls for Mismatched Fields */}
                {candidate.mismatchFields.includes('givenName') && (
                  <div
                    className={`p-3 rounded-lg border flex items-center justify-between gap-2 ${
                      resolvedFields['givenName']
                        ? 'bg-emerald-50 border-[#066839]/40'
                        : 'bg-amber-50 border-amber-300'
                    }`}
                  >
                    <div>
                      <span className="text-gray-500 block">Passport Given Name</span>
                      <span className="text-sm font-bold text-gray-900">
                        {candidate.passportVerified.givenName}
                      </span>
                    </div>
                    <button
                      onClick={() => onToggleResolveField('givenName')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        resolvedFields['givenName']
                          ? 'bg-[#066839] text-white'
                          : 'bg-[#F38F27] text-white hover:bg-[#df7e18]'
                      }`}
                    >
                      {resolvedFields['givenName']
                        ? '✓ Passport Name Accepted'
                        : 'Accept Passport Name'}
                    </button>
                  </div>
                )}

                {candidate.mismatchFields.includes('gender') && (
                  <div
                    className={`p-3 rounded-lg border flex items-center justify-between gap-2 ${
                      resolvedFields['gender']
                        ? 'bg-emerald-50 border-[#066839]/40'
                        : 'bg-amber-50 border-amber-300'
                    }`}
                  >
                    <div>
                      <span className="text-gray-500 block">Passport Verified Sex</span>
                      <span className="text-sm font-bold text-gray-900">
                        {candidate.passportVerified.gender} (Matches {candidate.assignedRoom})
                      </span>
                    </div>
                    <button
                      onClick={() => onToggleResolveField('gender')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        resolvedFields['gender']
                          ? 'bg-[#066839] text-white'
                          : 'bg-[#F38F27] text-white hover:bg-[#df7e18]'
                      }`}
                    >
                      {resolvedFields['gender']
                        ? '✓ Passport Sex Accepted'
                        : 'Accept Passport Sex'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-white cursor-pointer"
          >
            Cancel
          </button>

          {alreadyImported ? (
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#066839]/10 text-[#066839] text-xs font-bold">
              <CheckCircle2 size={15} />
              Already Committed to Nexus Data Core
            </span>
          ) : (
            <button
              onClick={onCommit}
              disabled={!allResolved}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all ${
                allResolved
                  ? 'bg-[#066839] hover:bg-[#05522d] text-white shadow-md cursor-pointer'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <FileCheck2 size={15} />
              <span>
                {allResolved
                  ? `Commit Verified Record (${candidate.bookingId}) to Nexus Core`
                  : 'Resolve Highlighted Mismatches to Commit'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SLIDE-OUT DRAWER: RESIDENT CONTEXT, TARGETED SYNC & VERSION HISTORY ("DIFF")
// ============================================================================
function ResidentDrawer({
  resident,
  activeTab,
  setActiveTab,
  onClose,
  onUpdateField,
  onPushSync,
  onRevertDiff
}: {
  resident: ResidentRecord;
  activeTab: 'context' | 'history';
  setActiveTab: (t: 'context' | 'history') => void;
  onClose: () => void;
  onUpdateField: (id: string, label: string, key: keyof ResidentRecord, val: string) => void;
  onPushSync: (id: string, target: 'portal' | 'trello') => void;
  onRevertDiff: (id: string, diff: DiffEntry) => void;
}) {
  const [editingMoveOut, setEditingMoveOut] = useState(false);
  const [moveOutDraft, setMoveOutDraft] = useState(resident.moveOut);
  const [editingFlight, setEditingFlight] = useState(false);
  const [flightDraft, setFlightDraft] = useState(resident.flightInfo || '');

  React.useEffect(() => {
    setMoveOutDraft(resident.moveOut);
    setFlightDraft(resident.flightInfo || '');
    setEditingMoveOut(false);
    setEditingFlight(false);
  }, [resident]);

  return (
    <div className="fixed inset-0 bg-black/35 z-50 flex justify-end">
      <div className="w-full max-w-[440px] bg-white h-full shadow-2xl border-l border-gray-200 flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-[#15365C] text-white flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs bg-white/15 px-2 py-0.5 rounded">
                {resident.bookingId}
              </span>
              <span className="text-xs text-blue-200">{resident.city}</span>
            </div>
            <h2 className="font-bold text-lg mt-1">{resident.name}</h2>
          </div>
          <button onClick={onClose} className="text-white/75 hover:text-white cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {/* Sub-Tabs: Context & Targeted Sync vs. Version History ("Diff") */}
        <div className="grid grid-cols-2 border-b border-gray-200 bg-gray-50 shrink-0">
          <button
            onClick={() => setActiveTab('context')}
            className={`py-3 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'context'
                ? 'border-[#15365C] text-[#15365C] bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            Resident Context &amp; Sync
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 text-xs font-bold border-b-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'history'
                ? 'border-[#F38F27] text-[#15365C] bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <History size={13} />
            <span>Version History ({resident.history.length})</span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 text-xs">
          {activeTab === 'context' ? (
            <>
              {/* Verified Identity Card */}
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">
                    Passport-Verified Identity
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#066839] font-bold text-[11px]">
                    <ShieldCheck size={13} /> Gate Verified
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <span className="text-gray-400 block">Gender</span>
                    <span className="font-semibold text-gray-900">{resident.gender}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Passport No.</span>
                    <span className="font-mono font-semibold text-gray-900">
                      {resident.passportNo}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Nationality</span>
                    <span className="font-semibold text-gray-900">{resident.nationality}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">University</span>
                    <span className="font-semibold text-gray-900">{resident.university}</span>
                  </div>
                </div>
              </div>

              {/* Editable Operational Fields (Auto-stamps User ID & Timestamp) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-800 uppercase tracking-wider text-[11px]">
                    Live Operational Record (Auto-Audited)
                  </h3>
                  <span className="text-[10px] text-gray-400">Edits stamp User ID</span>
                </div>

                {/* Room Assignment */}
                <div className="p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-400 block">Assigned Apartment &amp; Twin-Share Slot</span>
                  <p className="font-bold text-gray-900 text-sm mt-0.5">{resident.propertyAddress}</p>
                  <p className="text-gray-600 mt-0.5">
                    {resident.roomLabel} • {resident.bedSlot}
                  </p>
                </div>

                {/* Move-out Date Inline Edit */}
                <div className="p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Move-out Date</span>
                    {!editingMoveOut && (
                      <button
                        onClick={() => setEditingMoveOut(true)}
                        className="inline-flex items-center gap-1 text-[#1455A1] font-semibold hover:underline cursor-pointer"
                      >
                        <Edit3 size={11} /> Edit
                      </button>
                    )}
                  </div>
                  {editingMoveOut ? (
                    <div className="flex items-center gap-2 mt-1.5">
                      <input
                        type="text"
                        value={moveOutDraft}
                        onChange={(e) => setMoveOutDraft(e.target.value)}
                        className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded text-xs font-semibold"
                      />
                      <button
                        onClick={() => {
                          onUpdateField(resident.id, 'Move-out Date', 'moveOut', moveOutDraft);
                          setEditingMoveOut(false);
                        }}
                        className="px-3 py-1.5 bg-[#066839] text-white rounded font-bold cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <p className="font-bold text-gray-900 text-sm mt-0.5">{resident.moveOut}</p>
                  )}
                </div>

                {/* Flight Arrival / Departure Inline Edit */}
                <div className="p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Flight / Arrival Manifest</span>
                    {!editingFlight && (
                      <button
                        onClick={() => setEditingFlight(true)}
                        className="inline-flex items-center gap-1 text-[#1455A1] font-semibold hover:underline cursor-pointer"
                      >
                        <Edit3 size={11} /> Edit
                      </button>
                    )}
                  </div>
                  {editingFlight ? (
                    <div className="flex items-center gap-2 mt-1.5">
                      <input
                        type="text"
                        value={flightDraft}
                        onChange={(e) => setFlightDraft(e.target.value)}
                        className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded text-xs font-semibold"
                      />
                      <button
                        onClick={() => {
                          onUpdateField(
                            resident.id,
                            'Flight Arrival ETA',
                            'flightInfo',
                            flightDraft
                          );
                          setEditingFlight(false);
                        }}
                        className="px-3 py-1.5 bg-[#066839] text-white rounded font-bold cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <p className="font-semibold text-gray-900 mt-0.5">
                      {resident.flightInfo || 'No flight details recorded'}
                    </p>
                  )}
                </div>
              </div>

              {/* One-Way Targeted Sync Hub (Replaces Manual Spreadsheet Copying) */}
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-[#15365C] text-xs uppercase tracking-wider">
                    Targeted One-Way Sync
                  </h4>
                  <span className="text-[10px] font-semibold text-[#15365C]">
                    Nexus Core → Downstream
                  </span>
                </div>

                <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-blue-100">
                  <div>
                    <p className="font-bold text-gray-900">Legacy Booking Portal</p>
                    <p className="text-[11px] text-gray-500">Status: {resident.portalSyncStatus}</p>
                  </div>
                  <button
                    onClick={() => onPushSync(resident.id, 'portal')}
                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer ${
                      resident.portalSyncStatus === 'Synced'
                        ? 'bg-[#066839]/10 text-[#066839]'
                        : 'bg-[#F38F27] text-white hover:bg-[#df7e18]'
                    }`}
                  >
                    <RefreshCw size={11} />
                    <span>{resident.portalSyncStatus === 'Synced' ? 'Synced' : 'Push Update'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-2">
                    <Trello size={16} className="text-[#0079BF]" />
                    <div>
                      <p className="font-bold text-gray-900">Trello Card ({resident.trelloCardId})</p>
                      <p className="text-[11px] text-gray-500">Ops inspection &amp; key checklist</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onPushSync(resident.id, 'trello')}
                    className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                  >
                    <span>Sync Card</span>
                    <ExternalLink size={11} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* TAB 2: GOOGLE SHEETS-STYLE VERSION HISTORY ("DIFF") SIDEBAR */
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px] leading-relaxed">
                <strong>Audit Accountability:</strong> Every field change is stamped with User ID &amp; Timestamp. Click <em>Revert</em> to roll back accidental edits.
              </div>

              <div className="space-y-3 relative before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-gray-200">
                {resident.history.map((diff) => (
                  <div key={diff.id} className="relative pl-8">
                    <div className="absolute left-1.5 top-2 w-3.5 h-3.5 rounded-full bg-[#15365C] border-2 border-white shadow-xs" />
                    <div className="p-3.5 rounded-xl border border-gray-200 bg-white shadow-2xs space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#15365C] text-[11px]">{diff.userId}</span>
                        <span className="text-[10px] text-gray-400">{diff.timestamp}</span>
                      </div>

                      <p className="font-semibold text-gray-900">{diff.actionSummary}</p>

                      <div className="p-2 rounded-lg bg-gray-50 border border-gray-100 space-y-1">
                        <span className="text-[10px] font-bold uppercase text-gray-400 block">
                          Field: {diff.field}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-red-50 text-red-700 line-through">
                            {diff.beforeValue}
                          </span>
                          <ArrowRight size={11} className="text-gray-400" />
                          <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[#066839] font-bold">
                            {diff.afterValue}
                          </span>
                        </div>
                      </div>

                      {diff.beforeValue !== '—' &&
                        !diff.beforeValue.includes('Legacy Portal Error') && (
                          <button
                            onClick={() => onRevertDiff(resident.id, diff)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1455A1] hover:underline cursor-pointer"
                          >
                            <RotateCcw size={11} />
                            <span>Revert to this version</span>
                          </button>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}