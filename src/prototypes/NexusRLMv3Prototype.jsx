import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Building2,
  Search,
  Sparkles,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  X,
  Plus,
  SlidersHorizontal,
  User,
  LogOut,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  MapPin,
  RefreshCw,
  Info,
  Lock,
  Mail,
  Trello,
  CalendarCheck2,
  KeyRound,
  FileCheck2,
  GitMerge,
  Plane
} from 'lucide-react';

// ============================================================================
// 1. CONSTANTS & PORTFOLIO DATASET SEEDING (35 PROPERTIES • 300 BEDS • EN-AU)
// ============================================================================

const SYDNEY_STREETS = [
  { address: '17 Kensington Street', suburb: 'Kensington', pm: 'Clarissa T.', phone: '+61 400 112 301' },
  { address: '486 Princes Highway', suburb: 'Mascot', pm: 'Everlast L.', phone: '+61 400 112 302' },
  { address: '44 Belmore Road', suburb: 'Randwick', pm: 'Clarissa T.', phone: '+61 400 112 303' },
  { address: '188 King Street', suburb: 'Newtown', pm: 'Everlast L.', phone: '+61 400 112 304' },
  { address: '214 Glebe Point Road', suburb: 'Glebe', pm: 'Clarissa T.', phone: '+61 400 112 305' },
  { address: '37 Regent Street', suburb: 'Redfern', pm: 'Everlast L.', phone: '+61 400 112 306' },
  { address: '92 Anzac Parade', suburb: 'Kensington', pm: 'Clarissa T.', phone: '+61 400 112 307' },
  { address: '15 Broadway', suburb: 'Ultimo', pm: 'Everlast L.', phone: '+61 400 112 308' },
  { address: '63 Parramatta Road', suburb: 'Glebe', pm: 'Clarissa T.', phone: '+61 400 112 309' },
  { address: '118 Botany Road', suburb: 'Redfern', pm: 'Everlast L.', phone: '+61 400 112 310' },
  { address: '29 Cowper Street', suburb: 'Randwick', pm: 'Clarissa T.', phone: '+61 400 112 311' },
  { address: '74 Crown Street', suburb: 'Surry Hills', pm: 'Everlast L.', phone: '+61 400 112 312' },
  { address: '51 George Street', suburb: 'Kensington', pm: 'Clarissa T.', phone: '+61 400 112 313' },
  { address: '83 Harris Street', suburb: 'Ultimo', pm: 'Everlast L.', phone: '+61 400 112 314' },
  { address: '109 Bourke Street', suburb: 'Surry Hills', pm: 'Clarissa T.', phone: '+61 400 112 315' }
];

const BRISBANE_STREETS = [
  { address: '42 Gladstone Road', suburb: 'St Lucia', pm: 'Marcus V.', phone: '+61 411 204 401' },
  { address: '88 Tribune Street', suburb: 'South Brisbane', pm: 'Sarah N.', phone: '+61 411 204 402' },
  { address: '14 Merivale Street', suburb: 'South Brisbane', pm: 'Marcus V.', phone: '+61 411 204 403' },
  { address: '65 Hawken Drive', suburb: 'St Lucia', pm: 'Sarah N.', phone: '+61 411 204 404' },
  { address: '120 Boundary Street', suburb: 'West End', pm: 'Marcus V.', phone: '+61 411 204 405' },
  { address: '31 Cordelia Street', suburb: 'South Brisbane', pm: 'Sarah N.', phone: '+61 411 204 406' },
  { address: '77 Swann Road', suburb: 'Toowong', pm: 'Marcus V.', phone: '+61 411 204 407' },
  { address: '204 Benson Street', suburb: 'Toowong', pm: 'Sarah N.', phone: '+61 411 204 408' },
  { address: '56 Vulture Street', suburb: 'West End', pm: 'Marcus V.', phone: '+61 411 204 409' },
  { address: '19 Gailey Road', suburb: 'St Lucia', pm: 'Sarah N.', phone: '+61 411 204 410' },
  { address: '91 Montague Road', suburb: 'West End', pm: 'Marcus V.', phone: '+61 411 204 411' },
  { address: '48 Carmody Road', suburb: 'St Lucia', pm: 'Sarah N.', phone: '+61 411 204 412' },
  { address: '132 Logan Road', suburb: 'Woolloongabba', pm: 'Marcus V.', phone: '+61 411 204 413' },
  { address: '27 Jephson Street', suburb: 'Toowong', pm: 'Sarah N.', phone: '+61 411 204 414' },
  { address: '84 Wickham Street', suburb: 'Fortitude Valley', pm: 'Marcus V.', phone: '+61 411 204 415' },
  { address: '61 Wyandra Street', suburb: 'Newstead', pm: 'Sarah N.', phone: '+61 411 204 416' },
  { address: '105 Kelvin Grove Road', suburb: 'Kelvin Grove', pm: 'Marcus V.', phone: '+61 411 204 417' },
  { address: '38 Musk Avenue', suburb: 'Kelvin Grove', pm: 'Sarah N.', phone: '+61 411 204 418' },
  { address: '72 Ipswich Road', suburb: 'Woolloongabba', pm: 'Marcus V.', phone: '+61 411 204 419' },
  { address: '160 Commercial Road', suburb: 'Newstead', pm: 'Sarah N.', phone: '+61 411 204 420' }
];

const FIRST_NAMES_F = [
  'Poppin', 'Eden', 'Rina', 'Freya', 'Grace', 'Elena', 'Ananya', 'Fatima', 'Chloe', 'Mei',
  'Sora', 'Amina', 'Zoe', 'Hannah', 'Priya', 'Yuki', 'Sofia', 'Nadia', 'Claire', 'Lin',
  'Maya', 'Isabella', 'Tessa', 'Klara', 'Nora'
];

const FIRST_NAMES_M = [
  'Rakhal', 'Mark', 'Mike', 'Kenji', 'Arjun', 'Leo', 'Daniel', 'Zhen', 'Ravi', 'Tariq',
  'Joon', 'Liam', 'Noah', 'Samir', 'Lucas', 'Mateo', 'Omar', 'Ethan', 'Haruto', 'Dev',
  'Soren', 'Kaito', 'Caleb', 'Hugo', 'Felix'
];

const LAST_NAMES = [
  'Joshi', 'Moe', 'Henderson', "O'Connor", 'Lindqvist', 'Kim', 'Ross', 'Schmidt', 'Nguyen', 'Bautista',
  'Scott', 'Singh', 'Tran', 'Chandra', 'Patel', 'Tanaka', 'Huygens', 'Park', 'Alvarez', 'Wijaya',
  'Kowalski', 'Silva', 'Chen', 'Nair', 'Mensah'
];

const NATIONALITIES = [
  'India', 'Myanmar', 'United Kingdom', 'Ireland', 'Sweden', 'South Korea', 'Canada', 'Germany',
  'Vietnam', 'Philippines', 'Singapore', 'Malaysia', 'Japan', 'Netherlands', 'Indonesia', 'China'
];

const UNIVERSITIES_SYD = [
  'UNSW Sydney • Commerce',
  'University of Sydney • IT',
  'UTS Sydney • Engineering',
  'UNSW Sydney • Media',
  'Macquarie University • Finance'
];

const UNIVERSITIES_BNE = [
  'UQ Brisbane • Science',
  'QUT Brisbane • Architecture',
  'Griffith University • Design',
  'UQ Brisbane • Pharmacy',
  'QUT Brisbane • Business'
];

const MONTH_META = [
  { key: '2026-03', label: 'March 2026', short: 'Mar', days: 31, startOffset: 0 },
  { key: '2026-04', label: 'April 2026', short: 'Apr', days: 30, startOffset: 3 },
  { key: '2026-05', label: 'May 2026', short: 'May', days: 31, startOffset: 5 }
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const ROLE_STARTER_CHIPS = {
  ops: [
    'Show urgent flight delays & passport alerts',
    'Sat 11 Apr peak turnover manifest',
    'Vacant single rooms in Sydney',
    'Move-outs in the next 5 days'
  ],
  relations: [
    'Pending lease extensions & room swaps',
    'Students moving out this fortnight',
    'Search resident BK-85010',
    'Vacant single rooms'
  ],
  gm: [
    'Vacant single rooms across Sydney & Brisbane',
    'Portfolio occupancy & vacancy summary',
    'Properties with 2+ vacant beds',
    'Sat 11 Apr peak turnover manifest'
  ]
};

const APPROVED_BOOKINGS_FOR_GATE = [
  {
    bookingId: 'BK-90412',
    agentEmail: 'admissions@eduglobal.com.au',
    directorApprovedAt: '08 Apr 2026, 9:15 am',
    approvedBy: 'Director (A. Sterling)',
    assignedCity: 'Sydney',
    assignedSuburb: 'Kensington',
    assignedProperty: '17 Kensington Street',
    assignedRoom: 'Room 4 (Twin Share)',
    assignedBed: 'Bed B',
    moveInDate: '11 Apr 2026',
    moveInMonthKey: '2026-04',
    moveInDay: 11,
    moveOutDate: '11 Oct 2026',
    portalRaw: {
      fullName: 'Vivian Chenn',
      givenName: 'Vivian',
      familyName: 'Chen',
      gender: 'Male',
      dob: '14 Aug 2003',
      nationality: 'China',
      passportNumber: 'U7492018',
      email: 'vivian.chen@student.unsw.edu.au',
      phone: '+61 481 204 991',
      university: 'UNSW Sydney • Data Science'
    },
    passportVerified: {
      fullName: 'Vivian Chen',
      givenName: 'Vivian',
      familyName: 'Chen',
      gender: 'Female',
      dob: '14 Aug 2003',
      nationality: 'China',
      passportNumber: 'U7492018',
      mrzLine1: 'P<CHNCHEN<<VIVIAN<<<<<<<<<<<<<<<<<<<<<<<<<<<<',
      mrzLine2: 'U74920184CHN0308149F2908142<<<<<<<<<<<<<<04'
    },
    mismatchFields: ['gender', 'familyName']
  },
  {
    bookingId: 'BK-90488',
    agentEmail: 'placements@studylink.edu.au',
    directorApprovedAt: '08 Apr 2026, 10:02 am',
    approvedBy: 'Director (A. Sterling)',
    assignedCity: 'Brisbane',
    assignedSuburb: 'South Brisbane',
    assignedProperty: '88 Tribune Street',
    assignedRoom: 'Room 2 (Twin Share)',
    assignedBed: 'Bed A',
    moveInDate: '14 Apr 2026',
    moveInMonthKey: '2026-04',
    moveInDay: 14,
    moveOutDate: '14 Nov 2026',
    portalRaw: {
      fullName: 'Aarav Patel',
      givenName: 'Aarav',
      familyName: 'Patel',
      gender: 'Male',
      dob: '03 Mar 2004',
      nationality: 'India',
      passportNumber: 'K9281740',
      email: 'aarav.patel@qut.edu.au',
      phone: '+61 422 910 448',
      university: 'QUT Brisbane • Architecture'
    },
    passportVerified: {
      fullName: 'Aarav Patel',
      givenName: 'Aarav',
      familyName: 'Patel',
      gender: 'Male',
      dob: '03 Mar 2004',
      nationality: 'India',
      passportNumber: 'K9281740',
      mrzLine1: 'P<INDPATEL<<AARAV<<<<<<<<<<<<<<<<<<<<<<<<<<<',
      mrzLine2: 'K92817402IND0403031M3003038<<<<<<<<<<<<<<08'
    },
    mismatchFields: []
  },
  {
    bookingId: 'BK-90519',
    agentEmail: 'placements@globalcampus.com.au',
    directorApprovedAt: '08 Apr 2026, 10:45 am',
    approvedBy: 'Director (A. Sterling)',
    assignedCity: 'Sydney',
    assignedSuburb: 'Randwick',
    assignedProperty: '44 Belmore Road',
    assignedRoom: 'Room 5 (Single)',
    assignedBed: 'Bed A',
    moveInDate: '12 Apr 2026',
    moveInMonthKey: '2026-04',
    moveInDay: 12,
    moveOutDate: '12 Oct 2026',
    portalRaw: {
      fullName: 'Zayd Al-Mansoor',
      givenName: 'Zayd',
      familyName: 'Al-Mansoor',
      gender: 'Male',
      dob: '21 Jan 2003',
      nationality: 'United Kingdom',
      passportNumber: 'G5509182',
      email: 'zayd.almansoor@student.unsw.edu.au',
      phone: '+61 433 880 119',
      university: 'UNSW Sydney • Commerce'
    },
    passportVerified: {
      fullName: 'Zayd Al-Mansoor',
      givenName: 'Zayd',
      familyName: 'Al-Mansoor',
      gender: 'Male',
      dob: '21 Jan 2003',
      nationality: 'United Kingdom',
      passportNumber: 'G5509182',
      mrzLine1: 'P<GBRAL<MANSOOR<<ZAYD<<<<<<<<<<<<<<<<<<<<<<<',
      mrzLine2: 'G55091821GBR0301214M3101219<<<<<<<<<<<<<<02'
    },
    mismatchFields: []
  }
];

const ACCOUNT_PRESETS = [
  {
    id: 'ops',
    username: 'ops.lead',
    passwordSample: '••••••••••••',
    displayName: 'Clarissa T.',
    email: 'clarissa.t@nexusrlm.com.au',
    defaultLocation: 'ALL',
    roleTitle: 'Operations Manager'
  },
  {
    id: 'relations',
    username: 'rr.coord',
    passwordSample: '••••••••••••',
    displayName: 'Marcus V.',
    email: 'marcus.v@nexusrlm.com.au',
    defaultLocation: 'ALL',
    roleTitle: 'Resident Relations Manager'
  },
  {
    id: 'gm',
    username: 'gm.exec',
    passwordSample: '••••••••••••',
    displayName: 'A. Sterling',
    email: 'a.sterling@nexusrlm.com.au',
    defaultLocation: 'ALL',
    roleTitle: 'General Manager'
  }
];

const DAY1_SPOTLIGHTS = [
  {
    step: 1,
    target: 'ai',
    view: 'command',
    title: 'Hero AI Command Bar',
    body: 'Query any of the 300 residents, Booking IDs, suburbs, or vacant single rooms in plain English.'
  },
  {
    step: 2,
    target: 'triage',
    view: 'command',
    title: 'Triage Queue & Workload Planner',
    body: 'Action urgent alerts, send student emails, push cards to Trello, and check peak turnover weekends.'
  },
  {
    step: 3,
    target: 'properties-list',
    view: 'properties',
    title: 'Portfolio Properties & Bed Matrix',
    body: 'Expand any of the 35 buildings to inspect room gender locks, roommates, and vacant beds.'
  },
  {
    step: 4,
    target: 'properties-filters',
    view: 'properties',
    title: 'Vacancy & Single Room Filters',
    body: 'Filter by With Vacancies, Suburbs, or scarce Single Rooms (<10% of stock) in two clicks.'
  }
];

// ============================================================================
// 2. ADDITIVE MULTI-TAG RULES & URGENT RESOLUTION RESOLVER
// ============================================================================

const REQUIRED_TAGS_BY_STATUS = {
  'Urgent Exception': ['Done'],
  'Moving Out': ['Email Sent', 'In Trello'],
  'Pending Extension': ['Email Sent', 'Date Updated', 'In Trello'],
  'Moving In': ['Email Sent', 'In Trello']
};

function isTaskFullyCompleted(status, completedTags = []) {
  const required = REQUIRED_TAGS_BY_STATUS[status];
  if (!required || required.length === 0) return false;
  return required.every((tag) => completedTags.includes(tag));
}

function getUrgentResolutionContext(resident) {
  const note = resident.urgentReason || 'Immediate operational review required before check-in.';
  const lower = note.toLowerCase();

  if (lower.includes('flight') || lower.includes('lockbox') || lower.includes('qf128')) {
    return {
      issueSummary: note,
      detailHint: 'Late-night arrival window falls outside reception hours (22:45 AEST).',
      actionLabel: 'Assign Late-Night Lockbox',
      actionType: 'lockbox',
      toastTitle: 'Late-Night Lockbox Assigned',
      toastSubtitle: `Lockbox PIN #4819 issued to ${resident.name} & stamped in Audit Log`
    };
  }
  if (lower.includes('passport') || lower.includes('visa')) {
    return {
      issueSummary: note,
      detailHint: 'Student visa subclass 500 verified valid; bio-page renewal receipt uploaded.',
      actionLabel: 'Verify Passport Bio-Page',
      actionType: 'passport',
      toastTitle: 'Passport & Visa Verified',
      toastSubtitle: `Compliance cleared for ${resident.name} (${resident.passportNo})`
    };
  }
  if (lower.includes('duplicate')) {
    return {
      issueSummary: note,
      detailHint: `Retain primary booking ${resident.bookingId} (${resident.bedSlot}) and archive duplicate portal ID.`,
      actionLabel: 'Merge Duplicate Booking',
      actionType: 'duplicate',
      toastTitle: 'Duplicate Booking Merged',
      toastSubtitle: `Single bed lock confirmed on ${resident.propertyAddress} • ${resident.bedSlot}`
    };
  }
  if (lower.includes('twin-share') || lower.includes('gender')) {
    return {
      issueSummary: note,
      detailHint: 'Roommate sex matches room gender lock; placement compliant for Saturday check-in.',
      actionLabel: 'Confirm Twin-Share Match',
      actionType: 'gender',
      toastTitle: 'Twin-Share Gender Lock Confirmed',
      toastSubtitle: `${resident.roomLabel} verified compliant for ${resident.name}`
    };
  }
  if (lower.includes('transfer') || lower.includes('driver') || lower.includes('sq231')) {
    return {
      issueSummary: note,
      detailHint: 'Dispatch updated pickup time (+3h) to airport transfer partner.',
      actionLabel: 'Update Airport Transfer +3h',
      actionType: 'transfer',
      toastTitle: 'Airport Transfer Rescheduled',
      toastSubtitle: `Driver ETA updated (+3h) for ${resident.name}`
    };
  }
  return {
    issueSummary: note,
    detailHint: 'Review student record and mark resolved once actioned.',
    actionLabel: 'Resolve & Mark Done',
    actionType: 'generic',
    toastTitle: 'Urgent Exception Resolved',
    toastSubtitle: `${resident.name} moved to Completed`
  };
}

// ============================================================================
// 3. BUILD REALISTIC 35-PROPERTY / 300-BED PORTFOLIO DATASET
// ============================================================================
function buildInitialData() {
  const properties = [];
  const residents = [];

  const urgentNotes = [
    'QF128 flight delayed +4h (New ETA 22:45) — late-night key lockbox needed',
    'Passport bio-page expiry within 6 months — visa check required before arrival',
    'Duplicate Agent Portal booking ID flagged — confirm single bed assignment',
    'Twin-share gender lock verification required prior to Saturday check-in',
    'Airport transfer driver update needed — SQ231 rescheduled +3h'
  ];

  const allConfigs = [
    ...SYDNEY_STREETS.map((s, idx) => ({ ...s, city: 'Sydney', index: idx })),
    ...BRISBANE_STREETS.map((s, idx) => ({ ...s, city: 'Brisbane', index: idx }))
  ];

  let globalSlotIndex = 0;

  allConfigs.forEach((cfg, pIdx) => {
    const isSydney = cfg.city === 'Sydney';
    const propId = isSydney
      ? `PROP-SYD-${String(cfg.index + 1).padStart(2, '0')}`
      : `PROP-BNE-${String(cfg.index + 1).padStart(2, '0')}`;

    const hasSingleRoom = cfg.index < 10;
    const rooms = [];

    for (let r = 1; r <= 4; r++) {
      const genderRule = (pIdx + r) % 2 === 0 ? 'Female Only' : 'Male Only';
      rooms.push({
        roomLabel: `Room ${r} (Twin Share)`,
        isSingle: false,
        genderRule,
        slots: [
          { bedSlot: 'Bed A', residentId: null },
          { bedSlot: 'Bed B', residentId: null }
        ]
      });
    }

    if (hasSingleRoom) {
      const genderRule = pIdx % 2 === 0 ? 'Male Only' : 'Female Only';
      rooms.push({
        roomLabel: 'Room 5 (Single)',
        isSingle: true,
        genderRule,
        slots: [{ bedSlot: 'Bed A', residentId: null }]
      });
    }

    rooms.forEach((rm, rmIdx) => {
      rm.slots.forEach((slot, sIdx) => {
        const idx = globalSlotIndex++;

        const isReservedGateSlot =
          (cfg.address === '17 Kensington Street' &&
            rm.roomLabel === 'Room 4 (Twin Share)' &&
            slot.bedSlot === 'Bed B') ||
          (cfg.address === '88 Tribune Street' &&
            rm.roomLabel === 'Room 2 (Twin Share)' &&
            slot.bedSlot === 'Bed A') ||
          (cfg.address === '44 Belmore Road' &&
            rm.roomLabel === 'Room 5 (Single)' &&
            slot.bedSlot === 'Bed A');

        const isNaturalVacancy =
          !isReservedGateSlot &&
          !rm.isSingle &&
          ((idx % 6 === 5 && sIdx === 1) || (idx % 13 === 4 && sIdx === 1));

        const isSingleVacancy =
          rm.isSingle &&
          !isReservedGateSlot &&
          (cfg.address === '486 Princes Highway' || cfg.address === '14 Merivale Street');

        if (isReservedGateSlot || isNaturalVacancy || isSingleVacancy) {
          slot.residentId = null;
          return;
        }

        const resIndex = residents.length;
        const isFemale = rm.genderRule === 'Female Only';
        const firstName = isFemale
          ? FIRST_NAMES_F[(resIndex + rmIdx) % FIRST_NAMES_F.length]
          : FIRST_NAMES_M[(resIndex + rmIdx) % FIRST_NAMES_M.length];
        const lastName = LAST_NAMES[(resIndex * 3 + pIdx) % LAST_NAMES.length];
        const fullName = `${firstName} ${lastName}`;
        const resId = `RES-${String(resIndex + 1).padStart(3, '0')}`;
        const bookingId = `BK-${85000 + resIndex * 10}`;
        const nationality = NATIONALITIES[resIndex % NATIONALITIES.length];
        const university = isSydney
          ? UNIVERSITIES_SYD[resIndex % UNIVERSITIES_SYD.length]
          : UNIVERSITIES_BNE[resIndex % UNIVERSITIES_BNE.length];

        let status = 'Ongoing';
        let completedTags = [];
        let urgentReason = '';
        let moveInMonthKey = '2026-03';
        let moveInDay = 4 + (resIndex % 20);
        let moveOutMonthKey = '2026-05';
        let moveOutDay = 15 + (resIndex % 14);

        if (resIndex < 5) {
          status = 'Urgent Exception';
          completedTags = [];
          urgentReason = urgentNotes[resIndex];
          moveInMonthKey = '2026-04';
          moveInDay = 11;
        } else {
          // Evenly interleaved lifecycle cycle so Sydney & Brisbane BOTH show ~63% In Residence
          const cycle = resIndex % 16;
          if (cycle === 0) {
            status = 'Moving Out';
            completedTags = resIndex === 16 || resIndex === 32 ? ['Email Sent'] : [];
            moveOutMonthKey = '2026-04';
            moveOutDay = 10 + (resIndex % 9);
          } else if (cycle === 1 || cycle === 2) {
            status = 'Pending Extension';
            completedTags =
              resIndex === 17 || resIndex === 33 ? ['Email Sent', 'Date Updated'] : [];
            moveOutMonthKey = '2026-04';
            moveOutDay = 18 + (resIndex % 10);
          } else if (cycle === 3) {
            status = 'Moving In';
            completedTags = resIndex === 19 ? ['In Trello'] : [];
            moveInMonthKey = '2026-04';
            moveInDay = resIndex % 2 === 0 ? 11 : 12 + (resIndex % 8);
          } else if (cycle === 4 || cycle === 5) {
            const handoffCycle = resIndex % 3;
            status =
              handoffCycle === 0
                ? 'Moving In'
                : handoffCycle === 1
                ? 'Moving Out'
                : 'Pending Extension';
            completedTags =
              handoffCycle === 0
                ? ['Email Sent', 'In Trello']
                : handoffCycle === 1
                ? ['Email Sent', 'In Trello']
                : ['Email Sent', 'Date Updated', 'In Trello'];
            if (status === 'Moving In') {
              moveInMonthKey = '2026-04';
              moveInDay = 11;
            } else if (status === 'Moving Out') {
              moveOutMonthKey = '2026-04';
              moveOutDay = 9 + (resIndex % 10);
            } else {
              moveOutMonthKey = '2026-10';
              moveOutDay = 18;
            }
          } else {
            status = 'Ongoing';
            completedTags = [];
            if (rm.isSingle && cfg.address === '17 Kensington Street') {
              moveOutMonthKey = '2026-04';
              moveOutDay = 17;
            }
          }
        }

        const isFullyDone = isTaskFullyCompleted(status, completedTags);
        const inMonthShort = MONTH_META.find((m) => m.key === moveInMonthKey)?.short || 'Mar';
        const outMonthShort =
          moveOutMonthKey === '2026-10'
            ? 'Oct'
            : MONTH_META.find((m) => m.key === moveOutMonthKey)?.short || 'May';
        const moveIn = `${String(moveInDay).padStart(2, '0')} ${inMonthShort} 2026`;
        const moveOut = `${String(moveOutDay).padStart(2, '0')} ${outMonthShort} 2026`;

        slot.residentId = resId;

        residents.push({
          id: resId,
          bookingId,
          name: fullName,
          gender: isFemale ? 'Female' : 'Male',
          dob: `${String((resIndex % 27) + 1).padStart(2, '0')} Jun 2003`,
          nationality,
          passportNo: `${isSydney ? 'P' : 'E'}${410290 + resIndex}`,
          university,
          status,
          urgentReason,
          city: cfg.city,
          suburb: cfg.suburb,
          propertyId: propId,
          propertyAddress: cfg.address,
          roomLabel: rm.roomLabel,
          bedSlot: slot.bedSlot,
          phone: `+61 4${String(10 + (resIndex % 89))} ${String(200 + (resIndex % 700))} ${String(
            100 + (resIndex % 899)
          )}`,
          email: `${firstName.toLowerCase()}.${lastName
            .toLowerCase()
            .replace(/[^a-z]/g, '')}@student.edu.au`,
          moveIn,
          moveInMonthKey,
          moveInDay,
          moveOut,
          moveOutMonthKey,
          moveOutDay,
          flightInfo: isSydney
            ? `QF${104 + (resIndex % 40)} • Arriving SYD 14:20`
            : `VA${310 + (resIndex % 40)} • Arriving BNE 16:05`,
          trelloCardId: `TRL-${8100 + resIndex}`,
          portalSyncStatus: isFullyDone || status === 'Ongoing' ? 'Synced' : 'Pending Push',
          completedTags,
          lastEditedBy: cfg.pm,
          lastEditedAt: isFullyDone ? 'Yesterday, 4:15 pm' : '08 Apr 2026, 8:40 am',
          history: [
            {
              id: `DIFF-INIT-${resId}`,
              timestamp: '08 Apr 2026, 8:40 am',
              userName: cfg.pm,
              actionSummary:
                status === 'Ongoing'
                  ? 'Verified In-Residence tenancy record'
                  : completedTags.length > 0
                  ? `Handoff steps recorded: ${completedTags.join(' + ')}`
                  : `Synced ${status} lifecycle milestone`,
              field: 'Lifecycle Status',
              beforeValue: 'Agent Portal Import',
              afterValue:
                status === 'Ongoing'
                  ? 'In Residence'
                  : completedTags.length > 0
                  ? completedTags.join(' + ')
                  : status
            }
          ]
        });
      });
    });

    properties.push({
      id: propId,
      city: cfg.city,
      address: cfg.address,
      suburb: cfg.suburb,
      propertyManager: cfg.pm,
      pmPhone: cfg.phone,
      rooms
    });
  });

  return { properties, residents };
}

// ============================================================================
// 4. ACCESSIBLE DIALOG HOOK & CLEAN HANDOFF PILLS (WCAG 2.2 AA)
// ============================================================================
function useAccessibleDialog(isOpen, dialogRef) {
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const container = dialogRef.current;

    const focusTimer = window.requestAnimationFrame(() => {
      if (!container) return;
      const focusables = container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        container.focus();
      }
    });

    const handleTabTrap = (e) => {
      if (e.key !== 'Tab' || !container) return;
      const focusables = Array.from(
        container.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleTabTrap);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleTabTrap);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [isOpen, dialogRef]);
}

function SingleHandoffPill({ label }) {
  if (label === 'Email Sent') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold tracking-tight whitespace-nowrap bg-sky-50 text-sky-800 border-sky-200">
        <Mail size={10} className="shrink-0" />
        <span>Email Sent</span>
      </span>
    );
  }
  if (label === 'Date Updated') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold tracking-tight whitespace-nowrap bg-teal-50 text-teal-800 border-teal-200">
        <CalendarCheck2 size={10} className="shrink-0" />
        <span>Date Updated</span>
      </span>
    );
  }
  if (label === 'In Trello') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold tracking-tight whitespace-nowrap bg-indigo-50 text-indigo-800 border-indigo-200">
        <Trello size={10} className="shrink-0" />
        <span>In Trello</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold tracking-tight whitespace-nowrap bg-emerald-50 text-emerald-800 border-emerald-200">
      <Check size={10} className="shrink-0 stroke-[3]" />
      <span>{label}</span>
    </span>
  );
}

function StatusBadge({ status, completedTags = [], context = 'queue' }) {
  const isComplete = isTaskFullyCompleted(status, completedTags);

  // Properties bed cards display clean "In Residence" once settled or all open actions are done
  if (context === 'property') {
    if (status === 'Ongoing' || (isComplete && status !== 'Moving Out')) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-tight whitespace-nowrap bg-emerald-50 text-emerald-800 border-emerald-200">
          In Residence
        </span>
      );
    }
    if (isComplete && status === 'Moving Out') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-semibold tracking-tight whitespace-nowrap bg-slate-100 text-slate-600 border-slate-200">
          Vacating
        </span>
      );
    }
    if (completedTags.length > 0) {
      return (
        <div className="inline-flex flex-wrap items-center justify-end gap-1">
          {completedTags.map((tag) => (
            <SingleHandoffPill key={tag} label={tag} />
          ))}
        </div>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-tight whitespace-nowrap bg-amber-50 text-amber-800 border-amber-200">
        To Do
      </span>
    );
  }

  // Command Centre Queue, Manifest & Inspector Drawer
  if (status === 'Ongoing' && completedTags.length === 0) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-tight whitespace-nowrap bg-emerald-50 text-emerald-800 border-emerald-200">
        In Residence
      </span>
    );
  }

  // Show earned handoff pill(s) cleanly without pairing "To Do" alongside an already started action
  if (completedTags.length > 0) {
    return (
      <div className="inline-flex flex-wrap items-center justify-end gap-1">
        {completedTags.map((tag) => (
          <SingleHandoffPill key={tag} label={tag} />
        ))}
      </div>
    );
  }

  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-tight whitespace-nowrap bg-amber-50 text-amber-800 border-amber-200">
      To Do
    </span>
  );
}

function FilterCheckPill({ label, selected, onClick }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onClick}
      className={`rounded-full px-3.5 py-2 text-sm flex items-center gap-2.5 transition-all cursor-pointer tabular-nums ${
        selected
          ? 'bg-[#0B2545]/[0.05] border border-[#0B2545] text-[#0B2545] font-medium'
          : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
      }`}
    >
      <span
        className={`w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 transition-colors ${
          selected ? 'bg-[#0B2545] text-white' : 'border border-slate-300 bg-white'
        }`}
      >
        {selected && <Check className="w-3 h-3 stroke-[3]" />}
      </span>
      <span>{label}</span>
    </button>
  );
}

// ============================================================================
// 5. MAIN APPLICATION: NEXUS RLM v3.15
// ============================================================================
export default function NexusRLMv3Prototype() {
  const initialData = useMemo(() => buildInitialData(), []);
  const [properties, setProperties] = useState(initialData.properties);
  const [residents, setResidents] = useState(initialData.residents);

  // Navigation & Scope
  const [activeView, setActiveView] = useState('command'); // 'command' | 'properties'
  const [cityScope, setCityScope] = useState('ALL'); // 'ALL' | 'Sydney' | 'Brisbane'

  // Hero AI Command Bar
  const [aiInput, setAiInput] = useState('');
  const [activeAiQuery, setActiveAiQuery] = useState(null);
  const [isAiResultsCollapsed, setIsAiResultsCollapsed] = useState(false);

  // Triage Queue
  const [activeTab, setActiveTab] = useState('urgent'); // 'urgent' | 'moveouts' | 'extensions' | 'arrivals' | 'completed'
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isActionsMenuOpen, setIsActionsMenuOpen] = useState(false);
  const actionsMenuRef = useRef(null);

  // Workload Planner Calendar
  const [calendarMode, setCalendarMode] = useState('2week'); // '2week' | 'month'
  const [activeMonthIndex, setActiveMonthIndex] = useState(1); // April 2026
  const [twoWeekStartDay, setTwoWeekStartDay] = useState(8);
  const [selectedDate, setSelectedDate] = useState({ monthKey: '2026-04', day: 11 });
  const [manifestFilter, setManifestFilter] = useState('ALL'); // 'ALL' | 'IN' | 'OUT'
  const [manifestPage, setManifestPage] = useState(1);

  // Properties View & Retail-Style Filter Modal
  const [expandedPropIds, setExpandedPropIds] = useState(['PROP-SYD-01', 'PROP-BNE-02']);
  const [highlightedPropertyId, setHighlightedPropertyId] = useState(null);
  const [occupancyFilter, setOccupancyFilter] = useState('ALL'); // 'ALL' | 'VACANT' | 'OCCUPIED'
  const [roomTypeFilter, setRoomTypeFilter] = useState(null); // null | 'ANY_SINGLE' | 'VACANT_SINGLE' | 'FREEING_SINGLE'
  const [selectedSuburbs, setSelectedSuburbs] = useState([]);
  const [isPropFiltersOpen, setIsPropFiltersOpen] = useState(false);
  const propFilterDialogRef = useRef(null);
  useAccessibleDialog(isPropFiltersOpen, propFilterDialogRef);

  // Modals, Drawers & Notifications
  const [selectedResidentId, setSelectedResidentId] = useState(null);
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [gatePreset, setGatePreset] = useState(null);
  const [importedBookingIds, setImportedBookingIds] = useState([]);
  const [toast, setToast] = useState(null);

  // Multi-Role Account System & Direct 4-Stop Guided Tour
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeAccountId, setActiveAccountId] = useState('ops');
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [day1SpotlightStep, setDay1SpotlightStep] = useState(null);
  const [loginPrefill, setLoginPrefill] = useState({
    key: 0,
    username: '',
    password: ''
  });
  const accountMenuRef = useRef(null);

  const [accountProfiles, setAccountProfiles] = useState(() =>
    ACCOUNT_PRESETS.reduce((acc, acct) => {
      acc[acct.id] = {
        displayName: acct.displayName,
        email: acct.email,
        defaultLocation: acct.defaultLocation
      };
      return acc;
    }, {})
  );

  // Dark Floating Prototype Controls (v3.15)
  const [isControlsOpen, setIsControlsOpen] = useState(false);
  const [activePreset, setActivePreset] = useState('default');
  const [simCounter, setSimCounter] = useState(0);

  const activeUser = useMemo(() => {
    const base = ACCOUNT_PRESETS.find((a) => a.id === activeAccountId) || ACCOUNT_PRESETS[0];
    const custom = accountProfiles[base.id] || {};
    return {
      ...base,
      displayName: custom.displayName || base.displayName,
      email: custom.email || base.email,
      defaultLocation: custom.defaultLocation || base.defaultLocation
    };
  }, [activeAccountId, accountProfiles]);

  const starterChipsForRole = useMemo(
    () => ROLE_STARTER_CHIPS[activeUser.id] || ROLE_STARTER_CHIPS.ops,
    [activeUser.id]
  );

  const triggerToast = (title, subtitle, undoFn = null) => {
    setToast({ title, subtitle, undoFn });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Global Escape & Outside Click Handlers
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isProfileModalOpen) setIsProfileModalOpen(false);
        else if (isAccountMenuOpen) setIsAccountMenuOpen(false);
        else if (isPropFiltersOpen) setIsPropFiltersOpen(false);
        else if (isActionsMenuOpen) setIsActionsMenuOpen(false);
        else if (isGateOpen) setIsGateOpen(false);
        else if (selectedResidentId) setSelectedResidentId(null);
        else if (day1SpotlightStep !== null) setDay1SpotlightStep(null);
        else if (isControlsOpen) setIsControlsOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (actionsMenuRef.current && !actionsMenuRef.current.contains(e.target)) {
        setIsActionsMenuOpen(false);
      }
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setIsAccountMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [
    isProfileModalOpen,
    isAccountMenuOpen,
    isPropFiltersOpen,
    isActionsMenuOpen,
    isGateOpen,
    selectedResidentId,
    day1SpotlightStep,
    isControlsOpen
  ]);

  useEffect(() => {
    if (cityScope === 'ALL' || selectedSuburbs.length === 0) return;
    const valid = new Set(
      properties.filter((p) => p.city === cityScope).map((p) => p.suburb)
    );
    setSelectedSuburbs((prev) => prev.filter((s) => valid.has(s)));
  }, [cityScope, properties, selectedSuburbs.length]);

  useEffect(() => {
    setCurrentPage(1);
    setSelectedIds([]);
    setIsActionsMenuOpen(false);
  }, [activeTab, cityScope]);

  useEffect(() => {
    setManifestPage(1);
  }, [selectedDate, manifestFilter, cityScope]);

  // ==========================================================================
  // SCOPED RESIDENTS & TRIAGE QUEUE COMPUTATIONS
  // ==========================================================================
  const scopedResidents = useMemo(
    () => residents.filter((r) => cityScope === 'ALL' || r.city === cityScope),
    [residents, cityScope]
  );

  const tabBuckets = useMemo(() => {
    return {
      urgent: scopedResidents.filter(
        (r) => r.status === 'Urgent Exception' && !isTaskFullyCompleted(r.status, r.completedTags)
      ),
      moveouts: scopedResidents.filter(
        (r) => r.status === 'Moving Out' && !isTaskFullyCompleted(r.status, r.completedTags)
      ),
      extensions: scopedResidents.filter(
        (r) => r.status === 'Pending Extension' && !isTaskFullyCompleted(r.status, r.completedTags)
      ),
      arrivals: scopedResidents.filter(
        (r) => r.status === 'Moving In' && !isTaskFullyCompleted(r.status, r.completedTags)
      ),
      completed: scopedResidents.filter((r) => isTaskFullyCompleted(r.status, r.completedTags))
    };
  }, [scopedResidents]);

  const activeTabRows = tabBuckets[activeTab] || [];
  const PAGE_SIZE = 10;
  const totalPages = Math.max(1, Math.ceil(activeTabRows.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRows = useMemo(
    () => activeTabRows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [activeTabRows, safePage]
  );

  const allPageSelected =
    paginatedRows.length > 0 && paginatedRows.every((r) => selectedIds.includes(r.id));
  const somePageSelected =
    paginatedRows.some((r) => selectedIds.includes(r.id)) && !allPageSelected;

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAllOnPage = () => {
    if (allPageSelected) {
      const pageIds = new Set(paginatedRows.map((r) => r.id));
      setSelectedIds((prev) => prev.filter((id) => !pageIds.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...paginatedRows.map((r) => r.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  // Additive Multi-Tag Handoff Action (Appends earned pill without overwriting existing tags)
  const applyHandoffAction = (
    ids,
    {
      addTag = null,
      resetTags = false,
      actionSummary = 'Updated Handoff Status',
      toastTitle,
      toastSubtitle,
      extendLeaseDate = false
    }
  ) => {
    if (!ids.length) return;
    const snapshot = residents
      .filter((r) => ids.includes(r.id))
      .map((r) => ({
        id: r.id,
        completedTags: [...(r.completedTags || [])],
        moveOut: r.moveOut,
        moveOutMonthKey: r.moveOutMonthKey
      }));

    let graduatedCount = 0;

    setResidents((prev) =>
      prev.map((r) => {
        if (!ids.includes(r.id)) return r;
        const currentTags = r.completedTags || [];
        const nextTags = resetTags
          ? []
          : addTag && !currentTags.includes(addTag)
          ? [...currentTags, addTag]
          : currentTags;

        if (!resetTags && isTaskFullyCompleted(r.status, nextTags)) {
          graduatedCount += 1;
        }

        const extendedMoveOut = extendLeaseDate
          ? `${String(r.moveOutDay).padStart(2, '0')} Oct 2026`
          : r.moveOut;
        const entry = {
          id: `DIFF-${Date.now()}-${r.id}`,
          timestamp: 'Just now (08 Apr 2026)',
          userName: activeUser.displayName,
          actionSummary,
          field: extendLeaseDate ? 'Lease End Date & Handoff' : 'Handoff Tags',
          beforeValue:
            currentTags.length > 0 ? currentTags.join(' + ') : `To Do (${r.moveOut})`,
          afterValue: resetTags
            ? 'To Do'
            : extendLeaseDate
            ? `${nextTags.join(' + ')} (${extendedMoveOut})`
            : nextTags.join(' + ')
        };
        return {
          ...r,
          completedTags: nextTags,
          moveOut: extendedMoveOut,
          moveOutMonthKey: extendLeaseDate ? '2026-10' : r.moveOutMonthKey,
          portalSyncStatus: isTaskFullyCompleted(r.status, nextTags) ? 'Synced' : r.portalSyncStatus,
          lastEditedBy: activeUser.displayName,
          lastEditedAt: 'Just now',
          history: [entry, ...r.history]
        };
      })
    );

    setSelectedIds([]);
    setIsActionsMenuOpen(false);

    const graduationNote =
      !resetTags && graduatedCount > 0
        ? ` • ${graduatedCount} ${graduatedCount === 1 ? 'booking' : 'bookings'} graduated to Completed`
        : !resetTags && addTag
        ? ` • "${addTag}" pill recorded`
        : '';

    triggerToast(
      toastTitle ||
        (resetTags
          ? `Reverted ${ids.length} ${ids.length === 1 ? 'task' : 'tasks'} to To Do`
          : `${actionSummary} (${ids.length})`),
      toastSubtitle
        ? `${toastSubtitle}${graduationNote}`
        : resetTags
        ? 'All handoff tags cleared & restored to active queue'
        : `Stamped in Audit Log${graduationNote}`,
      () => {
        setResidents((prev) =>
          prev.map((r) => {
            const match = snapshot.find((s) => s.id === r.id);
            return match
              ? {
                  ...r,
                  completedTags: match.completedTags,
                  moveOut: match.moveOut,
                  moveOutMonthKey: match.moveOutMonthKey
                }
              : r;
          })
        );
        setToast(null);
      }
    );
  };

  // Tab-Scoped Bulk Actions Menus (Mark as Done ONLY on Urgent)
  const bulkActionsForActiveTab = useMemo(() => {
    if (activeTab === 'urgent') {
      return [
        {
          id: 'urgent-done',
          label: 'Mark as Done',
          onClick: () =>
            applyHandoffAction(selectedIds, {
              addTag: 'Done',
              actionSummary: 'Resolved Urgent Exception & Marked Done',
              toastTitle: `Marked ${selectedIds.length} Urgent ${
                selectedIds.length === 1 ? 'Item' : 'Items'
              } as Done`,
              toastSubtitle: 'Status updated to Done & stamped in Audit Log'
            })
        }
      ];
    }

    if (activeTab === 'moveouts') {
      return [
        {
          id: 'moveout-email',
          label: 'Send Move-Out Instructions',
          onClick: () =>
            applyHandoffAction(selectedIds, {
              addTag: 'Email Sent',
              actionSummary: 'Sent Move-Out Instructions Email',
              toastTitle: `Sent Move-Out Instructions (${selectedIds.length})`,
              toastSubtitle: 'Added Email Sent pill'
            })
        },
        {
          id: 'moveout-trello',
          label: 'Push to Trello',
          onClick: () =>
            applyHandoffAction(selectedIds, {
              addTag: 'In Trello',
              actionSummary: 'Pushed Move-Out Checklist to Trello',
              toastTitle: `Pushed ${selectedIds.length} Move-Outs to Trello`,
              toastSubtitle: 'Added In Trello pill'
            })
        }
      ];
    }

    if (activeTab === 'extensions') {
      return [
        {
          id: 'ext-email',
          label: 'Email Extension Confirmation',
          onClick: () =>
            applyHandoffAction(selectedIds, {
              addTag: 'Email Sent',
              actionSummary: 'Sent Extension Confirmation Email',
              toastTitle: `Emailed Extension Confirmation (${selectedIds.length})`,
              toastSubtitle: 'Added Email Sent pill'
            })
        },
        {
          id: 'ext-date',
          label: 'Update Extension Date',
          onClick: () =>
            applyHandoffAction(selectedIds, {
              addTag: 'Date Updated',
              extendLeaseDate: true,
              actionSummary: 'Updated Extension Date (+6 Months)',
              toastTitle: `Updated Extension Date (${selectedIds.length})`,
              toastSubtitle: 'New lease date saved • Added Date Updated pill'
            })
        },
        {
          id: 'ext-trello',
          label: 'Push to Trello',
          onClick: () =>
            applyHandoffAction(selectedIds, {
              addTag: 'In Trello',
              actionSummary: 'Pushed Lease Extension Card to Trello',
              toastTitle: `Pushed ${selectedIds.length} Extensions to Trello`,
              toastSubtitle: 'Added In Trello pill'
            })
        }
      ];
    }

    if (activeTab === 'arrivals') {
      return [
        {
          id: 'arr-email',
          label: 'Send Welcome Pack Email',
          onClick: () =>
            applyHandoffAction(selectedIds, {
              addTag: 'Email Sent',
              actionSummary: 'Sent Student Welcome Pack Email',
              toastTitle: `Sent Welcome Pack Email (${selectedIds.length})`,
              toastSubtitle: 'Added Email Sent pill'
            })
        },
        {
          id: 'arr-trello',
          label: 'Push to Trello',
          onClick: () =>
            applyHandoffAction(selectedIds, {
              addTag: 'In Trello',
              actionSummary: 'Pushed Arrival Check-In Card to Trello',
              toastTitle: `Pushed ${selectedIds.length} Arrivals to Trello`,
              toastSubtitle: 'Added In Trello pill'
            })
        }
      ];
    }

    return [
      {
        id: 'completed-revert',
        label: 'Revert Selected to To Do',
        onClick: () =>
          applyHandoffAction(selectedIds, {
            resetTags: true,
            actionSummary: 'Reverted Completed Tasks to To Do'
          })
      }
    ];
  }, [activeTab, selectedIds]);

  // ==========================================================================
  // HERO AI COMMAND BAR
  // ==========================================================================
  const handleRunAiQuery = (rawQuery) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;
    setAiInput(trimmed);
    setActiveAiQuery(trimmed);
    setIsAiResultsCollapsed(false);
  };

  const aiResults = useMemo(() => {
    if (!activeAiQuery) return null;
    const q = activeAiQuery.toLowerCase();

    if (
      q.includes('occupancy') ||
      q.includes('vacancy summary') ||
      q.includes('2+ vacant') ||
      (q.includes('vacant') &&
        (q.includes('sydney') ||
          q.includes('brisbane') ||
          q.includes('twin') ||
          q.includes('single') ||
          q.includes('room') ||
          q.includes('bed')))
    ) {
      const vacantRows = [];
      properties
        .filter((p) =>
          q.includes('sydney') && !q.includes('brisbane')
            ? p.city === 'Sydney'
            : q.includes('brisbane') && !q.includes('sydney')
            ? p.city === 'Brisbane'
            : true
        )
        .forEach((prop) => {
          const propVacantCount = prop.rooms.reduce(
            (sum, rm) => sum + rm.slots.filter((s) => !s.residentId).length,
            0
          );
          if (q.includes('2+ vacant') && propVacantCount < 2) return;
          prop.rooms.forEach((rm) => {
            if (q.includes('single') && !rm.isSingle) return;
            rm.slots.forEach((slot) => {
              if (!slot.residentId) {
                vacantRows.push({
                  id: `${prop.id}-${rm.roomLabel}-${slot.bedSlot}`,
                  propertyId: prop.id,
                  city: prop.city,
                  address: `${prop.address}, ${prop.suburb}`,
                  roomLabel: rm.roomLabel,
                  bedSlot: slot.bedSlot,
                  genderRule: rm.genderRule
                });
              }
            });
          });
        });
      return {
        type: 'vacant-beds',
        summary: `Found ${vacantRows.length} vacant beds across ${
          new Set(vacantRows.map((v) => v.propertyId)).size
        } properties matching "${activeAiQuery}"`,
        rows: vacantRows.slice(0, 12)
      };
    }

    if (q.includes('11 apr') || q.includes('peak turnover') || q.includes('manifest')) {
      const matches = scopedResidents
        .filter(
          (r) =>
            (r.moveInMonthKey === '2026-04' && r.moveInDay === 11) ||
            (r.moveOutMonthKey === '2026-04' && r.moveOutDay === 11)
        )
        .slice(0, 12);
      return {
        type: 'residents',
        summary: `Found ${matches.length} scheduled move-ins & move-outs on Sat 11 Apr 2026`,
        rows: matches
      };
    }

    if (
      q.includes('5 days') ||
      q.includes('fortnight') ||
      q.includes('move-out') ||
      q.includes('move out') ||
      q.includes('moving out')
    ) {
      const maxDay = q.includes('fortnight') ? 22 : 13;
      const matches = scopedResidents
        .filter(
          (r) =>
            r.status === 'Moving Out' &&
            r.moveOutMonthKey === '2026-04' &&
            r.moveOutDay >= 8 &&
            r.moveOutDay <= maxDay
        )
        .slice(0, 12);
      return {
        type: 'residents',
        summary: `Found ${matches.length} residents moving out between 08–${maxDay} Apr 2026`,
        rows: matches
      };
    }

    if (
      q.includes('flight') ||
      q.includes('urgent') ||
      q.includes('delay') ||
      q.includes('passport') ||
      q.includes('visa')
    ) {
      const matches = scopedResidents
        .filter(
          (r) =>
            r.status === 'Urgent Exception' && !isTaskFullyCompleted(r.status, r.completedTags)
        )
        .slice(0, 12);
      return {
        type: 'residents',
        summary: `Found ${matches.length} urgent operational exceptions`,
        rows: matches
      };
    }

    if (q.includes('extension') || q.includes('room swap')) {
      const matches = scopedResidents
        .filter(
          (r) =>
            r.status === 'Pending Extension' && !isTaskFullyCompleted(r.status, r.completedTags)
        )
        .slice(0, 12);
      return {
        type: 'residents',
        summary: `Found ${matches.length} pending lease extensions & room-change requests`,
        rows: matches
      };
    }

    if (q.includes('arrival')) {
      const matches = scopedResidents
        .filter(
          (r) => r.status === 'Moving In' && !isTaskFullyCompleted(r.status, r.completedTags)
        )
        .slice(0, 12);
      return {
        type: 'residents',
        summary: `Found ${matches.length} upcoming student arrivals awaiting verification`,
        rows: matches
      };
    }

    const cleanedQuery = q.replace('search resident ', '').trim();
    const fallbackMatches = scopedResidents
      .filter(
        (r) =>
          r.name.toLowerCase().includes(cleanedQuery) ||
          r.bookingId.toLowerCase().includes(cleanedQuery) ||
          r.propertyAddress.toLowerCase().includes(cleanedQuery) ||
          r.suburb.toLowerCase().includes(cleanedQuery) ||
          r.city.toLowerCase().includes(cleanedQuery)
      )
      .slice(0, 12);

    return {
      type: 'residents',
      summary: `Found ${fallbackMatches.length} matching records for "${activeAiQuery}"`,
      rows: fallbackMatches
    };
  }, [activeAiQuery, scopedResidents, properties]);

  const jumpToProperty = (propertyId) => {
    setActiveView('properties');
    setExpandedPropIds((prev) =>
      prev.includes(propertyId) ? prev : [propertyId, ...prev]
    );
    setHighlightedPropertyId(propertyId);
    setTimeout(() => setHighlightedPropertyId(null), 2400);
  };

  // ==========================================================================
  // WORKLOAD PLANNER CALENDAR HELPERS
  // ==========================================================================
  const currentMonth = MONTH_META[activeMonthIndex];

  const getEventsForDate = (monthKey, day) => {
    const ins = scopedResidents.filter(
      (r) => r.moveInMonthKey === monthKey && r.moveInDay === day
    );
    const outs = scopedResidents.filter(
      (r) => r.moveOutMonthKey === monthKey && r.moveOutDay === day
    );
    return { ins, outs, total: ins.length + outs.length };
  };

  const handleCalendarPrev = () => {
    if (calendarMode === '2week') {
      if (twoWeekStartDay > 1) {
        setTwoWeekStartDay((d) => Math.max(1, d - 7));
      } else if (activeMonthIndex > 0) {
        const prevIdx = activeMonthIndex - 1;
        setActiveMonthIndex(prevIdx);
        setTwoWeekStartDay(MONTH_META[prevIdx].days - 13);
      }
    } else if (activeMonthIndex > 0) {
      setActiveMonthIndex((i) => i - 1);
    }
  };

  const handleCalendarNext = () => {
    if (calendarMode === '2week') {
      const maxStart = currentMonth.days - 13;
      if (twoWeekStartDay < maxStart) {
        setTwoWeekStartDay((d) => Math.min(maxStart, d + 7));
      } else if (activeMonthIndex < MONTH_META.length - 1) {
        setActiveMonthIndex((i) => i + 1);
        setTwoWeekStartDay(1);
      }
    } else if (activeMonthIndex < MONTH_META.length - 1) {
      setActiveMonthIndex((i) => i + 1);
    }
  };

  const handleCalendarToday = () => {
    setActiveMonthIndex(1);
    setTwoWeekStartDay(8);
    setSelectedDate({ monthKey: '2026-04', day: 8 });
  };

  const twoWeekDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < 14; i++) {
      const d = twoWeekStartDay + i;
      if (d <= currentMonth.days) {
        const weekday = WEEKDAYS[(currentMonth.startOffset + d - 1) % 7];
        days.push({ day: d, weekday });
      }
    }
    return days;
  }, [twoWeekStartDay, currentMonth]);

  const monthCells = useMemo(() => {
    const cells = [];
    for (let i = 0; i < currentMonth.startOffset; i++) cells.push(null);
    for (let d = 1; d <= currentMonth.days; d++) cells.push(d);
    return cells;
  }, [currentMonth]);

  const selectedDayEvents = useMemo(() => {
    const ev = getEventsForDate(selectedDate.monthKey, selectedDate.day);
    const combined = [
      ...ev.ins.map((r) => ({ ...r, turnoverType: 'IN' })),
      ...ev.outs.map((r) => ({ ...r, turnoverType: 'OUT' }))
    ];
    return { ...ev, combined };
  }, [selectedDate, scopedResidents]);

  const filteredManifest = useMemo(() => {
    if (manifestFilter === 'IN') {
      return selectedDayEvents.combined.filter((e) => e.turnoverType === 'IN');
    }
    if (manifestFilter === 'OUT') {
      return selectedDayEvents.combined.filter((e) => e.turnoverType === 'OUT');
    }
    return selectedDayEvents.combined;
  }, [selectedDayEvents, manifestFilter]);

  const MANIFEST_PAGE_SIZE = 6;
  const manifestTotalPages = Math.max(
    1,
    Math.ceil(filteredManifest.length / MANIFEST_PAGE_SIZE)
  );
  const safeManifestPage = Math.min(manifestPage, manifestTotalPages);
  const paginatedManifest = useMemo(
    () =>
      filteredManifest.slice(
        (safeManifestPage - 1) * MANIFEST_PAGE_SIZE,
        safeManifestPage * MANIFEST_PAGE_SIZE
      ),
    [filteredManifest, safeManifestPage]
  );

  // ==========================================================================
  // INSPECTOR DRAWER & VALIDATION GATE HANDLERS
  // ==========================================================================
  const selectedResident = useMemo(
    () => residents.find((r) => r.id === selectedResidentId) || null,
    [residents, selectedResidentId]
  );

  const handleInitiateWorkflow = (resId, nextStatus, actionLabel) => {
    setResidents((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        const entry = {
          id: `DIFF-WF-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userName: activeUser.displayName,
          actionSummary: actionLabel,
          field: 'Lifecycle Status',
          beforeValue: r.status === 'Ongoing' ? 'In Residence' : r.status,
          afterValue: nextStatus
        };
        return {
          ...r,
          status: nextStatus,
          completedTags: [],
          lastEditedBy: activeUser.displayName,
          lastEditedAt: 'Just now',
          history: [entry, ...r.history]
        };
      })
    );
    triggerToast(actionLabel, 'Added to active Triage Queue');
  };

  const handleInlineFieldUpdate = (resId, fieldLabel, key, newValue) => {
    setResidents((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        const oldVal = r[key] || '—';
        const entry = {
          id: `DIFF-EDIT-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userName: activeUser.displayName,
          actionSummary: `Updated ${fieldLabel}`,
          field: fieldLabel,
          beforeValue: oldVal,
          afterValue: newValue
        };
        return {
          ...r,
          [key]: newValue,
          lastEditedBy: activeUser.displayName,
          lastEditedAt: 'Just now',
          history: [entry, ...r.history]
        };
      })
    );
    triggerToast(`${fieldLabel} Updated`, 'Change stamped in Audit Diff timeline');
  };

  const handleRevertDiff = (resId, diff) => {
    setResidents((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        const entry = {
          id: `DIFF-REV-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userName: activeUser.displayName,
          actionSummary: `Reverted ${diff.field} to prior snapshot`,
          field: diff.field,
          beforeValue: diff.afterValue,
          afterValue: diff.beforeValue
        };
        return {
          ...r,
          moveOut: diff.field === 'Move-Out Date' ? diff.beforeValue : r.moveOut,
          flightInfo: diff.field === 'Flight Arrival ETA' ? diff.beforeValue : r.flightInfo,
          lastEditedBy: activeUser.displayName,
          lastEditedAt: 'Just now',
          history: [entry, ...r.history]
        };
      })
    );
    triggerToast('Snapshot Restored', `Reverted ${diff.field} to "${diff.beforeValue}"`);
  };

  const handleCommitGate = (candidate) => {
    const newResId = `RES-IMP-${Date.now()}`;
    const targetProp = properties.find((p) => p.address === candidate.assignedProperty);
    const newResident = {
      id: newResId,
      bookingId: candidate.bookingId,
      name: candidate.passportVerified.fullName,
      gender: candidate.passportVerified.gender,
      dob: candidate.passportVerified.dob,
      nationality: candidate.passportVerified.nationality,
      passportNo: candidate.passportVerified.passportNumber,
      university: candidate.portalRaw.university,
      status: 'Moving In',
      urgentReason: '',
      city: candidate.assignedCity,
      suburb: candidate.assignedSuburb,
      propertyId: targetProp?.id || 'PROP-SYD-01',
      propertyAddress: candidate.assignedProperty,
      roomLabel: candidate.assignedRoom,
      bedSlot: candidate.assignedBed,
      phone: candidate.portalRaw.phone,
      email: candidate.portalRaw.email,
      moveIn: candidate.moveInDate,
      moveInMonthKey: candidate.moveInMonthKey,
      moveInDay: candidate.moveInDay,
      moveOut: candidate.moveOutDate,
      moveOutMonthKey: '2026-05',
      moveOutDay: 28,
      flightInfo: `Arriving ${candidate.assignedCity === 'Sydney' ? 'SYD' : 'BNE'} 11:40`,
      trelloCardId: `TRL-${9400 + importedBookingIds.length}`,
      portalSyncStatus: 'Synced',
      completedTags: [],
      lastEditedBy: activeUser.displayName,
      lastEditedAt: 'Just now',
      history: [
        {
          id: `DIFF-IMP-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userName: activeUser.displayName,
          actionSummary: `Imported from Agent Portal (${candidate.agentEmail}) & verified against Passport Bio-Page`,
          field: 'Booking Import & Identity Gate',
          beforeValue: candidate.portalRaw.fullName,
          afterValue: `${candidate.passportVerified.fullName} (${candidate.passportVerified.gender})`
        }
      ]
    };

    setResidents((prev) => [newResident, ...prev]);
    setProperties((prev) =>
      prev.map((prop) => {
        if (prop.address !== candidate.assignedProperty) return prop;
        return {
          ...prop,
          rooms: prop.rooms.map((rm) => {
            if (rm.roomLabel !== candidate.assignedRoom) return rm;
            return {
              ...rm,
              slots: rm.slots.map((s) =>
                s.bedSlot === candidate.assignedBed ? { ...s, residentId: newResId } : s
              )
            };
          })
        };
      })
    );
    setImportedBookingIds((prev) => [...prev, candidate.bookingId]);
    setIsGateOpen(false);
    setActiveView('command');
    setActiveTab('arrivals');
    setCurrentPage(1);
    triggerToast(
      `Imported ${candidate.bookingId} (${candidate.passportVerified.fullName})`,
      `Assigned to ${candidate.assignedProperty} • ${candidate.assignedRoom} (${candidate.assignedBed})`
    );
  };

  // ==========================================================================
  // ACCOUNT SYSTEM & PROTOTYPE CONTROLS HANDLERS
  // ==========================================================================
  const handleResetAllScenarios = (showConfirmation = true) => {
    const fresh = buildInitialData();
    setProperties(fresh.properties);
    setResidents(fresh.residents);
    setImportedBookingIds([]);
    setActiveView('command');
    setCityScope('ALL');
    setActiveTab('urgent');
    setCurrentPage(1);
    setSelectedIds([]);
    setIsActionsMenuOpen(false);
    setIsAccountMenuOpen(false);
    setIsProfileModalOpen(false);
    setAiInput('');
    setActiveAiQuery(null);
    setIsAiResultsCollapsed(false);
    setCalendarMode('2week');
    setActiveMonthIndex(1);
    setTwoWeekStartDay(8);
    setSelectedDate({ monthKey: '2026-04', day: 11 });
    setManifestFilter('ALL');
    setManifestPage(1);
    setSelectedResidentId(null);
    setIsGateOpen(false);
    setGatePreset(null);
    setOccupancyFilter('ALL');
    setRoomTypeFilter(null);
    setSelectedSuburbs([]);
    setIsPropFiltersOpen(false);
    setAccountProfiles(
      ACCOUNT_PRESETS.reduce((acc, acct) => {
        acc[acct.id] = {
          displayName: acct.displayName,
          email: acct.email,
          defaultLocation: acct.defaultLocation
        };
        return acc;
      }, {})
    );
    setActiveAccountId('ops');
    setIsAuthenticated(true);
    setLoginPrefill({ key: Date.now(), username: '', password: '' });
    setDay1SpotlightStep(null);
    setActivePreset('default');
    setSimCounter(0);
    if (showConfirmation) {
      triggerToast(
        'Workspace Reset Complete',
        'Restored 35 properties, 300 beds & signed in as Operations Manager'
      );
    }
  };

  const handleSignInSubmit = (usernameInput) => {
    const norm = (usernameInput || '').trim().toLowerCase();
    let matched = ACCOUNT_PRESETS.find(
      (a) => a.username.toLowerCase() === norm || a.email.toLowerCase() === norm
    );
    if (!matched) {
      if (norm.includes('rr') || norm.includes('relation') || norm.includes('marcus')) {
        matched = ACCOUNT_PRESETS.find((a) => a.id === 'relations');
      } else if (norm.includes('gm') || norm.includes('general') || norm.includes('sterling')) {
        matched = ACCOUNT_PRESETS.find((a) => a.id === 'gm');
      } else {
        matched = ACCOUNT_PRESETS[0];
      }
    }
    const profile = accountProfiles[matched.id] || matched;
    setActiveAccountId(matched.id);
    setCityScope(profile.defaultLocation || 'ALL');
    setIsAuthenticated(true);
    setIsAccountMenuOpen(false);
    setActivePreset(`account-${matched.id}`);
    triggerToast(
      `Signed in as ${matched.roleTitle}`,
      `${profile.displayName} (@${matched.username})`
    );
  };

  const handleLogOut = () => {
    setIsAccountMenuOpen(false);
    setIsProfileModalOpen(false);
    setIsPropFiltersOpen(false);
    setIsGateOpen(false);
    setSelectedResidentId(null);
    setDay1SpotlightStep(null);
    setLoginPrefill({ key: Date.now(), username: '', password: '' });
    setIsAuthenticated(false);
    setActivePreset('logged-out');
  };

  const handleSelectAccountPreset = (accountId) => {
    const target = ACCOUNT_PRESETS.find((a) => a.id === accountId) || ACCOUNT_PRESETS[0];
    const profile = accountProfiles[target.id] || target;
    setActivePreset(`account-${target.id}`);
    if (!isAuthenticated) {
      setLoginPrefill({
        key: Date.now(),
        username: target.username,
        password: target.passwordSample
      });
      triggerToast(
        `${target.roleTitle} credentials populated`,
        `Ready to sign in as @${target.username}`
      );
    } else {
      setActiveAccountId(target.id);
      setCityScope(profile.defaultLocation || 'ALL');
      setIsAccountMenuOpen(false);
      triggerToast(
        `Signed in as ${target.roleTitle}`,
        `${profile.displayName} (@${target.username})`
      );
    }
  };

  const handleSaveProfile = ({ displayName, email, defaultLocation }) => {
    const trimmedName = displayName.trim() || activeUser.displayName;
    setAccountProfiles((prev) => ({
      ...prev,
      [activeAccountId]: {
        displayName: trimmedName,
        email: email.trim() || activeUser.email,
        defaultLocation
      }
    }));
    setCityScope(defaultLocation);
    setIsProfileModalOpen(false);
    triggerToast(
      'Profile Updated',
      `${trimmedName} • Default location set to ${
        defaultLocation === 'ALL' ? 'All 35 (300)' : defaultLocation
      }`
    );
  };

  const launchImportScenario = ({ bookingNumber, lastName, simulateTimeout = false, presetKey }) => {
    setIsAuthenticated(true);
    setResidents((prev) =>
      prev.filter(
        (r) =>
          r.bookingId !== 'BK-90412' &&
          r.bookingId !== 'BK-90488' &&
          r.bookingId !== 'BK-90519'
      )
    );
    setProperties((prev) =>
      prev.map((prop) => ({
        ...prop,
        rooms: prop.rooms.map((rm) => ({
          ...rm,
          slots: rm.slots.map((slot) => {
            const isGateSlot =
              (prop.address === '17 Kensington Street' &&
                rm.roomLabel === 'Room 4 (Twin Share)' &&
                slot.bedSlot === 'Bed B') ||
              (prop.address === '88 Tribune Street' &&
                rm.roomLabel === 'Room 2 (Twin Share)' &&
                slot.bedSlot === 'Bed A') ||
              (prop.address === '44 Belmore Road' &&
                rm.roomLabel === 'Room 5 (Single)' &&
                slot.bedSlot === 'Bed A');
            return isGateSlot ? { ...slot, residentId: null } : slot;
          })
        }))
      }))
    );
    setImportedBookingIds((prev) =>
      prev.filter((id) => id !== 'BK-90412' && id !== 'BK-90488' && id !== 'BK-90519')
    );
    setSelectedResidentId(null);
    setActivePreset(presetKey);
    setGatePreset({
      key: Date.now(),
      bookingNumber,
      lastName,
      simulateTimeout
    });
    setIsGateOpen(true);
  };

  const handlePresetEmptyQueue = () => {
    setIsAuthenticated(true);
    setIsGateOpen(false);
    setSelectedResidentId(null);
    setActiveView('command');
    setCityScope('ALL');
    setActiveTab('urgent');
    setCurrentPage(1);
    setSelectedIds([]);
    setResidents((prev) =>
      prev.map((r) =>
        r.status === 'Urgent Exception' ? { ...r, completedTags: ['Done'] } : r
      )
    );
    setActivePreset('empty');
    triggerToast('Empty Queue Simulated', 'All Urgent exceptions marked Done (0 remaining)');
  };

  const handlePresetAiDemo = () => {
    setIsAuthenticated(true);
    setIsGateOpen(false);
    setSelectedResidentId(null);
    setActiveView('command');
    setCityScope('ALL');
    setActivePreset('ai');
    handleRunAiQuery('Move-outs in the next 5 days');
    triggerToast('AI Query Demo Active', 'Showing flat read-only results for upcoming move-outs');
  };

  const goToDay1Spotlight = (nextStep) => {
    if (nextStep === null || nextStep > DAY1_SPOTLIGHTS.length) {
      setDay1SpotlightStep(null);
      triggerToast('Guided Tour Complete', 'You are ready to run live operations');
      return;
    }
    const targetCfg = DAY1_SPOTLIGHTS.find((s) => s.step === nextStep);
    if (targetCfg) {
      setActiveView(targetCfg.view);
      if (targetCfg.view === 'properties') {
        setExpandedPropIds((prev) =>
          prev.includes('PROP-SYD-01') ? prev : ['PROP-SYD-01', ...prev]
        );
      }
    }
    setDay1SpotlightStep(nextStep);
  };

  const handleStartDirectSpotlightTour = () => {
    setIsAuthenticated(true);
    setIsGateOpen(false);
    setSelectedResidentId(null);
    setIsPropFiltersOpen(false);
    setActivePreset('tour');
    goToDay1Spotlight(1);
  };

  const handleSimulateFlightAlert = () => {
    setIsAuthenticated(true);
    const nextNum = 91044 + simCounter;
    const newBookingId = `BK-${nextNum}`;
    const newResId = `RES-SIM-${Date.now()}`;
    setSimCounter((c) => c + 1);

    const simulatedResident = {
      id: newResId,
      bookingId: newBookingId,
      name: simCounter === 0 ? 'Sora Takahashi' : `Sora Takahashi (${simCounter + 1})`,
      gender: 'Female',
      dob: '19 Nov 2003',
      nationality: 'Japan',
      passportNo: `JP${884210 + simCounter}`,
      university: 'UNSW Sydney • Media',
      status: 'Urgent Exception',
      urgentReason: 'QF128 Flight Delayed +4h — Late Key Handover required',
      city: 'Sydney',
      suburb: 'Kensington',
      propertyId: 'PROP-SYD-01',
      propertyAddress: '17 Kensington Street',
      roomLabel: 'Room 2 (Twin Share)',
      bedSlot: 'Bed A',
      phone: '+61 488 902 114',
      email: 'sora.takahashi@student.unsw.edu.au',
      moveIn: '08 Apr 2026',
      moveInMonthKey: '2026-04',
      moveInDay: 8,
      moveOut: '08 Oct 2026',
      moveOutMonthKey: '2026-05',
      moveOutDay: 28,
      flightInfo: 'QF128 Flight Delayed +4h — Late Key Handover (ETA 22:45)',
      trelloCardId: `TRL-${9100 + simCounter}`,
      portalSyncStatus: 'Pending Push',
      completedTags: [],
      lastEditedBy: 'System Alert',
      lastEditedAt: 'Just now',
      history: [
        {
          id: `DIFF-SIM-${Date.now()}`,
          timestamp: 'Just now (08 Apr 2026)',
          userName: 'Flight Telemetry Webhook',
          actionSummary: 'QF128 Flight Delayed +4h — Late Key Handover',
          field: 'Flight Arrival ETA',
          beforeValue: '18:45 AEST',
          afterValue: '22:45 AEST (+4h Delay)'
        }
      ]
    };

    setResidents((prev) => [simulatedResident, ...prev]);
    setIsGateOpen(false);
    setActiveView('command');
    setCityScope('ALL');
    setActiveTab('urgent');
    setCurrentPage(1);
    triggerToast(
      `Live Alert: ${newBookingId} Flight Delayed`,
      'Sora Takahashi (SYD) • QF128 +4h delay injected at top of Urgent queue'
    );
  };

  // ==========================================================================
  // PROPERTIES MULTI-FILTER & SINGLE ROOM SCARCITY HELPERS
  // ==========================================================================
  const cityScopedProperties = useMemo(
    () => properties.filter((p) => cityScope === 'ALL' || p.city === cityScope),
    [properties, cityScope]
  );

  const cityScopedBedTotals = useMemo(() => {
    let total = 0;
    let vacant = 0;
    cityScopedProperties.forEach((p) => {
      p.rooms.forEach((rm) => {
        rm.slots.forEach((s) => {
          total += 1;
          if (!s.residentId) vacant += 1;
        });
      });
    });
    return { total, vacant };
  }, [cityScopedProperties]);

  const suburbGroups = useMemo(() => {
    const buildCounts = (city) => {
      const map = new Map();
      properties
        .filter((p) => p.city === city)
        .forEach((p) => map.set(p.suburb, (map.get(p.suburb) || 0) + 1));
      return Array.from(map.entries())
        .map(([suburb, count]) => ({ suburb, count }))
        .sort((a, b) => a.suburb.localeCompare(b.suburb));
    };
    if (cityScope === 'Sydney') return [{ city: 'Sydney', items: buildCounts('Sydney') }];
    if (cityScope === 'Brisbane') return [{ city: 'Brisbane', items: buildCounts('Brisbane') }];
    return [
      { city: 'Sydney', items: buildCounts('Sydney') },
      { city: 'Brisbane', items: buildCounts('Brisbane') }
    ];
  }, [properties, cityScope]);

  const filteredProperties = useMemo(() => {
    return cityScopedProperties.filter((prop) => {
      const totalBeds = prop.rooms.reduce((acc, rm) => acc + rm.slots.length, 0);
      const occupiedBeds = prop.rooms.reduce(
        (acc, rm) => acc + rm.slots.filter((s) => s.residentId).length,
        0
      );
      const vacantBeds = totalBeds - occupiedBeds;

      if (occupancyFilter === 'VACANT' && vacantBeds === 0) return false;
      if (occupancyFilter === 'OCCUPIED' && vacantBeds > 0) return false;

      if (roomTypeFilter) {
        const singleRooms = prop.rooms.filter(
          (rm) => rm.isSingle || rm.roomLabel.includes('(Single)')
        );
        if (singleRooms.length === 0) return false;

        if (roomTypeFilter === 'VACANT_SINGLE') {
          const hasVacantSingle = singleRooms.some((rm) =>
            rm.slots.some((s) => !s.residentId)
          );
          if (!hasVacantSingle) return false;
        } else if (roomTypeFilter === 'FREEING_SINGLE') {
          const hasFreeingSingle = singleRooms.some((rm) =>
            rm.slots.some((s) => {
              if (!s.residentId) return false;
              const res = residents.find((r) => r.id === s.residentId);
              return Boolean(
                res && (res.status === 'Moving Out' || res.moveOutMonthKey === '2026-04')
              );
            })
          );
          if (!hasFreeingSingle) return false;
        }
      }

      if (selectedSuburbs.length > 0 && !selectedSuburbs.includes(prop.suburb)) {
        return false;
      }

      return true;
    });
  }, [cityScopedProperties, occupancyFilter, roomTypeFilter, selectedSuburbs, residents]);

  const activePropFilterCount =
    (occupancyFilter !== 'ALL' ? 1 : 0) +
    (roomTypeFilter ? 1 : 0) +
    selectedSuburbs.length;

  const roomTypeFilterLabel =
    roomTypeFilter === 'ANY_SINGLE'
      ? 'With Single Rooms (<10%)'
      : roomTypeFilter === 'VACANT_SINGLE'
      ? 'Vacant Single Rooms'
      : roomTypeFilter === 'FREEING_SINGLE'
      ? 'Single Rooms Freeing Up'
      : '';

  const handleResetPropFilters = () => {
    setOccupancyFilter('ALL');
    setRoomTypeFilter(null);
    setSelectedSuburbs([]);
  };

  const handleToggleSuburb = (suburb) => {
    setSelectedSuburbs((prev) =>
      prev.includes(suburb) ? prev.filter((s) => s !== suburb) : [...prev, suburb]
    );
  };

  const showingStart = activeTabRows.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const showingEnd = Math.min(safePage * PAGE_SIZE, activeTabRows.length);
  const activeSpotlight =
    day1SpotlightStep !== null
      ? DAY1_SPOTLIGHTS.find((s) => s.step === day1SpotlightStep) || null
      : null;

  // ==========================================================================
  // RENDER
  // ==========================================================================
  return (
    <div className="min-h-screen xl:h-screen xl:overflow-hidden bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans antialiased">
      {!isAuthenticated ? (
        <LoginLandingPage
          key={loginPrefill.key}
          initialUsername={loginPrefill.username}
          initialPassword={loginPrefill.password}
          onSignIn={handleSignInSubmit}
        />
      ) : (
        <>
          {/* ================================================================
              1. GLOBAL TOP NAVIGATION BAR
          ================================================================ */}
          <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-14 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#0B2545] text-white flex items-center justify-center shrink-0">
                  <Building2 size={17} className="text-[#F38F27]" />
                </div>
                <span className="font-extrabold text-[15px] tracking-tight text-[#0B2545]">
                  NEXUS RLM
                </span>
              </div>

              <nav aria-label="Primary Workspace" className="flex items-center gap-1 h-14">
                <button
                  type="button"
                  onClick={() => setActiveView('command')}
                  className={`h-full px-3.5 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                    activeView === 'command'
                      ? 'border-[#0B2545] text-[#0B2545]'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Command Centre
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('properties')}
                  className={`h-full px-3.5 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                    activeView === 'properties'
                      ? 'border-[#0B2545] text-[#0B2545]'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Properties
                </button>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleStartDirectSpotlightTour}
                className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                <Sparkles size={13} className="text-[#F38F27]" />
                <span>Quick Tour</span>
              </button>

              {/* Top-Right Account Dropdown */}
              <div className="relative" ref={accountMenuRef}>
                <button
                  type="button"
                  aria-expanded={isAccountMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setIsAccountMenuOpen((o) => !o)}
                  className="flex items-center gap-2 h-8 px-3 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs transition-colors cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span className="font-bold text-slate-800">{activeUser.displayName}</span>
                  <span className="text-slate-400 hidden md:inline">•</span>
                  <span className="font-semibold text-slate-600 hidden md:inline">
                    {activeUser.roleTitle}
                  </span>
                  <ChevronDown
                    size={13}
                    className={`text-slate-500 transition-transform ${
                      isAccountMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isAccountMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-1.5 w-64 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-40 text-xs"
                  >
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="font-extrabold text-slate-900 text-sm">
                        {activeUser.displayName}
                      </p>
                      <p className="text-[11px] font-semibold text-[#0B2545] mt-0.5">
                        {activeUser.roleTitle}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                        @{activeUser.username}
                      </p>
                    </div>

                    <div className="py-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          setIsProfileModalOpen(true);
                        }}
                        className="w-full px-4 py-2 text-left font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
                      >
                        <User size={14} className="text-[#0B2545]" />
                        <span>Update Profile</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          handleStartDirectSpotlightTour();
                        }}
                        className="w-full px-4 py-2 text-left font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer sm:hidden"
                      >
                        <Sparkles size={14} className="text-[#F38F27]" />
                        <span>Quick Tour</span>
                      </button>
                    </div>

                    <div className="pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogOut}
                        className="w-full px-4 py-2 text-left font-bold text-red-700 hover:bg-red-50/70 flex items-center gap-2.5 cursor-pointer"
                      >
                        <LogOut size={14} />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* ================================================================
              2. LOCATION SUB-HEADER BAR
          ================================================================ */}
          <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
                Location
              </span>
              {[
                { id: 'ALL', label: 'All 35 (300)' },
                { id: 'Sydney', label: 'Sydney (15)' },
                { id: 'Brisbane', label: 'Brisbane (20)' }
              ].map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setCityScope(loc.id)}
                  className={`h-8 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    cityScope === loc.id
                      ? 'bg-[#0B2545] text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setGatePreset(null);
                setIsGateOpen(true);
              }}
              className="h-8 px-3.5 rounded-lg bg-[#0B2545] hover:bg-[#15365C] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Plus size={14} />
              <span>Import Booking</span>
            </button>
          </div>

          {/* ================================================================
              3. PERSISTENT HERO AI COMMAND BAR
          ================================================================ */}
          <div className="px-4 sm:px-6 pt-3.5 shrink-0">
            <div
              className={`bg-white rounded-2xl border transition-all ${
                activeSpotlight?.target === 'ai'
                  ? 'border-[#0B2545] ring-4 ring-[#0B2545]/15 shadow-lg'
                  : 'border-slate-200 shadow-xs'
              }`}
            >
              {activeSpotlight?.target === 'ai' && (
                <Day1SpotlightBanner
                  spotlight={activeSpotlight}
                  totalSteps={DAY1_SPOTLIGHTS.length}
                  onNext={() => goToDay1Spotlight(activeSpotlight.step + 1)}
                  onSkip={() => goToDay1Spotlight(null)}
                />
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRunAiQuery(aiInput);
                }}
                className="flex items-center gap-3 px-4 py-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0B2545]/[0.06] text-[#0B2545] flex items-center justify-center shrink-0">
                  <Sparkles size={16} className="text-[#F38F27]" />
                </div>
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask Nexus across all 300 residents — e.g. 'Move-outs in the next 5 days', 'Vacant single rooms', or 'BK-85000'..."
                  aria-label="Hero AI Command Bar"
                  className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent min-w-0"
                />
                {aiInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setAiInput('');
                      setActiveAiQuery(null);
                    }}
                    aria-label="Clear search query"
                    className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                )}
                <button
                  type="submit"
                  className="h-8 px-3.5 rounded-lg bg-[#0B2545] hover:bg-[#15365C] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <Search size={13} />
                  <span>Query</span>
                </button>
              </form>

              <div className="px-4 pb-2.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2">
                <span className="text-[11px] font-semibold text-slate-400">Starter prompts:</span>
                {starterChipsForRole.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleRunAiQuery(chip)}
                    className={`min-h-[30px] px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                      activeAiQuery === chip
                        ? 'bg-[#0B2545] text-white border-[#0B2545]'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {aiResults && (
                <div className="border-t border-slate-200 bg-slate-50/70 rounded-b-2xl">
                  <div className="px-4 py-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#0B2545] text-white text-[10px] font-bold uppercase tracking-wider">
                        Read-Only Result
                      </span>
                      <span className="font-bold text-slate-800">{aiResults.summary}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setIsAiResultsCollapsed((c) => !c)}
                        className="h-7 px-2.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        {isAiResultsCollapsed ? 'Expand' : 'Collapse'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveAiQuery(null);
                          setAiInput('');
                        }}
                        aria-label="Close AI results"
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>

                  {!isAiResultsCollapsed && (
                    <div className="px-4 pb-3 overflow-x-auto max-h-52">
                      {aiResults.rows.length === 0 ? (
                        <p className="text-xs text-slate-500 py-2">
                          No matching records found in the current scope.
                        </p>
                      ) : aiResults.type === 'vacant-beds' ? (
                        <table className="w-full text-left border-collapse text-xs bg-white rounded-xl border border-slate-200 overflow-hidden">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600">
                              <th className="py-2 px-3">City</th>
                              <th className="py-2 px-3">Property &amp; Suburb</th>
                              <th className="py-2 px-3">Room &amp; Bed</th>
                              <th className="py-2 px-3">Gender Rule</th>
                              <th className="py-2 px-3 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {aiResults.rows.map((row) => (
                              <tr key={row.id} className="hover:bg-slate-50">
                                <td className="py-2 px-3 font-semibold text-slate-700">{row.city}</td>
                                <td className="py-2 px-3 font-bold text-slate-900">{row.address}</td>
                                <td className="py-2 px-3 text-slate-700">
                                  {row.roomLabel} • <strong>{row.bedSlot}</strong>
                                </td>
                                <td className="py-2 px-3 text-slate-600">{row.genderRule}</td>
                                <td className="py-2 px-3 text-right">
                                  <button
                                    type="button"
                                    onClick={() => jumpToProperty(row.propertyId)}
                                    className="text-[11px] font-bold text-[#0B2545] hover:underline cursor-pointer"
                                  >
                                    View Property →
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <table className="w-full text-left border-collapse text-xs bg-white rounded-xl border border-slate-200 overflow-hidden">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600">
                              <th className="py-2 px-3">Booking ID</th>
                              <th className="py-2 px-3">Resident</th>
                              <th className="py-2 px-3">Property &amp; Bed</th>
                              <th className="py-2 px-3">Key Dates</th>
                              <th className="py-2 px-3">Status</th>
                              <th className="py-2 px-3 text-right">Inspect</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {aiResults.rows.map((res) => (
                              <tr
                                key={res.id}
                                onClick={() => setSelectedResidentId(res.id)}
                                className="hover:bg-slate-50 cursor-pointer"
                              >
                                <td className="py-2 px-3 font-mono font-bold text-[#0B2545]">
                                  {res.bookingId}
                                </td>
                                <td className="py-2 px-3 font-bold text-slate-900">{res.name}</td>
                                <td className="py-2 px-3 text-slate-700">
                                  {res.propertyAddress}, {res.suburb} • {res.bedSlot}
                                </td>
                                <td className="py-2 px-3 text-slate-600 tabular-nums">
                                  In {res.moveIn} • Out {res.moveOut}
                                </td>
                                <td className="py-2 px-3">
                                  <StatusBadge
                                    status={res.status}
                                    completedTags={res.completedTags}
                                  />
                                </td>
                                <td className="py-2 px-3 text-right">
                                  <span className="text-[11px] font-bold text-[#0B2545] hover:underline">
                                    Inspect →
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ================================================================
              4. WORKSPACE CONTENT (COMMAND CENTRE OR PROPERTIES)
          ================================================================ */}
          <main className="flex-1 xl:min-h-0 px-4 sm:px-6 py-4 flex flex-col">
            {activeView === 'command' ? (
              <div className="flex-1 xl:min-h-0 grid grid-cols-1 xl:grid-cols-12 gap-4">
                {/* LEFT COLUMN: TRIAGE QUEUE (7 cols on xl, full width on tablet/iPad) */}
                <section
                  aria-label="Operational Triage Queue"
                  className={`xl:col-span-7 bg-white rounded-2xl border flex flex-col xl:min-h-0 overflow-hidden transition-all ${
                    activeSpotlight?.target === 'triage'
                      ? 'border-[#0B2545] ring-4 ring-[#0B2545]/15 shadow-lg'
                      : 'border-slate-200 shadow-xs'
                  }`}
                >
                  {activeSpotlight?.target === 'triage' && (
                    <Day1SpotlightBanner
                      spotlight={activeSpotlight}
                      totalSteps={DAY1_SPOTLIGHTS.length}
                      onNext={() => goToDay1Spotlight(activeSpotlight.step + 1)}
                      onSkip={() => goToDay1Spotlight(null)}
                    />
                  )}

                  {/* Queue Header & Category Tabs */}
                  <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { id: 'urgent', label: 'Urgent', count: tabBuckets.urgent.length },
                        { id: 'moveouts', label: 'Move-Outs', count: tabBuckets.moveouts.length },
                        { id: 'extensions', label: 'Extensions', count: tabBuckets.extensions.length },
                        { id: 'arrivals', label: 'Arrivals', count: tabBuckets.arrivals.length },
                        { id: 'completed', label: 'Completed', count: tabBuckets.completed.length }
                      ].map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                              isActive
                                ? 'bg-[#0B2545] text-white'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            }`}
                          >
                            <span>{tab.label}</span>
                            <span
                              className={`px-1.5 py-0.2 rounded-full text-[10px] tabular-nums ${
                                isActive
                                  ? 'bg-white/20 text-white'
                                  : 'bg-white text-slate-600 border border-slate-200'
                              }`}
                            >
                              {tab.count}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Tab-Scoped Bulk Actions Dropdown */}
                    {selectedIds.length > 0 && (
                      <div className="relative" ref={actionsMenuRef}>
                        <button
                          type="button"
                          onClick={() => setIsActionsMenuOpen((o) => !o)}
                          className="h-8 px-3 rounded-lg bg-[#0B2545] hover:bg-[#15365C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Actions ({selectedIds.length})</span>
                          <ChevronDown size={13} />
                        </button>
                        {isActionsMenuOpen && (
                          <div className="absolute right-0 mt-1.5 w-64 rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 z-30 text-xs">
                            {bulkActionsForActiveTab.map((act) => (
                              <button
                                key={act.id}
                                type="button"
                                onClick={act.onClick}
                                className="w-full px-3.5 py-2 text-left font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                              >
                                {act.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Triage Queue Table */}
                  <div className="flex-1 overflow-auto min-h-[380px] xl:min-h-0">
                    {paginatedRows.length === 0 ? (
                      <div className="h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                          <CheckCircle2 size={24} />
                        </div>
                        <p className="text-sm font-extrabold text-slate-900">
                          All caught up — 0 items in this queue
                        </p>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm">
                          All items for this view have been actioned and logged. Use Prototype
                          Controls at bottom-left to reset or simulate new arrivals.
                        </p>
                      </div>
                    ) : (
                      <table className="w-full text-left border-collapse text-xs">
                        <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 z-10">
                          <tr>
                            <th className="py-2.5 pl-4 pr-2 w-10">
                              <input
                                type="checkbox"
                                checked={allPageSelected}
                                ref={(el) => {
                                  if (el) el.indeterminate = somePageSelected;
                                }}
                                onChange={toggleSelectAllOnPage}
                                aria-label="Select all rows on current page"
                                className="w-4 h-4 rounded border-slate-300 text-[#0B2545] focus:ring-[#0B2545] cursor-pointer"
                              />
                            </th>
                            <th className="py-2.5 px-2">Resident &amp; Booking</th>
                            <th className="py-2.5 px-2">Property &amp; Bed</th>
                            <th className="py-2.5 px-2">Key Date / Context</th>
                            <th className="py-2.5 pl-2 pr-4 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {paginatedRows.map((res) => {
                            const isChecked = selectedIds.includes(res.id);
                            return (
                              <tr
                                key={res.id}
                                onClick={() => setSelectedResidentId(res.id)}
                                className={`transition-colors cursor-pointer ${
                                  isChecked ? 'bg-[#0B2545]/[0.04]' : 'hover:bg-slate-50/90'
                                }`}
                              >
                                <td
                                  className="py-2.5 pl-4 pr-2"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => toggleSelectRow(res.id)}
                                    aria-label={`Select ${res.name}`}
                                    className="w-4 h-4 rounded border-slate-300 text-[#0B2545] focus:ring-[#0B2545] cursor-pointer"
                                  />
                                </td>
                                <td className="py-2.5 px-2">
                                  <p className="font-bold text-slate-900 text-xs">{res.name}</p>
                                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                                    {res.bookingId} • {res.city === 'Sydney' ? 'SYD' : 'BNE'}
                                  </p>
                                </td>
                                <td className="py-2.5 px-2">
                                  <p className="font-semibold text-slate-800">
                                    {res.propertyAddress}
                                  </p>
                                  <p className="text-[11px] text-slate-500 mt-0.5">
                                    {res.roomLabel} • {res.bedSlot}
                                  </p>
                                </td>
                                <td className="py-2.5 px-2 max-w-[230px]">
                                  {res.status === 'Urgent Exception' &&
                                  !isTaskFullyCompleted(res.status, res.completedTags) ? (
                                    <p className="font-semibold text-red-700 line-clamp-2">
                                      {res.urgentReason}
                                    </p>
                                  ) : res.status === 'Moving Out' ? (
                                    <p className="font-semibold text-slate-700 tabular-nums">
                                      Move-Out: <span className="text-slate-900">{res.moveOut}</span>
                                    </p>
                                  ) : res.status === 'Pending Extension' ? (
                                    <p className="font-semibold text-slate-700 tabular-nums">
                                      Lease End: <span className="text-slate-900">{res.moveOut}</span>
                                    </p>
                                  ) : (
                                    <p className="font-semibold text-slate-700 tabular-nums">
                                      Arrival: <span className="text-slate-900">{res.moveIn}</span>
                                    </p>
                                  )}
                                </td>
                                <td className="py-2.5 pl-2 pr-4 text-right">
                                  <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                                    <StatusBadge
                                      status={res.status}
                                      completedTags={res.completedTags}
                                    />
                                    {activeTab === 'completed' && (
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          applyHandoffAction([res.id], {
                                            resetTags: true,
                                            actionSummary: 'Reverted task to To Do'
                                          });
                                        }}
                                        aria-label={`Undo completion for ${res.name}`}
                                        className="min-h-[32px] min-w-[52px] px-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#0B2545] hover:bg-slate-50 text-[11px] font-bold text-[#0B2545] transition-colors cursor-pointer"
                                      >
                                        Undo
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}
                  </div>

                  {/* Pagination Footer (WCAG 2.2 SC 2.5.8 32px minimum touch targets) */}
                  <div className="px-4 py-2.5 border-t border-slate-200 bg-slate-50/70 flex items-center justify-between text-xs text-slate-600 shrink-0">
                    <span className="tabular-nums">
                      Showing <strong>{showingStart}</strong>–<strong>{showingEnd}</strong> of{' '}
                      <strong>{activeTabRows.length}</strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        aria-label="Previous queue page"
                        className="min-h-[32px] min-w-[64px] px-3 rounded-lg bg-white border border-slate-200 font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed"
                      >
                        Prev
                      </button>
                      <span className="px-2 font-bold text-slate-800 tabular-nums">
                        Page {safePage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        aria-label="Next queue page"
                        className="min-h-[32px] min-w-[64px] px-3 rounded-lg bg-white border border-slate-200 font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </section>

                {/* RIGHT COLUMN: WORKLOAD PLANNER CALENDAR (5 cols on xl, full width on iPad/tablet) */}
                <section
                  aria-label="Workload Planner Calendar"
                  className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col xl:min-h-0 overflow-hidden"
                >
                  {/* Calendar Header */}
                  <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleCalendarPrev}
                        aria-label="Previous period"
                        className="w-7 h-7 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <span className="text-xs font-extrabold text-slate-900 px-1.5">
                        {currentMonth.label}
                      </span>
                      <button
                        type="button"
                        onClick={handleCalendarNext}
                        aria-label="Next period"
                        className="w-7 h-7 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold whitespace-nowrap">
                        In
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold whitespace-nowrap">
                        Out
                      </span>
                      <button
                        type="button"
                        onClick={handleCalendarToday}
                        className="h-7 px-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 font-bold text-slate-700 cursor-pointer whitespace-nowrap"
                      >
                        Today
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCalendarMode((m) => (m === '2week' ? 'month' : '2week'))
                        }
                        className="h-7 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 cursor-pointer whitespace-nowrap"
                      >
                        {calendarMode === '2week' ? 'Month' : '2-Wk'}
                      </button>
                    </div>
                  </div>

                  {/* 7-Day Grid (Tablet-Safe Non-Wrapping Cells) */}
                  <div className="p-3 border-b border-slate-200 shrink-0">
                    {calendarMode === '2week' ? (
                      <div className="grid grid-cols-7 gap-1.5">
                        {twoWeekDays.map(({ day, weekday }) => {
                          const ev = getEventsForDate(currentMonth.key, day);
                          const isSelected =
                            selectedDate.monthKey === currentMonth.key &&
                            selectedDate.day === day;
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() =>
                                setSelectedDate({ monthKey: currentMonth.key, day })
                              }
                              className={`min-h-[78px] p-1.5 rounded-xl border flex flex-col items-center justify-between transition-all cursor-pointer overflow-hidden ${
                                isSelected
                                  ? 'bg-[#0B2545] border-[#0B2545] text-white shadow-xs'
                                  : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                              }`}
                            >
                              <div className="text-[10px] font-bold leading-none whitespace-nowrap">
                                <span className={isSelected ? 'text-blue-200' : 'text-slate-400'}>
                                  {weekday}{' '}
                                </span>
                                <span>{day}</span>
                              </div>

                              <div className="w-full flex flex-col items-center gap-1 mt-1">
                                {ev.ins.length > 0 && (
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold leading-none whitespace-nowrap tabular-nums ${
                                      isSelected
                                        ? 'bg-emerald-500/25 text-emerald-200'
                                        : 'bg-emerald-50 text-emerald-800'
                                    }`}
                                  >
                                    +{ev.ins.length} In
                                  </span>
                                )}
                                {ev.outs.length > 0 && (
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold leading-none whitespace-nowrap tabular-nums ${
                                      isSelected
                                        ? 'bg-amber-500/25 text-amber-200'
                                        : 'bg-amber-50 text-amber-800'
                                    }`}
                                  >
                                    -{ev.outs.length} Out
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400">
                          {WEEKDAYS.map((w) => (
                            <span key={w}>{w}</span>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                          {monthCells.map((day, i) => {
                            if (!day) return <div key={`empty-${i}`} className="h-11" />;
                            const ev = getEventsForDate(currentMonth.key, day);
                            const isSelected =
                              selectedDate.monthKey === currentMonth.key &&
                              selectedDate.day === day;
                            return (
                              <button
                                key={day}
                                type="button"
                                onClick={() =>
                                  setSelectedDate({ monthKey: currentMonth.key, day })
                                }
                                className={`h-11 rounded-lg border flex flex-col items-center justify-center text-[11px] font-bold cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#0B2545] border-[#0B2545] text-white'
                                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                                }`}
                              >
                                <span>{day}</span>
                                {ev.total > 0 && (
                                  <span
                                    className={`text-[9px] font-extrabold whitespace-nowrap tabular-nums ${
                                      isSelected ? 'text-amber-300' : 'text-[#0B2545]'
                                    }`}
                                  >
                                    {ev.total} moves
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Selected Day Manifest */}
                  <div className="flex-1 flex flex-col xl:min-h-0 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 shrink-0">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xs font-extrabold text-slate-900">
                            {String(selectedDate.day).padStart(2, '0')}{' '}
                            {
                              MONTH_META.find((m) => m.key === selectedDate.monthKey)?.short
                            }{' '}
                            2026 Manifest
                          </h3>
                          {selectedDayEvents.total >= 10 && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                              Peak Turnover ({selectedDayEvents.total})
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                          {selectedDayEvents.ins.length} Move-Ins •{' '}
                          {selectedDayEvents.outs.length} Move-Outs
                        </p>
                      </div>

                      <div className="flex items-center gap-1 text-[11px]">
                        {[
                          { id: 'ALL', label: `All (${selectedDayEvents.combined.length})` },
                          { id: 'IN', label: `In (${selectedDayEvents.ins.length})` },
                          { id: 'OUT', label: `Out (${selectedDayEvents.outs.length})` }
                        ].map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setManifestFilter(f.id)}
                            className={`h-7 px-2.5 rounded-lg font-bold transition-colors cursor-pointer whitespace-nowrap ${
                              manifestFilter === f.id
                                ? 'bg-[#0B2545] text-white'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
                      {paginatedManifest.length === 0 ? (
                        <div className="py-10 text-center text-xs text-slate-500">
                          No scheduled move-ins or move-outs on this date.
                        </div>
                      ) : (
                        paginatedManifest.map((item) => (
                          <div
                            key={`${item.id}-${item.turnoverType}`}
                            onClick={() => setSelectedResidentId(item.id)}
                            className="p-2.5 rounded-xl border border-slate-200 hover:border-[#0B2545]/40 bg-white flex items-center justify-between gap-2.5 cursor-pointer transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-7 h-7 rounded-lg text-[10px] font-extrabold flex items-center justify-center shrink-0 ${
                                  item.turnoverType === 'IN'
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                                }`}
                              >
                                {item.turnoverType}
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-900 truncate">
                                  {item.name}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate">
                                  {item.propertyAddress} • {item.bedSlot}
                                </p>
                              </div>
                            </div>
                            <StatusBadge
                              status={item.status}
                              completedTags={item.completedTags}
                            />
                          </div>
                        ))
                      )}
                    </div>

                    {manifestTotalPages > 1 && (
                      <div className="pt-2.5 mt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 shrink-0">
                        <span className="tabular-nums">
                          Page {safeManifestPage} of {manifestTotalPages}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={safeManifestPage <= 1}
                            onClick={() => setManifestPage((p) => Math.max(1, p - 1))}
                            aria-label="Previous manifest page"
                            className="min-h-[32px] min-w-[56px] px-2.5 rounded-lg border border-slate-200 font-semibold disabled:opacity-40 hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed"
                          >
                            Prev
                          </button>
                          <button
                            type="button"
                            disabled={safeManifestPage >= manifestTotalPages}
                            onClick={() =>
                              setManifestPage((p) => Math.min(manifestTotalPages, p + 1))
                            }
                            aria-label="Next manifest page"
                            className="min-h-[32px] min-w-[56px] px-2.5 rounded-lg border border-slate-200 font-semibold disabled:opacity-40 hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed"
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            ) : (
              /* ==============================================================
                 PROPERTIES VIEW (35 PROPERTIES + RETAIL-STYLE FILTER MODAL)
              ============================================================== */
              <section
                aria-label="Portfolio Properties List"
                className={`flex-1 xl:min-h-0 bg-white rounded-2xl border flex flex-col overflow-hidden transition-all ${
                  activeSpotlight?.target === 'properties-list'
                    ? 'border-[#0B2545] ring-4 ring-[#0B2545]/15 shadow-lg'
                    : 'border-slate-200 shadow-xs'
                }`}
              >
                {activeSpotlight?.target === 'properties-list' && (
                  <Day1SpotlightBanner
                    spotlight={activeSpotlight}
                    totalSteps={DAY1_SPOTLIGHTS.length}
                    onNext={() => goToDay1Spotlight(activeSpotlight.step + 1)}
                    onSkip={() => goToDay1Spotlight(null)}
                  />
                )}

                {activeSpotlight?.target === 'properties-filters' && (
                  <Day1SpotlightBanner
                    spotlight={activeSpotlight}
                    totalSteps={DAY1_SPOTLIGHTS.length}
                    onNext={() => goToDay1Spotlight(activeSpotlight.step + 1)}
                    onSkip={() => goToDay1Spotlight(null)}
                  />
                )}

                {/* Properties Toolbar */}
                <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">
                      Portfolio Occupancy &amp; Twin-Share Allocation
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      Showing <strong>{filteredProperties.length}</strong> of{' '}
                      <strong>{cityScopedProperties.length}</strong> properties •{' '}
                      <strong>{cityScopedBedTotals.vacant}</strong> vacant beds of{' '}
                      <strong>{cityScopedBedTotals.total}</strong> total
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {expandedPropIds.length >= 2 && (
                      <button
                        type="button"
                        onClick={() => setExpandedPropIds([])}
                        className="h-9 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                      >
                        Collapse All
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setIsPropFiltersOpen(true)}
                      className={`h-9 px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                        activeSpotlight?.target === 'properties-filters'
                          ? 'bg-[#0B2545] text-white border-[#0B2545] ring-4 ring-[#0B2545]/20'
                          : activePropFilterCount > 0
                          ? 'bg-[#0B2545] text-white border-[#0B2545]'
                          : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                      }`}
                    >
                      <SlidersHorizontal size={14} />
                      <span>
                        Filters{activePropFilterCount > 0 ? ` (${activePropFilterCount})` : ''}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Active Filter Chips Bar */}
                {activePropFilterCount > 0 && (
                  <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2 shrink-0 text-xs">
                    <span className="text-[11px] font-semibold text-slate-500">Active:</span>
                    {occupancyFilter !== 'ALL' && (
                      <button
                        type="button"
                        onClick={() => setOccupancyFilter('ALL')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-300 text-slate-800 font-semibold hover:bg-slate-100 cursor-pointer"
                      >
                        <span>
                          {occupancyFilter === 'VACANT' ? 'With Vacancies' : 'All Occupied'}
                        </span>
                        <X size={12} />
                      </button>
                    )}
                    {roomTypeFilter && (
                      <button
                        type="button"
                        onClick={() => setRoomTypeFilter(null)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-300 text-slate-800 font-semibold hover:bg-slate-100 cursor-pointer"
                      >
                        <span>{roomTypeFilterLabel}</span>
                        <X size={12} />
                      </button>
                    )}
                    {selectedSuburbs.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => handleToggleSuburb(sub)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-300 text-slate-800 font-semibold hover:bg-slate-100 cursor-pointer"
                      >
                        <span>{sub}</span>
                        <X size={12} />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={handleResetPropFilters}
                      className="text-xs font-bold text-[#0B2545] hover:underline ml-1 cursor-pointer"
                    >
                      Clear all
                    </button>
                  </div>
                )}

                {/* Properties Accordion List */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
                  {filteredProperties.length === 0 ? (
                    <div className="py-16 text-center space-y-3">
                      <p className="text-sm font-extrabold text-slate-900">
                        No properties match your current filter selection
                      </p>
                      <p className="text-xs text-slate-500">
                        Try clearing one or more occupancy, single-room, or suburb filters.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetPropFilters}
                        className="h-9 px-4 rounded-xl bg-[#0B2545] text-white text-xs font-bold cursor-pointer"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    filteredProperties.map((prop) => {
                      const isExpanded = expandedPropIds.includes(prop.id);
                      const isHighlighted = highlightedPropertyId === prop.id;
                      const totalBeds = prop.rooms.reduce((acc, rm) => acc + rm.slots.length, 0);
                      const occupiedBeds = prop.rooms.reduce(
                        (acc, rm) => acc + rm.slots.filter((s) => s.residentId).length,
                        0
                      );
                      const vacantBeds = totalBeds - occupiedBeds;

                      return (
                        <div
                          key={prop.id}
                          className={`rounded-2xl border bg-white overflow-hidden transition-all ${
                            isHighlighted
                              ? 'border-[#0B2545] ring-4 ring-[#0B2545]/15'
                              : 'border-slate-200'
                          }`}
                        >
                          {/* Clean Collapsed Accordion Header (Only occupancy pill, NO redundant X/Y Beds Occupied text) */}
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedPropIds((prev) =>
                                prev.includes(prop.id)
                                  ? prev.filter((id) => id !== prop.id)
                                  : [...prev, prop.id]
                              )
                            }
                            className="w-full px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors text-left cursor-pointer"
                          >
                            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                              <span className="px-2 py-0.5 rounded bg-[#0B2545] text-white text-[10px] font-extrabold tracking-wider">
                                {prop.city === 'Sydney' ? 'SYD' : 'BNE'}
                              </span>
                              <span className="text-sm font-extrabold text-slate-900">
                                {prop.address}, {prop.suburb}
                              </span>
                              <span className="text-xs text-slate-500">
                                • {prop.rooms.length} Rooms • PM: {prop.propertyManager}
                              </span>
                            </div>

                            <div className="flex items-center gap-2.5 shrink-0">
                              {vacantBeds > 0 ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold tabular-nums">
                                  {vacantBeds} Vacant
                                </span>
                              ) : (
                                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[11px] font-semibold">
                                  Full
                                </span>
                              )}
                              <ChevronDown
                                size={16}
                                className={`text-slate-400 transition-transform ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </div>
                          </button>

                          {/* Expanded Room & Bed Matrix */}
                          {isExpanded && (
                            <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/50 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                              {prop.rooms.map((rm) => (
                                <div
                                  key={rm.roomLabel}
                                  className="rounded-xl bg-white border border-slate-200 p-3 space-y-2.5"
                                >
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="font-extrabold text-slate-900">
                                      {rm.roomLabel}
                                    </span>
                                    <span className="text-[11px] font-semibold text-slate-500">
                                      {rm.genderRule}
                                    </span>
                                  </div>

                                  <div className="space-y-2">
                                    {rm.slots.map((slot) => {
                                      const res = slot.residentId
                                        ? residents.find((r) => r.id === slot.residentId)
                                        : null;
                                      return res ? (
                                        <div
                                          key={slot.bedSlot}
                                          onClick={() => setSelectedResidentId(res.id)}
                                          className="p-2.5 rounded-lg border border-slate-200 hover:border-[#0B2545]/40 bg-white flex items-center justify-between gap-2 cursor-pointer transition-colors"
                                        >
                                          <div className="min-w-0">
                                            <p className="text-xs font-bold text-slate-900 truncate">
                                              {res.name}
                                            </p>
                                            <p className="text-[11px] text-slate-500 font-mono">
                                              {slot.bedSlot} • {res.bookingId}
                                            </p>
                                          </div>
                                          <StatusBadge
                                            status={res.status}
                                            completedTags={res.completedTags}
                                            context="property"
                                          />
                                        </div>
                                      ) : (
                                        <div
                                          key={slot.bedSlot}
                                          className="p-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 flex items-center justify-between gap-2"
                                        >
                                          <span className="text-xs font-semibold text-slate-500">
                                            {slot.bedSlot} • Vacant
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setGatePreset(null);
                                              setIsGateOpen(true);
                                            }}
                                            className="h-7 px-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#0B2545] text-[11px] font-bold text-[#0B2545] cursor-pointer"
                                          >
                                            + Import via Booking ID
                                          </button>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </section>
            )}
          </main>

          {/* ================================================================
              5A. UPDATE PROFILE MODAL
          ================================================================ */}
          {isProfileModalOpen && (
            <UpdateProfileModal
              user={activeUser}
              onSave={handleSaveProfile}
              onClose={() => setIsProfileModalOpen(false)}
            />
          )}

          {/* ================================================================
              5B. RETAIL-STYLE PROPERTIES FILTER MODAL
          ================================================================ */}
          {isPropFiltersOpen && (
            <div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px] z-50 flex items-center justify-center p-4"
              onClick={() => setIsPropFiltersOpen(false)}
            >
              <div
                ref={propFilterDialogRef}
                tabIndex={-1}
                role="dialog"
                aria-modal="true"
                aria-labelledby="prop-filter-dialog-title"
                onClick={(e) => e.stopPropagation()}
                className="max-w-2xl w-full max-h-[85vh] rounded-2xl bg-white shadow-2xl border border-slate-200 flex flex-col overflow-hidden focus:outline-none"
              >
                <div className="px-6 pt-5 pb-1 flex items-center justify-between shrink-0">
                  <h2 id="prop-filter-dialog-title" className="text-base font-bold text-slate-900">
                    Filter Properties
                  </h2>
                  <button
                    type="button"
                    onClick={() => setIsPropFiltersOpen(false)}
                    aria-label="Close filters"
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="px-6 py-4 overflow-y-auto flex-1 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-2 mb-3.5">
                      Occupancy
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      <FilterCheckPill
                        label="All Properties"
                        selected={occupancyFilter === 'ALL'}
                        onClick={() => setOccupancyFilter('ALL')}
                      />
                      <FilterCheckPill
                        label="With Vacancies"
                        selected={occupancyFilter === 'VACANT'}
                        onClick={() =>
                          setOccupancyFilter((prev) => (prev === 'VACANT' ? 'ALL' : 'VACANT'))
                        }
                      />
                      <FilterCheckPill
                        label="All Occupied"
                        selected={occupancyFilter === 'OCCUPIED'}
                        onClick={() =>
                          setOccupancyFilter((prev) => (prev === 'OCCUPIED' ? 'ALL' : 'OCCUPIED'))
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-2 mb-3.5">
                      Room Type — Single Room &lt;10% Hot Commodity
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      <FilterCheckPill
                        label="With Single Rooms (<10%)"
                        selected={roomTypeFilter === 'ANY_SINGLE'}
                        onClick={() =>
                          setRoomTypeFilter((prev) => (prev === 'ANY_SINGLE' ? null : 'ANY_SINGLE'))
                        }
                      />
                      <FilterCheckPill
                        label="Vacant Single Rooms"
                        selected={roomTypeFilter === 'VACANT_SINGLE'}
                        onClick={() =>
                          setRoomTypeFilter((prev) =>
                            prev === 'VACANT_SINGLE' ? null : 'VACANT_SINGLE'
                          )
                        }
                      />
                      <FilterCheckPill
                        label="Single Rooms Freeing Up"
                        selected={roomTypeFilter === 'FREEING_SINGLE'}
                        onClick={() =>
                          setRoomTypeFilter((prev) =>
                            prev === 'FREEING_SINGLE' ? null : 'FREEING_SINGLE'
                          )
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3.5">
                      <h3 className="text-sm font-semibold text-slate-900">Suburbs</h3>
                      {selectedSuburbs.length > 0 && (
                        <span className="text-xs font-semibold text-[#0B2545] tabular-nums">
                          {selectedSuburbs.length} selected
                        </span>
                      )}
                    </div>

                    <div className="space-y-4">
                      {suburbGroups.map((group) => (
                        <div key={group.city} className="space-y-2.5">
                          {cityScope === 'ALL' && (
                            <p className="text-xs font-semibold text-slate-500">{group.city}</p>
                          )}
                          <div className="flex flex-wrap gap-2.5">
                            {group.items.map(({ suburb, count }) => (
                              <FilterCheckPill
                                key={suburb}
                                label={`${suburb} (${count})`}
                                selected={selectedSuburbs.includes(suburb)}
                                onClick={() => handleToggleSuburb(suburb)}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between bg-white rounded-b-2xl shrink-0">
                  <button
                    type="button"
                    onClick={handleResetPropFilters}
                    disabled={activePropFilterCount === 0}
                    className={`text-sm font-medium transition-colors ${
                      activePropFilterCount > 0
                        ? 'text-[#0B2545] hover:underline cursor-pointer'
                        : 'text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Reset filters
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPropFiltersOpen(false)}
                    className="rounded-full bg-[#0B2545] hover:bg-[#15365C] text-white px-6 py-2.5 text-sm font-medium transition-colors cursor-pointer tabular-nums"
                  >
                    Show {filteredProperties.length}{' '}
                    {filteredProperties.length === 1 ? 'Property' : 'Properties'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              5C. 2-STEP STRICT DUAL-KEY AGENT PORTAL IMPORT GATE MODAL
          ================================================================ */}
          {isGateOpen && (
            <ValidationGateModal
              agentPortalBookings={APPROVED_BOOKINGS_FOR_GATE}
              importedBookingIds={importedBookingIds}
              gatePreset={gatePreset}
              onCommit={handleCommitGate}
              onClose={() => setIsGateOpen(false)}
            />
          )}

          {/* ================================================================
              5D. CONTEXT-DRIVEN RESIDENT INSPECTOR SLIDE-OVER DRAWER
          ================================================================ */}
          {selectedResident && (
            <ResidentInspectorDrawer
              resident={selectedResident}
              allResidents={residents}
              properties={properties}
              onClose={() => setSelectedResidentId(null)}
              onSelectResident={(id) => setSelectedResidentId(id)}
              onExecuteHandoff={(opts) => applyHandoffAction([selectedResident.id], opts)}
              onInitiateWorkflow={(nextStatus, actionLabel) =>
                handleInitiateWorkflow(selectedResident.id, nextStatus, actionLabel)
              }
              onUpdateField={handleInlineFieldUpdate}
              onRevertDiff={handleRevertDiff}
            />
          )}
        </>
      )}

      {/* ====================================================================
          6. 5-SECOND UNDO TOAST
      ==================================================================== */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 bg-[#0B2545] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 max-w-md"
        >
          <CheckCircle2 size={17} className="text-emerald-400 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">{toast.title}</p>
            <p className="text-[11px] text-blue-200 truncate">{toast.subtitle}</p>
          </div>
          {toast.undoFn && (
            <button
              type="button"
              onClick={toast.undoFn}
              className="h-7 px-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer shrink-0"
            >
              Undo
            </button>
          )}
        </div>
      )}

      {/* ====================================================================
          7. DARK FLOATING PROTOTYPE CONTROLS (v3.15)
      ==================================================================== */}
      <div className="fixed bottom-5 left-5 z-50">
        {isControlsOpen ? (
          <div className="w-80 max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0F172A] text-slate-100 shadow-2xl border border-slate-800 p-4 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
              <span className="text-xs font-bold tracking-tight text-white">
                Prototype Controls (v3.15)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleResetAllScenarios(true)}
                  className="h-7 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                  title="Reset all scenarios to default state"
                >
                  <RefreshCw size={11} />
                  <span>Reset All</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsControlsOpen(false)}
                  aria-label="Close Prototype Controls"
                  className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Section 1: Account & Role Sign-In */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-400">
                1. Account &amp; Role Sign-In
              </p>
              <div className="space-y-1.5">
                {[
                  {
                    id: 'account-ops',
                    accountId: 'ops',
                    label: 'Operations Manager (ops.lead)'
                  },
                  {
                    id: 'account-relations',
                    accountId: 'relations',
                    label: 'Resident Relations Manager (rr.coord)'
                  },
                  {
                    id: 'account-gm',
                    accountId: 'gm',
                    label: 'General Manager (gm.exec)'
                  }
                ].map((acct) => (
                  <button
                    key={acct.id}
                    type="button"
                    onClick={() => handleSelectAccountPreset(acct.accountId)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      activePreset === acct.id
                        ? 'bg-[#0D9488] text-white'
                        : 'bg-[#1E293B] hover:bg-slate-700 text-slate-200'
                    }`}
                  >
                    {acct.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleLogOut}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    !isAuthenticated || activePreset === 'logged-out'
                      ? 'bg-[#D97706] text-white'
                      : 'bg-[#1E293B] hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  View Log Out / Sign-In Screen
                </button>
              </div>
            </div>

            {/* Section 2: Guided Tour & Import Scenarios */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-400">
                2. Guided Tour &amp; Import Scenarios
              </p>
              <div className="space-y-1.5">
                {[
                  {
                    id: 'tour',
                    label: 'Launch 4-Stop Guided Tour',
                    action: handleStartDirectSpotlightTour
                  },
                  {
                    id: 'import-valid',
                    label: 'Open Agent Import Gate (Valid)',
                    action: () =>
                      launchImportScenario({
                        bookingNumber: 'BK-90488',
                        lastName: 'Patel',
                        presetKey: 'import-valid'
                      })
                  },
                  {
                    id: 'import-mismatch',
                    label: 'Agent Import Gate (Passport Mismatch)',
                    action: () =>
                      launchImportScenario({
                        bookingNumber: 'BK-90412',
                        lastName: 'Chen',
                        presetKey: 'import-mismatch'
                      })
                  },
                  {
                    id: 'import-timeout',
                    label: 'Simulate Agent Portal 504 Timeout',
                    action: () =>
                      launchImportScenario({
                        bookingNumber: 'BK-90519',
                        lastName: 'Al-Mansoor',
                        simulateTimeout: true,
                        presetKey: 'import-timeout'
                      })
                  }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      activePreset === item.id
                        ? 'bg-[#D97706] text-white'
                        : 'bg-[#1E293B] hover:bg-slate-700 text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Section 3: Operational State Presets */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-400">
                3. Operational State Presets
              </p>
              <div className="space-y-1.5">
                {[
                  {
                    id: 'ai',
                    label: 'AI Query Demo',
                    action: handlePresetAiDemo
                  },
                  {
                    id: 'empty',
                    label: 'Zero-Inbox Empty Queue',
                    action: handlePresetEmptyQueue
                  },
                  {
                    id: 'default',
                    label: 'Reset All to Default',
                    action: () => handleResetAllScenarios(true)
                  }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      activePreset === item.id
                        ? 'bg-[#0D9488] text-white'
                        : 'bg-[#1E293B] hover:bg-slate-700 text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Live Exception Trigger */}
            <div className="pt-2.5 border-t border-slate-800">
              <button
                type="button"
                onClick={handleSimulateFlightAlert}
                className="w-full py-2.5 px-3 rounded-xl bg-[#BE123C] hover:bg-[#9F1239] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Simulate Flight Delay / Sync Alert
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsControlsOpen(true)}
            className="h-9 px-3.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white border border-slate-700 shadow-lg text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <SlidersHorizontal size={13} className="text-[#F38F27]" />
            <span>Prototype Controls (v3.15)</span>
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 6. DIRECT 4-STOP GUIDED SPOTLIGHT BANNER (ONE CRISP SENTENCE, ZERO MODAL)
// ============================================================================
function Day1SpotlightBanner({ spotlight, totalSteps, onNext, onSkip }) {
  const isLast = spotlight.step === totalSteps;
  return (
    <div className="bg-[#0B2545] text-white px-5 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3 border-b border-white/15">
      <div className="flex flex-wrap items-center gap-2.5 min-w-0">
        <span className="px-2 py-0.5 rounded-full bg-[#F38F27] text-[#0B2545] text-[10px] font-extrabold uppercase tracking-wider shrink-0">
          {spotlight.step} / {totalSteps}
        </span>
        <span className="text-xs font-extrabold text-white shrink-0">{spotlight.title}:</span>
        <span className="text-xs text-blue-100">{spotlight.body}</span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onSkip}
          className="h-7 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-blue-100 cursor-pointer"
        >
          Skip
        </button>
        <button
          type="button"
          onClick={onNext}
          className="h-7 px-3 rounded-lg bg-white text-[#0B2545] hover:bg-blue-50 text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
        >
          <span>{isLast ? 'Finish' : 'Next'}</span>
          {!isLast && <ArrowRight size={12} />}
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 7. EXECUTIVE SIGN-IN LANDING PAGE (SHOWN ON LOG OUT)
// ============================================================================
function LoginLandingPage({ initialUsername, initialPassword, onSignIn }) {
  const [username, setUsername] = useState(initialUsername || '');
  const [password, setPassword] = useState(initialPassword || '');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const signInButtonRef = useRef(null);

  useEffect(() => {
    setUsername(initialUsername || '');
    setPassword(initialPassword || '');
    setErrorMsg('');
    if (initialUsername && initialPassword && signInButtonRef.current) {
      window.requestAnimationFrame(() => {
        signInButtonRef.current?.focus();
      });
    }
  }, [initialUsername, initialPassword]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please enter both your username and password to sign in.');
      return;
    }
    setErrorMsg('');
    onSignIn(username);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between p-6">
      <div className="flex items-center justify-between max-w-5xl w-full mx-auto pt-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0B2545] text-white flex items-center justify-center shrink-0">
            <Building2 size={17} className="text-[#F38F27]" />
          </div>
          <span className="font-extrabold text-[15px] tracking-tight text-[#0B2545]">
            NEXUS RLM
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-500">
          Sydney &amp; Brisbane Portfolio Operations
        </span>
      </div>

      <main className="max-w-md w-full mx-auto my-auto py-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-8 space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#0B2545] text-white flex items-center justify-center mx-auto shadow-xs">
              <Building2 size={24} className="text-[#F38F27]" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight pt-1">
              Sign in to Nexus RLM
            </h1>
            <p className="text-xs text-slate-500">
              Student Accommodation Operations Platform
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-red-800"
            >
              <AlertTriangle size={15} className="text-red-700 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label
                htmlFor="nexus-login-username"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
              >
                Username
              </label>
              <div className="relative">
                <User
                  size={15}
                  className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="nexus-login-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="Enter your staff username"
                  className="w-full h-10 pl-10 pr-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0B2545] focus:outline-none text-sm font-medium text-slate-900 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="nexus-login-password"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={15}
                  className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="nexus-login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="Enter your password"
                  className="w-full h-10 pl-10 pr-10 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0B2545] focus:outline-none text-sm text-slate-900 placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#0B2545] focus:ring-[#0B2545]"
                />
                <span>Remember this device</span>
              </label>
              <span className="text-[11px] font-semibold text-slate-400">
                SSO &amp; Audit Protected
              </span>
            </div>

            <button
              ref={signInButtonRef}
              type="submit"
              className="w-full h-10 rounded-xl bg-[#0B2545] hover:bg-[#15365C] focus:ring-4 focus:ring-[#0B2545]/25 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <span>Sign In</span>
              <ArrowRight size={15} />
            </button>
          </form>
        </div>
      </main>

      <footer className="text-center text-[11px] text-slate-400 pb-2">
        Nexus RLM • Residential Lifecycle Management • Audit-Logged Workspace
      </footer>
    </div>
  );
}

// ============================================================================
// 8. UPDATE PROFILE MODAL
// ============================================================================
function UpdateProfileModal({ user, onSave, onClose }) {
  const [displayName, setDisplayName] = useState(user.displayName);
  const [email, setEmail] = useState(user.email);
  const [defaultLocation, setDefaultLocation] = useState(user.defaultLocation || 'ALL');
  const dialogRef = useRef(null);
  useAccessibleDialog(true, dialogRef);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ displayName, email, defaultLocation });
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px] z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-profile-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden focus:outline-none"
      >
        <div className="bg-[#0B2545] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 id="update-profile-title" className="text-sm font-extrabold">
              Update Account Profile
            </h2>
            <p className="text-[11px] text-blue-200">
              {user.roleTitle} • @{user.username}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="space-y-1.5">
            <label
              htmlFor="profile-display-name"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
            >
              Display Name
            </label>
            <input
              id="profile-display-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0B2545] focus:outline-none text-sm font-semibold text-slate-900"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-email"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
            >
              Work Email
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0B2545] focus:outline-none text-sm text-slate-900"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-default-location"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
            >
              Default Portfolio Location Filter
            </label>
            <select
              id="profile-default-location"
              value={defaultLocation}
              onChange={(e) => setDefaultLocation(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0B2545] focus:outline-none text-sm font-semibold text-slate-900"
            >
              <option value="ALL">All 35 Properties (Sydney &amp; Brisbane)</option>
              <option value="Sydney">Sydney Portfolio (15 Properties)</option>
              <option value="Brisbane">Brisbane Portfolio (20 Properties)</option>
            </select>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-5 rounded-lg bg-[#0B2545] hover:bg-[#15365C] text-white text-xs font-bold cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 9. 2-STEP STRICT DUAL-KEY AGENT PORTAL IMPORT & PASSPORT VALIDATION GATE
// ============================================================================
function ValidationGateModal({
  agentPortalBookings,
  importedBookingIds,
  gatePreset,
  onCommit,
  onClose
}) {
  const [step, setStep] = useState(1); // 1 = Dual-Key Lookup | 2 = Side-by-Side Validation Gate
  const [bookingNumberInput, setBookingNumberInput] = useState('');
  const [lastNameInput, setLastNameInput] = useState('');
  const [lookupError, setLookupError] = useState(null);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [bioVerified, setBioVerified] = useState(false);
  const dialogRef = useRef(null);
  useAccessibleDialog(true, dialogRef);

  useEffect(() => {
    if (!gatePreset) {
      setStep(1);
      setBookingNumberInput('');
      setLastNameInput('');
      setLookupError(null);
      setSelectedCandidate(null);
      setBioVerified(false);
      return;
    }

    setStep(1);
    setBookingNumberInput(gatePreset.bookingNumber || '');
    setLastNameInput(gatePreset.lastName || '');
    setBioVerified(false);

    if (gatePreset.simulateTimeout) {
      setSelectedCandidate(null);
      setLookupError({
        type: 'timeout',
        message:
          '504 Gateway Timeout: WordPress Agent Portal API did not respond within 5,000ms. No partial record was imported.'
      });
      return;
    }

    const bNorm = (gatePreset.bookingNumber || '').trim().toUpperCase();
    const lNorm = (gatePreset.lastName || '').trim().toLowerCase();
    const match = agentPortalBookings.find(
      (b) =>
        b.bookingId.toUpperCase() === bNorm &&
        b.portalRaw.familyName.toLowerCase() === lNorm
    );

    if (!match) {
      setSelectedCandidate(null);
      setLookupError({
        type: 'mismatch',
        message:
          'No exact match found. Both the Booking Number and Last Name must match the Agent Portal record.'
      });
    } else {
      setLookupError(null);
      setSelectedCandidate(match);
    }
  }, [gatePreset, agentPortalBookings]);

  const executeLookup = (forceSuccessOnRetry = false) => {
    const bNorm = bookingNumberInput.trim().toUpperCase();
    const lNorm = lastNameInput.trim().toLowerCase();

    if (!bNorm || !lNorm) {
      setLookupError({
        type: 'mismatch',
        message: 'Both Booking Number and Last Name are required for strict dual-key lookup.'
      });
      return;
    }

    setIsLookingUp(true);
    setLookupError(null);

    setTimeout(() => {
      setIsLookingUp(false);
      if (gatePreset?.simulateTimeout && !forceSuccessOnRetry) {
        setLookupError({
          type: 'timeout',
          message:
            '504 Gateway Timeout: WordPress Agent Portal API did not respond within 5,000ms. No partial record was imported.'
        });
        return;
      }

      const match = agentPortalBookings.find(
        (b) =>
          b.bookingId.toUpperCase() === bNorm &&
          b.portalRaw.familyName.toLowerCase() === lNorm
      );

      if (!match) {
        setLookupError({
          type: 'mismatch',
          message:
            'No exact match found. Both the Booking Number and Last Name must match the Agent Portal record.'
        });
        return;
      }

      if (importedBookingIds.includes(match.bookingId)) {
        setLookupError({
          type: 'mismatch',
          message: `${match.bookingId} has already been verified and allocated in Nexus Core.`
        });
        return;
      }

      setSelectedCandidate(match);
      setBioVerified(false);
      setStep(2);
    }, 260);
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/55 backdrop-blur-[1px] z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col border border-slate-200 shadow-2xl overflow-hidden focus:outline-none"
      >
        <div className="bg-[#0B2545] text-white px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white/15 text-[10px] font-bold uppercase tracking-wider">
                Agent Portal Bridge
              </span>
              <span className="text-xs text-blue-200">Step {step} of 2</span>
            </div>
            <h2 id="gate-modal-title" className="text-base font-extrabold mt-1">
              {step === 1
                ? 'Strict Dual-Key Booking Lookup'
                : `Passport & Twin-Share Validation Gate (${selectedCandidate?.bookingId})`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Import Modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {step === 1 ? (
          <div className="p-6 overflow-y-auto flex-1 space-y-5 text-xs">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5">
              <Info size={16} className="text-[#0B2545] shrink-0 mt-0.5" />
              <p className="text-slate-700 leading-relaxed">
                To prevent cross-student allocation errors, Nexus requires an{' '}
                <strong>exact 2-key match</strong> (Booking Number + Family Name) against
                Director-approved records in the <strong>Agent Portal</strong>.
              </p>
            </div>

            {/* Quick-Fill Scenario Chips for Guided Testing */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold text-slate-400">Sample portal keys:</span>
              {[
                { id: 'BK-90488', surname: 'Patel', label: 'BK-90488 • Patel (Clean)' },
                { id: 'BK-90412', surname: 'Chen', label: 'BK-90412 • Chen (Passport Alert)' },
                { id: 'BK-90519', surname: 'Al-Mansoor', label: 'BK-90519 • Al-Mansoor' }
              ].map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => {
                    setBookingNumberInput(sample.id);
                    setLastNameInput(sample.surname);
                    setLookupError(null);
                  }}
                  className="h-7 px-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold text-slate-700 cursor-pointer"
                >
                  {sample.label}
                </button>
              ))}
            </div>

            {lookupError && (
              <div
                role="alert"
                className={`rounded-xl border p-4 space-y-3 ${
                  lookupError.type === 'timeout'
                    ? 'bg-amber-50 border-amber-300 text-amber-950'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    size={16}
                    className={`shrink-0 mt-0.5 ${
                      lookupError.type === 'timeout' ? 'text-amber-700' : 'text-red-700'
                    }`}
                  />
                  <div className="space-y-1">
                    <p className="font-extrabold">
                      {lookupError.type === 'timeout'
                        ? 'Agent Portal Connection Timed Out'
                        : 'Strict Dual-Key Match Failed'}
                    </p>
                    <p className="leading-relaxed">{lookupError.message}</p>
                  </div>
                </div>
                {lookupError.type === 'timeout' && (
                  <button
                    type="button"
                    onClick={() => executeLookup(true)}
                    className="h-8 px-3.5 rounded-lg bg-[#0B2545] hover:bg-[#15365C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw size={13} />
                    <span>Retry Lookup</span>
                  </button>
                )}
              </div>
            )}

            <form
              id="dual-key-lookup-form"
              onSubmit={(e) => {
                e.preventDefault();
                executeLookup(false);
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="gate-booking-id"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
                >
                  Booking Number
                </label>
                <input
                  id="gate-booking-id"
                  type="text"
                  value={bookingNumberInput}
                  onChange={(e) => {
                    setBookingNumberInput(e.target.value);
                    setLookupError(null);
                  }}
                  placeholder="e.g. BK-90488"
                  className="w-full h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0B2545] focus:outline-none text-sm font-mono font-bold text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="gate-last-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
                >
                  Student Family Name (Surname)
                </label>
                <input
                  id="gate-last-name"
                  type="text"
                  value={lastNameInput}
                  onChange={(e) => {
                    setLastNameInput(e.target.value);
                    setLookupError(null);
                  }}
                  placeholder="Exact surname on portal booking"
                  className="w-full h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0B2545] focus:outline-none text-sm font-semibold text-slate-900"
                />
              </div>
            </form>
          </div>
        ) : (
          selectedCandidate && (
            <div className="p-6 overflow-y-auto flex-1 space-y-5 text-xs">
              {selectedCandidate.mismatchFields.length > 0 ? (
                <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 flex items-start gap-2.5 text-amber-950">
                  <AlertTriangle size={16} className="text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold">
                      Discrepancies Detected Between Agent Portal Form &amp; Passport MRZ
                    </p>
                    <p className="mt-0.5">
                      Agency submission contains a spelling typo (
                      <strong>{selectedCandidate.portalRaw.fullName}</strong>) and sex mismatch (
                      <strong>{selectedCandidate.portalRaw.gender}</strong> vs Female-Only
                      twin-share lock). Confirming below commits the verified Passport Bio-Page
                      record.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center gap-2.5 text-emerald-900">
                  <CheckCircle2 size={16} className="text-emerald-700 shrink-0" />
                  <span className="font-bold">
                    Clean Exact Match — Portal submission matches Passport Bio-Page &amp; Room
                    Gender Lock.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    1. Raw Agent Portal Submission
                  </p>
                  <div className="space-y-1.5">
                    <p>
                      <span className="text-slate-500">Full Name:</span>{' '}
                      <strong
                        className={
                          selectedCandidate.mismatchFields.includes('familyName')
                            ? 'text-red-700 bg-red-100 px-1.5 py-0.5 rounded'
                            : 'text-slate-900'
                        }
                      >
                        {selectedCandidate.portalRaw.fullName}
                      </strong>
                    </p>
                    <p>
                      <span className="text-slate-500">Recorded Sex:</span>{' '}
                      <strong
                        className={
                          selectedCandidate.mismatchFields.includes('gender')
                            ? 'text-red-700 bg-red-100 px-1.5 py-0.5 rounded'
                            : 'text-slate-900'
                        }
                      >
                        {selectedCandidate.portalRaw.gender}
                      </strong>
                    </p>
                    <p>
                      <span className="text-slate-500">Passport No:</span>{' '}
                      <strong className="font-mono">
                        {selectedCandidate.portalRaw.passportNumber}
                      </strong>
                    </p>
                    <p>
                      <span className="text-slate-500">Agent:</span>{' '}
                      <span>{selectedCandidate.agentEmail}</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-[#0B2545] bg-white p-4 space-y-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B2545]">
                    2. Verified Passport Bio-Page (MRZ Source of Truth)
                  </p>
                  <div className="space-y-1.5">
                    <p>
                      <span className="text-slate-500">Verified Name:</span>{' '}
                      <strong className="text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">
                        {selectedCandidate.passportVerified.fullName}
                      </strong>
                    </p>
                    <p>
                      <span className="text-slate-500">Passport Sex:</span>{' '}
                      <strong className="text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">
                        {selectedCandidate.passportVerified.gender}
                      </strong>
                    </p>
                    <p>
                      <span className="text-slate-500">Target Placement:</span>{' '}
                      <strong>
                        {selectedCandidate.assignedProperty} • {selectedCandidate.assignedRoom} (
                        {selectedCandidate.assignedBed})
                      </strong>
                    </p>
                    <p className="font-mono text-[10px] text-slate-400 pt-1 truncate">
                      {selectedCandidate.passportVerified.mrzLine1}
                    </p>
                  </div>
                </div>
              </div>

              <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={bioVerified}
                  onChange={(e) => setBioVerified(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-[#0B2545] focus:ring-[#0B2545]"
                />
                <span className="font-semibold text-slate-800 leading-relaxed">
                  I confirm I have inspected the attached Passport Bio-Page and approve allocating{' '}
                  <strong>{selectedCandidate.passportVerified.fullName}</strong> into{' '}
                  <strong>
                    {selectedCandidate.assignedProperty} ({selectedCandidate.assignedRoom})
                  </strong>
                  .
                </span>
              </label>
            </div>
          )
        )}

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="h-9 px-4 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              ← Back to Lookup
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
          )}

          {step === 1 ? (
            <button
              type="submit"
              form="dual-key-lookup-form"
              disabled={isLookingUp}
              className="h-9 px-5 rounded-lg bg-[#0B2545] hover:bg-[#15365C] text-white text-xs font-bold inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <span>{isLookingUp ? 'Verifying Keys...' : 'Verify & Inspect Record'}</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              disabled={!bioVerified}
              onClick={() => onCommit(selectedCandidate)}
              className="h-9 px-5 rounded-lg bg-[#0B2545] hover:bg-[#15365C] text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Confirm Passport &amp; Allocate Bed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. CONTEXT-DRIVEN RESIDENT INSPECTOR SLIDE-OVER DRAWER
// ============================================================================
function ResidentInspectorDrawer({
  resident,
  allResidents,
  properties,
  onClose,
  onSelectResident,
  onExecuteHandoff,
  onInitiateWorkflow,
  onUpdateField,
  onRevertDiff
}) {
  const [editingField, setEditingField] = useState(null);
  const [draftValue, setDraftValue] = useState('');
  const dialogRef = useRef(null);
  useAccessibleDialog(true, dialogRef);

  useEffect(() => {
    setEditingField(null);
  }, [resident.id]);

  const roomContext = useMemo(() => {
    const prop = properties.find((p) => p.id === resident.propertyId);
    const room = prop?.rooms.find((rm) => rm.roomLabel === resident.roomLabel);
    const roommateSlot = room?.slots.find((s) => s.residentId !== resident.id);
    const roommate = roommateSlot?.residentId
      ? allResidents.find((r) => r.id === roommateSlot.residentId) || null
      : null;
    return { room, roommate };
  }, [properties, resident, allResidents]);

  const urgentContext = useMemo(
    () => (resident.status === 'Urgent Exception' ? getUrgentResolutionContext(resident) : null),
    [resident]
  );

  const completedTags = resident.completedTags || [];
  const isUrgentResolved =
    resident.status === 'Urgent Exception' &&
    isTaskFullyCompleted(resident.status, completedTags);

  const renderUrgentIcon = (type) => {
    if (type === 'lockbox') return <KeyRound size={15} className="shrink-0" />;
    if (type === 'passport') return <FileCheck2 size={15} className="shrink-0" />;
    if (type === 'duplicate') return <GitMerge size={15} className="shrink-0" />;
    if (type === 'transfer') return <Plane size={15} className="shrink-0" />;
    return <CheckCircle2 size={15} className="shrink-0" />;
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/35 z-50 flex justify-end"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inspector-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] bg-white h-full border-l border-slate-200 shadow-2xl flex flex-col focus:outline-none"
      >
        {/* Drawer Header */}
        <div className="bg-[#0B2545] text-white px-5 py-4 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] bg-white/15 px-2 py-0.5 rounded">
                  {resident.bookingId}
                </span>
                <span className="text-xs text-blue-200">
                  {resident.city} •{' '}
                  {resident.status === 'Ongoing' ? 'In Residence' : resident.status}
                </span>
              </div>
              <h2 id="inspector-title" className="text-lg font-bold mt-1">
                {resident.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inspector"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-blue-100">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={12} className="text-[#F38F27]" />
              Last edited by <strong className="text-white">{resident.lastEditedBy}</strong>
            </span>
            <span className="text-blue-200">{resident.lastEditedAt}</span>
          </div>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-5 text-xs">
          {/* 1. CONTEXT-DRIVEN ACTION CARD AT VERY TOP OF DRAWER */}
          {resident.status === 'Urgent Exception' && urgentContext ? (
            <div
              className={`rounded-2xl border-2 p-4 space-y-3 ${
                isUrgentResolved
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-red-50/80 border-red-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    size={16}
                    className={
                      isUrgentResolved ? 'text-emerald-700 shrink-0' : 'text-red-700 shrink-0'
                    }
                  />
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider ${
                      isUrgentResolved ? 'text-emerald-800' : 'text-red-800'
                    }`}
                  >
                    {isUrgentResolved ? 'Urgent Exception Resolved' : 'Why This Item Was Flagged'}
                  </span>
                </div>
                <StatusBadge status={resident.status} completedTags={completedTags} />
              </div>

              <p className="text-sm font-extrabold text-slate-900 leading-snug">
                {urgentContext.issueSummary}
              </p>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {urgentContext.detailHint}
              </p>

              {!isUrgentResolved ? (
                <button
                  type="button"
                  onClick={() =>
                    onExecuteHandoff({
                      addTag: 'Done',
                      actionSummary: urgentContext.actionLabel,
                      toastTitle: urgentContext.toastTitle,
                      toastSubtitle: urgentContext.toastSubtitle
                    })
                  }
                  className="w-full h-10 px-4 rounded-xl bg-[#0B2545] hover:bg-[#15365C] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  {renderUrgentIcon(urgentContext.actionType)}
                  <span>{urgentContext.actionLabel}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onExecuteHandoff({
                      resetTags: true,
                      actionSummary: 'Reopened Urgent Exception'
                    })
                  }
                  className="h-8 px-3 rounded-lg bg-white border border-slate-200 hover:border-[#0B2545] text-xs font-bold text-[#0B2545] cursor-pointer"
                >
                  Reopen Urgent Exception
                </button>
              )}
            </div>
          ) : resident.status === 'Ongoing' && completedTags.length === 0 ? (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <StatusBadge status={resident.status} completedTags={[]} />
                <span className="text-slate-600 font-medium">Settled In Residence</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() =>
                    onInitiateWorkflow('Pending Extension', 'Logged Extension Request')
                  }
                  className="h-8 px-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#0B2545] text-[11px] font-bold text-[#0B2545] transition-colors cursor-pointer"
                >
                  + Log Extension Request
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onInitiateWorkflow('Moving Out', 'Recorded Move-Out Notice')
                  }
                  className="h-8 px-2.5 rounded-lg bg-white border border-slate-200 hover:border-amber-600 text-[11px] font-bold text-amber-800 inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <LogOut size={11} />
                  <span>Record Move-Out Notice</span>
                </button>
              </div>
            </div>
          ) : (
            /* Additive Multi-Step Handoff Checklist for Moving Out / Pending Extension / Moving In */
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    {resident.status} Handoff Checklist
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 mt-0.5 tabular-nums">
                    {resident.status === 'Moving In'
                      ? `Scheduled Arrival: ${resident.moveIn}`
                      : resident.status === 'Pending Extension'
                      ? `Current Lease End: ${resident.moveOut}`
                      : `Scheduled Move-Out: ${resident.moveOut}`}
                  </p>
                </div>
                <StatusBadge status={resident.status} completedTags={completedTags} />
              </div>

              {resident.status === 'Moving Out' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    disabled={completedTags.includes('Email Sent')}
                    onClick={() =>
                      onExecuteHandoff({
                        addTag: 'Email Sent',
                        actionSummary: 'Sent Move-Out Instructions Email',
                        toastTitle: 'Move-Out Instructions Sent',
                        toastSubtitle: `Emailed ${resident.name}`
                      })
                    }
                    className={`h-9 px-3 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      completedTags.includes('Email Sent')
                        ? 'bg-sky-50 text-sky-800 border border-sky-200 cursor-default'
                        : 'bg-[#0B2545] hover:bg-[#15365C] text-white cursor-pointer'
                    }`}
                  >
                    {completedTags.includes('Email Sent') ? (
                      <>
                        <Check size={13} className="stroke-[3]" />
                        <span>Email Sent</span>
                      </>
                    ) : (
                      <>
                        <Mail size={13} />
                        <span>Send Move-Out Instructions</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={completedTags.includes('In Trello')}
                    onClick={() =>
                      onExecuteHandoff({
                        addTag: 'In Trello',
                        actionSummary: `Pushed Move-Out Card to Trello (${resident.trelloCardId})`,
                        toastTitle: 'Pushed to Trello',
                        toastSubtitle: `${resident.trelloCardId} synced`
                      })
                    }
                    className={`h-9 px-3 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      completedTags.includes('In Trello')
                        ? 'bg-indigo-50 text-indigo-800 border border-indigo-200 cursor-default'
                        : 'bg-white border border-slate-200 hover:border-[#0B2545] text-[#0B2545] cursor-pointer'
                    }`}
                  >
                    {completedTags.includes('In Trello') ? (
                      <>
                        <Check size={13} className="stroke-[3]" />
                        <span>In Trello</span>
                      </>
                    ) : (
                      <>
                        <Trello size={13} />
                        <span>Push to Trello</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {resident.status === 'Pending Extension' && (
                <div className="grid grid-cols-1 gap-2 pt-1">
                  <button
                    type="button"
                    disabled={completedTags.includes('Email Sent')}
                    onClick={() =>
                      onExecuteHandoff({
                        addTag: 'Email Sent',
                        actionSummary: 'Emailed Extension Confirmation',
                        toastTitle: 'Extension Confirmation Emailed',
                        toastSubtitle: `Sent to ${resident.name}`
                      })
                    }
                    className={`h-9 px-3 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      completedTags.includes('Email Sent')
                        ? 'bg-sky-50 text-sky-800 border border-sky-200 cursor-default'
                        : 'bg-[#0B2545] hover:bg-[#15365C] text-white cursor-pointer'
                    }`}
                  >
                    {completedTags.includes('Email Sent') ? (
                      <>
                        <Check size={13} className="stroke-[3]" />
                        <span>Email Sent</span>
                      </>
                    ) : (
                      <>
                        <Mail size={13} />
                        <span>Email Extension Confirmation</span>
                      </>
                    )}
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={completedTags.includes('Date Updated')}
                      onClick={() =>
                        onExecuteHandoff({
                          addTag: 'Date Updated',
                          extendLeaseDate: true,
                          actionSummary: 'Updated Extension Date (+6 Months)',
                          toastTitle: 'Extension Date Updated',
                          toastSubtitle: 'New lease date saved in Nexus'
                        })
                      }
                      className={`h-9 px-3 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                        completedTags.includes('Date Updated')
                          ? 'bg-teal-50 text-teal-800 border border-teal-200 cursor-default'
                          : 'bg-white border border-slate-200 hover:border-[#0B2545] text-[#0B2545] cursor-pointer'
                      }`}
                    >
                      {completedTags.includes('Date Updated') ? (
                        <>
                          <Check size={13} className="stroke-[3]" />
                          <span>Date Updated</span>
                        </>
                      ) : (
                        <>
                          <CalendarCheck2 size={13} />
                          <span>Update Extension Date</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={completedTags.includes('In Trello')}
                      onClick={() =>
                        onExecuteHandoff({
                          addTag: 'In Trello',
                          actionSummary: `Pushed Extension Card to Trello (${resident.trelloCardId})`,
                          toastTitle: 'Pushed to Trello',
                          toastSubtitle: `${resident.trelloCardId} synced`
                        })
                      }
                      className={`h-9 px-3 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                        completedTags.includes('In Trello')
                          ? 'bg-indigo-50 text-indigo-800 border border-indigo-200 cursor-default'
                          : 'bg-white border border-slate-200 hover:border-[#0B2545] text-slate-700 cursor-pointer'
                      }`}
                    >
                      {completedTags.includes('In Trello') ? (
                        <>
                          <Check size={13} className="stroke-[3]" />
                          <span>In Trello</span>
                        </>
                      ) : (
                        <>
                          <Trello size={13} />
                          <span>Push to Trello</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {resident.status === 'Moving In' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    disabled={completedTags.includes('Email Sent')}
                    onClick={() =>
                      onExecuteHandoff({
                        addTag: 'Email Sent',
                        actionSummary: 'Sent Student Welcome Pack Email',
                        toastTitle: 'Welcome Pack Email Sent',
                        toastSubtitle: `Sent to ${resident.name}`
                      })
                    }
                    className={`h-9 px-3 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      completedTags.includes('Email Sent')
                        ? 'bg-sky-50 text-sky-800 border border-sky-200 cursor-default'
                        : 'bg-[#0B2545] hover:bg-[#15365C] text-white cursor-pointer'
                    }`}
                  >
                    {completedTags.includes('Email Sent') ? (
                      <>
                        <Check size={13} className="stroke-[3]" />
                        <span>Email Sent</span>
                      </>
                    ) : (
                      <>
                        <Mail size={13} />
                        <span>Send Welcome Pack Email</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={completedTags.includes('In Trello')}
                    onClick={() =>
                      onExecuteHandoff({
                        addTag: 'In Trello',
                        actionSummary: `Pushed Arrival Card to Trello (${resident.trelloCardId})`,
                        toastTitle: 'Pushed to Trello',
                        toastSubtitle: `${resident.trelloCardId} synced`
                      })
                    }
                    className={`h-9 px-3 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      completedTags.includes('In Trello')
                        ? 'bg-indigo-50 text-indigo-800 border border-indigo-200 cursor-default'
                        : 'bg-white border border-slate-200 hover:border-[#0B2545] text-[#0B2545] cursor-pointer'
                    }`}
                  >
                    {completedTags.includes('In Trello') ? (
                      <>
                        <Check size={13} className="stroke-[3]" />
                        <span>In Trello</span>
                      </>
                    ) : (
                      <>
                        <Trello size={13} />
                        <span>Push to Trello</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {completedTags.length > 0 && (
                <div className="pt-2 border-t border-slate-200 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onExecuteHandoff({
                        resetTags: true,
                        actionSummary: 'Reverted handoff tags to To Do'
                      })
                    }
                    className="h-7 px-3 rounded-lg bg-white border border-slate-200 hover:border-[#0B2545] text-[11px] font-bold text-[#0B2545] cursor-pointer"
                  >
                    Reset Handoff Tags to To Do
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2. Property & Room Allocation */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
            <div className="flex items-center gap-2 font-extrabold text-slate-900">
              <MapPin size={14} className="text-[#0B2545]" />
              <span>Accommodation &amp; Twin-Share Context</span>
            </div>
            <p className="text-slate-700">
              <strong>
                {resident.propertyAddress}, {resident.suburb}
              </strong>{' '}
              • {resident.roomLabel} ({resident.bedSlot})
            </p>
            {roomContext.room && !roomContext.room.isSingle && (
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-slate-500">Twin-Share Neighbour:</span>
                {roomContext.roommate ? (
                  <button
                    type="button"
                    onClick={() => onSelectResident(roomContext.roommate.id)}
                    className="font-bold text-[#0B2545] hover:underline cursor-pointer"
                  >
                    {roomContext.roommate.name} ({roomContext.roommate.bookingId}) →
                  </button>
                ) : (
                  <span className="font-semibold text-emerald-700">Adjacent Bed Vacant</span>
                )}
              </div>
            )}
          </div>

          {/* 3. Editable Dates & Flight Telemetry */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-3">
            <p className="font-extrabold text-slate-900">Tenancy Dates &amp; Arrival Telemetry</p>

            {[
              { key: 'moveOut', label: 'Move-Out Date', value: resident.moveOut },
              { key: 'flightInfo', label: 'Flight Arrival ETA', value: resident.flightInfo }
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-100 last:border-b-0"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-slate-500">{item.label}</p>
                  {editingField === item.key ? (
                    <div className="flex items-center gap-1.5 mt-1">
                      <input
                        type="text"
                        value={draftValue}
                        onChange={(e) => setDraftValue(e.target.value)}
                        className="flex-1 h-7 px-2 rounded border border-[#0B2545] text-xs font-semibold"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateField(resident.id, item.label, item.key, draftValue);
                          setEditingField(null);
                        }}
                        className="h-7 px-2.5 rounded bg-[#0B2545] text-white text-[11px] font-bold cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <p className="font-bold text-slate-900 truncate">{item.value}</p>
                  )}
                </div>
                {editingField !== item.key && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingField(item.key);
                      setDraftValue(item.value);
                    }}
                    className="h-7 px-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    Edit
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* 4. Audit Diff Timeline */}
          <div className="space-y-2.5">
            <p className="font-extrabold text-slate-900">Audit Diff Timeline</p>
            <div className="space-y-2">
              {resident.history.map((diff) => (
                <div
                  key={diff.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-900">{diff.userName}</span>
                    <span className="text-slate-400">{diff.timestamp}</span>
                  </div>
                  <p className="text-slate-700 font-medium">{diff.actionSummary}</p>
                  <div className="flex items-center justify-between pt-1 text-[11px]">
                    <span className="text-slate-500">
                      {diff.beforeValue} →{' '}
                      <strong className="text-slate-800">{diff.afterValue}</strong>
                    </span>
                    {(diff.field === 'Move-Out Date' || diff.field === 'Flight Arrival ETA') && (
                      <button
                        type="button"
                        onClick={() => onRevertDiff(resident.id, diff)}
                        className="text-[#0B2545] font-bold hover:underline cursor-pointer"
                      >
                        Revert
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}