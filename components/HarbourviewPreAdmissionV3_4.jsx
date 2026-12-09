const { useState, useEffect, useRef } = React;

function HarbourviewPreAdmissionV3_4() {
  // Navigation & Demo Controller State
  const [activeSurface, setActiveSurface] = useState('rn'); // 'rn' | 'surgeon' | 'mobile'
  const [controlsOpen, setControlsOpen] = useState(false);
  const [scenario, setScenario] = useState('missing'); // 'default' | 'missing' | 'name_conflict' | 'completed'
  const [mobileStage, setMobileStage] = useState('intake'); // 'intake' | 'microcheck'
  const [mobileSubmitted, setMobileSubmitted] = useState(false);
  const [mobileSubmitTime, setMobileSubmitTime] = useState('');

  // Accordion & UI State
  const [openSection, setOpenSection] = useState(2); // 1 | 2 | 3 | 4 | null
  const [selectedTheatrePatient, setSelectedTheatrePatient] = useState(null);
  const [confirmedScopeIds, setConfirmedScopeIds] = useState({});
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  // Shared Patient Record State (Cross-Surface Synced)
  const [entitlement, setEntitlement] = useState('medicare'); // 'medicare' | 'dva'
  const [givenName, setGivenName] = useState('David');
  const [surname, setSurname] = useState('Vance');
  const [previousAka, setPreviousAka] = useState('');
  const [dob, setDob] = useState('1972-06-14');
  const [address, setAddress] = useState('42 Harbour St, North Sydney NSW 2060');
  const [medicareNumber, setMedicareNumber] = useState('0000 00000 0 / IRN 1 [Sample]');
  const [medicareExpiry, setMedicareExpiry] = useState('2028-09');
  const [gpReferralValid, setGpReferralValid] = useState(true);
  const [completedBy, setCompletedBy] = useState('Patient'); // 'Patient' | 'Carer / Family Member' | 'Legal Guardian / Person Responsible'

  // Section 2: Clinical History & Escort
  const [allergies, setAllergies] = useState('Nil Known Drug Allergies (PMS)');
  const [pendingAllergyDiff, setPendingAllergyDiff] = useState(null);
  const [medications, setMedications] = useState('Atorvastatin 20mg daily');
  const [anticoagulantHold, setAnticoagulantHold] = useState(false);
  const [cessationNotes, setCessationNotes] = useState('');
  const [stopBangScore, setStopBangScore] = useState('');
  const [escortName, setEscortName] = useState('');
  const [escortPhone, setEscortPhone] = useState('');

  // Section 3: Consent & APP Privacy
  const [partBSigned, setPartBSigned] = useState(false);
  const [appPrivacyConsent, setAppPrivacyConsent] = useState(true);
  const [mhrUploadConsent, setMhrUploadConsent] = useState(true);

  // Section 4: Billing, ECLIPSE & 2026 AoB
  const [eclipseStatus, setEclipseStatus] = useState('Verified'); // 'Verified' | 'Pending Billing Check'
  const [ifcSigned, setIfcSigned] = useState(false);
  const [aob2026Signed, setAob2026Signed] = useState(false);

  // T-1 Day Micro-check Alert State
  const [lateClinicalChange, setLateClinicalChange] = useState(false);
  const [lateChangeReason, setLateChangeReason] = useState('');

  // Refs for jump-bar scrolling
  const sec1Ref = useRef(null);
  const sec2Ref = useRef(null);
  const sec3Ref = useRef(null);
  const sec4Ref = useRef(null);

  const announce = (msg) => {
    setLiveAnnouncement('');
    setTimeout(() => setLiveAnnouncement(msg), 30);
  };

  // Keyboard Escape handler for drawers
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedTheatrePatient) setSelectedTheatrePatient(null);
        else if (controlsOpen) setControlsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedTheatrePatient, controlsOpen]);

  // Apply Scenario Presets
  const applyScenario = (preset) => {
    setScenario(preset);
    setMobileSubmitted(false);
    setLateClinicalChange(false);
    setLateChangeReason('');

    if (preset === 'default') {
      setEntitlement('medicare');
      setGivenName('David');
      setSurname('Vance');
      setPreviousAka('');
      setMedicareNumber('0000 00000 0 / IRN 1 [Sample]');
      setCompletedBy('Patient');
      setAllergies('Nil Known Drug Allergies (PMS)');
      setPendingAllergyDiff(null);
      setMedications('Atorvastatin 20mg daily');
      setAnticoagulantHold(false);
      setCessationNotes('');
      setStopBangScore('');
      setEscortName('');
      setEscortPhone('');
      setPartBSigned(false);
      setEclipseStatus('Verified');
      setIfcSigned(false);
      setAob2026Signed(false);
      setOpenSection(1);
      announce('Loaded Default Fresh PMS Pull preset.');
    } else if (preset === 'missing') {
      setEntitlement('medicare');
      setGivenName('David');
      setSurname('Vance');
      setPreviousAka('');
      setMedicareNumber('0000 00000 0 / IRN 1 [Sample]');
      setCompletedBy('Patient');
      setAllergies('Nil Known Drug Allergies (PMS)');
      setPendingAllergyDiff(null);
      setMedications('Atorvastatin 20mg daily');
      setAnticoagulantHold(false);
      setCessationNotes('');
      setStopBangScore('');
      setEscortName('');
      setEscortPhone('');
      setPartBSigned(true);
      setEclipseStatus('Verified');
      setIfcSigned(true);
      setAob2026Signed(true);
      setOpenSection(2);
      announce('Loaded Missing Required Fields preset. Section 2 expanded.');
    } else if (preset === 'name_conflict') {
      setEntitlement('medicare');
      setGivenName('Sarah');
      setSurname('Mitchell');
      setPreviousAka('Jenkins');
      setMedicareNumber('0000 11111 2 / IRN 2 [Sample]');
      setCompletedBy('Patient');
      setAllergies('Penicillin (Rash) — PMS');
      setPendingAllergyDiff('Iodine Contrast (Hives) — Added by Patient');
      setMedications('Apixaban 5mg twice daily');
      setAnticoagulantHold(true);
      setCessationNotes('Cardiologist Dr. Patel advised last dose 48h prior (Tue 08:00 AM).');
      setStopBangScore('Low Risk (1/8)');
      setEscortName('Liam Mitchell');
      setEscortPhone('0400 000 123 [Sample]');
      setPartBSigned(true);
      setEclipseStatus('Pending Billing Check');
      setIfcSigned(true);
      setAob2026Signed(true);
      setOpenSection(1);
      announce('Loaded Outdated Name Conflict preset with Maiden Name AKA Jenkins.');
    } else if (preset === 'completed') {
      setEntitlement('medicare');
      setGivenName('David');
      setSurname('Vance');
      setPreviousAka('');
      setMedicareNumber('0000 00000 0 / IRN 1 [Sample]');
      setCompletedBy('Patient');
      setAllergies('Nil Known Drug Allergies');
      setPendingAllergyDiff(null);
      setMedications('Atorvastatin 20mg daily');
      setAnticoagulantHold(false);
      setCessationNotes('');
      setStopBangScore('Low Risk (1/8)');
      setEscortName('Claire Vance');
      setEscortPhone('0400 000 987 [Sample]');
      setPartBSigned(true);
      setEclipseStatus('Verified');
      setIfcSigned(true);
      setAob2026Signed(true);
      setOpenSection(null);
      announce('Loaded Completed Theatre Ready state.');
    }
  };

  // Handle Surname Edit & Maiden-to-Married Name Detection (FR-11)
  const handleSurnameChange = (val) => {
    const baseline = scenario === 'name_conflict' ? 'Jenkins' : 'Vance';
    if (val.trim() && val.trim().toLowerCase() !== baseline.toLowerCase() && !previousAka) {
      setPreviousAka(baseline);
      announce(`Legal surname updated. Retained ${baseline} as Previous/Maiden Name AKA.`);
    }
    setSurname(val);
  };

  // Computed Pillar Readiness States
  const isCarerLocked = completedBy === 'Carer / Family Member';
  const sec1Ready = Boolean(givenName.trim() && surname.trim() && dob && gpReferralValid);
  const sec2Ready = Boolean(
    stopBangScore &&
    escortName.trim() &&
    escortPhone.trim() &&
    !pendingAllergyDiff &&
    (!anticoagulantHold || cessationNotes.trim()) &&
    !lateClinicalChange
  );
  const sec3Ready = Boolean((partBSigned || isCarerLocked) && appPrivacyConsent);
  const sec4Ready = Boolean(
    (entitlement === 'dva' || eclipseStatus === 'Verified') &&
    ifcSigned &&
    aob2026Signed
  );

  const overallReady = sec1Ready && sec2Ready && sec3Ready && sec4Ready && !isCarerLocked && !lateClinicalChange;

  const getOverallStatusBadge = () => {
    if (lateClinicalChange) return { label: 'LATE CHANGE', cls: 'bg-rose-100 text-rose-900 border-rose-300' };
    if (anticoagulantHold || pendingAllergyDiff) return { label: 'TRIAGE HOLD', cls: 'bg-amber-100 text-amber-900 border-amber-300' };
    if (isCarerLocked) return { label: 'WARD SIGN-OFF', cls: 'bg-sky-100 text-sky-900 border-sky-300' };
    if (overallReady) return { label: 'THEATRE READY', cls: 'bg-emerald-100 text-emerald-900 border-emerald-300' };
    return { label: 'IN PROGRESS', cls: 'bg-amber-100 text-amber-900 border-amber-300' };
  };

  const jumpToSection = (secNum, ref) => {
    setOpenSection(secNum);
    announce(`Expanded Section ${secNum}.`);
    setTimeout(() => {
      ref?.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const handleMobileSubmit = (e) => {
    e.preventDefault();
    const now = new Date();
    const formatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMobileSubmitted(true);
    setMobileSubmitTime(`Today at ${formatted}`);
    announce('Mobile Pre-Admission submitted and synced to Harbourview RN Triage Queue.');
  };

  // Surgeon Theatre List Dataset (Row 1 reflects live synced state!)
  const primaryStatus = getOverallStatusBadge();
  const theatreList = [
    {
      id: 'BK-4082',
      time: '08:30 AM',
      name: `${givenName} ${surname}`,
      aka: previousAka,
      dob: dob.split('-').reverse().join('/'),
      mrn: 'HV-88412',
      entitlementLabel: entitlement === 'dva' ? 'DVA Gold Card' : 'Medicare + Bupa',
      procedure: 'Left Knee Arthroscopy (MBS 49561)',
      laterality: 'LEFT KNEE',
      clinicalSummary: lateClinicalChange
        ? `T-1d Alert: ${lateChangeReason || 'New medication reported'}`
        : pendingAllergyDiff
        ? 'Pending Allergy Diff Review'
        : anticoagulantHold
        ? 'Apixaban Cessation Logged'
        : !sec2Ready
        ? 'Clinical / Escort Fields Incomplete'
        : 'Clinically Cleared',
      billingSummary:
        entitlement === 'dva'
          ? 'DVA Direct Claim ($0 Gap) • AoB Signed'
          : ifcSigned && aob2026Signed
          ? 'IFC ($250 Gap) & 2026 AoB Signed'
          : 'Financial Sign-Off Needed',
      statusBadge: primaryStatus,
      allergies,
      medications,
      cessationNotes: cessationNotes || 'No anticoagulants reported.',
      consentDetail: isCarerLocked
        ? 'Part A Locked by Dr. Thorne • Part B Locked for Day-0 Patient Ward Signature (Carer Proxy)'
        : partBSigned
        ? 'Part A & Part B Electronically Executed'
        : 'Part A Locked • Awaiting Part B Signature',
    },
    {
      id: 'BK-4084',
      time: '10:30 AM',
      name: 'Eleanor Brooks',
      aka: '',
      dob: '09/11/1964',
      mrn: 'HV-77219',
      entitlementLabel: 'Medicare + HCF',
      procedure: 'Right Rotator Cuff Repair (MBS 48906)',
      laterality: 'RIGHT SHOULDER',
      clinicalSummary: 'Clinically Cleared',
      billingSummary: 'IFC ($250 Gap) & 2026 AoB Signed',
      statusBadge: { label: 'THEATRE READY', cls: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
      allergies: 'Nil Known Drug Allergies',
      medications: 'Ramipril 5mg morning',
      cessationNotes: 'Nil anticoagulants.',
      consentDetail: 'Part A & Part B Electronically Executed',
    },
    {
      id: 'BK-4085',
      time: '12:15 PM',
      name: "Kenneth O'Sullivan",
      aka: '',
      dob: '03/02/1951',
      mrn: 'HV-65108',
      entitlementLabel: 'DVA Gold Card',
      procedure: 'Left Carpal Tunnel Release (MBS 39331)',
      laterality: 'LEFT WRIST',
      clinicalSummary: 'Carer Proxy Complete',
      billingSummary: 'DVA Direct Claim ($0 Gap) • AoB Signed',
      statusBadge: { label: 'WARD SIGN-OFF', cls: 'bg-sky-100 text-sky-900 border-sky-300' },
      allergies: 'Latex Sensitivity (Non-anaphylactic)',
      medications: 'Metformin 500mg',
      cessationNotes: 'Nil anticoagulants.',
      consentDetail: 'Part A Locked • Part B Awaiting Patient Ward Signature on Arrival',
    },
    {
      id: 'BK-4086',
      time: '02:00 PM',
      name: 'Mei-Ling Zhou',
      aka: 'Chen',
      dob: '19/08/1978',
      mrn: 'HV-81904',
      entitlementLabel: 'Medicare + Medibank',
      procedure: 'Right Hallux Valgus Correction (MBS 49821)',
      laterality: 'RIGHT FOOT',
      clinicalSummary: 'Clinically Cleared (AKA Linked)',
      billingSummary: 'IFC ($500 Gap) & 2026 AoB Signed',
      statusBadge: { label: 'THEATRE READY', cls: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
      allergies: 'Nil Known Drug Allergies',
      medications: 'Nil regular medications',
      cessationNotes: 'Nil anticoagulants.',
      consentDetail: 'Part A & Part B Electronically Executed',
    },
  ];

  // Inline SVG Icons (Zero external dependency risk)
  const CheckIcon = () => (
    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
  const AlertIcon = () => (
    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
  );
  const LockIcon = () => (
    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  );
  const ChevronIcon = ({ open }) => (
    <svg
      className={`w-5 h-5 text-slate-600 transition-transform duration-150 shrink-0 ${open ? 'rotate-180' : ''}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );

  const inputClass =
    'w-full max-w-full box-border min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] focus-visible:border-[#0F4C5C]';
  const selectClass = `${inputClass} h-[44px] appearance-none pr-9 bg-no-repeat`;
  const selectChevronStyle = {
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")",
    backgroundPosition: 'right 0.75rem center',
    backgroundSize: '1rem 1rem',
  };
  const dateInputClass = `${inputClass} block min-w-0 h-[44px] appearance-none text-left`;
  const dateInputStyle = {
    WebkitAppearance: 'none',
    appearance: 'none',
    minWidth: 0,
    maxWidth: '100%',
    width: '100%',
  };
  const labelClass = 'block text-xs font-semibold text-slate-800 mb-1';

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-24">
      {/* Skip Link for Keyboard Accessibility (WCAG 2.4.1) */}
      <a
        href="#main-workspace"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0F4C5C] focus:text-white focus:rounded-lg focus:font-semibold"
      >
        Skip to main clinical workspace
      </a>

      {/* ARIA Live Region for Screen Readers (WCAG 4.1.3) */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Top Clinical Institution Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0F4C5C] text-white flex items-center justify-center font-bold text-base shrink-0">
              H
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-slate-900 text-sm sm:text-base">
                  Harbourview Specialist &amp; Day Surgery
                </span>
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700 border border-slate-300">
                  Gentu PMS &amp; ECLIPSE Connected
                </span>
              </div>
            </div>
          </div>

          {/* Strict RBAC Role Pill (No Cross-Role Leak!) */}
          <div className="flex items-center gap-2">
            {activeSurface === 'rn' && (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-900 border border-teal-300">
                <span className="w-2 h-2 rounded-full bg-teal-700" />
                Chloe Nguyen &bull; Senior Intake RN
              </span>
            )}
            {activeSurface === 'surgeon' && (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-900 border border-slate-300">
                <span className="w-2 h-2 rounded-full bg-[#0F4C5C]" />
                Dr. Marcus Thorne &bull; Orthopaedic VMO
              </span>
            )}
            {activeSurface === 'mobile' && (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-900 border border-indigo-300">
                Patient SMS Magic-Link Preview (390px)
              </span>
            )}
          </div>
        </div>
      </header>

      <main id="main-workspace" className="max-w-6xl mx-auto px-4 pt-5">
        {/* =====================================================================
            SURFACE 2A: CHLOE NGUYEN (INTAKE RN) UNIFIED WORKSPACE
        ===================================================================== */}
        {activeSurface === 'rn' && (
          <div className="space-y-4">
            {/* Patient Context & Live Sync Banner */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-lg font-bold text-slate-900">
                      {givenName} {surname}
                    </h1>
                    {previousAka && (
                      <span className="px-2 py-0.5 text-xs font-bold rounded bg-amber-100 text-amber-900 border border-amber-300 whitespace-nowrap">
                        AKA: {previousAka}
                      </span>
                    )}
                    <span
                      className={`px-2.5 py-0.5 text-xs font-bold rounded-full border whitespace-nowrap ${
                        entitlement === 'dva'
                          ? 'bg-amber-100 text-amber-900 border-amber-300'
                          : 'bg-slate-100 text-slate-800 border-slate-300'
                      }`}
                    >
                      {entitlement === 'dva' ? 'DVA Gold Card' : 'Medicare + Private Health'}
                    </span>
                    {mobileSubmitted && (
                      <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                        Synced from Patient Mobile ({mobileSubmitTime})
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-700 mt-1">
                    DOB: {dob.split('-').reverse().join('/')} &bull; MRN: HV-88412 &bull; Procedure:{' '}
                    <strong>Left Knee Arthroscopy (MBS 49561)</strong> &bull; Theatre: Thu 17 Dec 2026 (08:30 AM)
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap ${
                      getOverallStatusBadge().cls
                    }`}
                  >
                    {overallReady ? <CheckIcon /> : <AlertIcon />}
                    {getOverallStatusBadge().label}
                  </span>
                </div>
              </div>

              {/* T-1 Day 24h Micro-Check Escalation Alert */}
              {lateClinicalChange && (
                <div
                  role="alert"
                  className="mt-3 p-3 rounded-lg bg-rose-50 border border-rose-300 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2 text-rose-950 text-xs">
                    <AlertIcon />
                    <div>
                      <p className="font-bold">T-1 Day 24h Micro-Check Alert — Late Clinical Change Reported</p>
                      <p className="mt-0.5">
                        Patient replied &ldquo;Yes&rdquo;: <strong>{lateChangeReason || 'Started new medication yesterday'}</strong>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLateClinicalChange(false);
                      announce('Late clinical change reviewed and cleared by RN.');
                    }}
                    className="min-h-[44px] px-3 py-1.5 rounded-lg bg-rose-800 hover:bg-rose-900 text-white text-xs font-semibold"
                  >
                    Mark Reviewed &amp; Clear Hold
                  </button>
                </div>
              )}

              {/* Compact 44px Interactive Readiness Jump-Bar (FR-09) */}
              <nav aria-label="Pre-Admission Readiness Jump-Bar" className="mt-4 pt-3 border-t border-slate-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => jumpToSection(1, sec1Ref)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg border text-left text-xs font-semibold flex items-center justify-between transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
                      sec1Ready
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
                        : 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100'
                    }`}
                  >
                    <span>1. Identity: {entitlement === 'dva' ? 'DVA Gold' : sec1Ready ? 'Verified' : 'Check Needed'}</span>
                    {sec1Ready ? <CheckIcon /> : <AlertIcon />}
                  </button>

                  <button
                    type="button"
                    onClick={() => jumpToSection(2, sec2Ref)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg border text-left text-xs font-semibold flex items-center justify-between transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
                      sec2Ready
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
                        : 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100'
                    }`}
                  >
                    <span>
                      2. Clinical:{' '}
                      {pendingAllergyDiff
                        ? 'Diff Queue'
                        : anticoagulantHold && !cessationNotes.trim()
                        ? 'Triage Hold'
                        : sec2Ready
                        ? 'Cleared'
                        : 'Fields Missing'}
                    </span>
                    {sec2Ready ? <CheckIcon /> : <AlertIcon />}
                  </button>

                  <button
                    type="button"
                    onClick={() => jumpToSection(3, sec3Ref)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg border text-left text-xs font-semibold flex items-center justify-between transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
                      isCarerLocked
                        ? 'bg-sky-50 border-sky-300 text-sky-950 hover:bg-sky-100'
                        : sec3Ready
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
                        : 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100'
                    }`}
                  >
                    <span>
                      3. Consent:{' '}
                      {isCarerLocked ? 'Part B Locked' : sec3Ready ? 'Part A & B Signed' : 'Awaiting Part B'}
                    </span>
                    {sec3Ready && !isCarerLocked ? <CheckIcon /> : <LockIcon />}
                  </button>

                  <button
                    type="button"
                    onClick={() => jumpToSection(4, sec4Ref)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg border text-left text-xs font-semibold flex items-center justify-between transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
                      sec4Ready
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
                        : 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100'
                    }`}
                  >
                    <span>
                      4. Billing:{' '}
                      {entitlement === 'dva' && sec4Ready
                        ? 'DVA $0 Gap'
                        : sec4Ready
                        ? 'IFC & AoB Signed'
                        : 'Action Needed'}
                    </span>
                    {sec4Ready ? <CheckIcon /> : <AlertIcon />}
                  </button>
                </div>
              </nav>
            </div>

            {/* =================================================================
                PROGRESSIVE ACCORDION 1: IDENTITY, MEDICARE/DVA & PROXY
            ================================================================= */}
            <section ref={sec1Ref} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <h2>
                <button
                  type="button"
                  id="acc-btn-1"
                  aria-expanded={openSection === 1}
                  aria-controls="acc-panel-1"
                  onClick={() => setOpenSection(openSection === 1 ? null : 1)}
                  className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F4C5C]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">
                        1. Identity, Medicare/DVA Entitlement &amp; Proxy Governance
                      </span>
                      <span
                        className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${
                          sec1Ready
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                            : 'bg-amber-100 text-amber-900 border-amber-300'
                        }`}
                      >
                        {sec1Ready ? 'Verified' : 'Incomplete'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {givenName} {surname} {previousAka ? `(AKA ${previousAka})` : ''} &bull; {medicareNumber} &bull; Completed by: {completedBy}
                    </p>
                  </div>
                  <ChevronIcon open={openSection === 1} />
                </button>
              </h2>

              {openSection === 1 && (
                <div
                  id="acc-panel-1"
                  role="region"
                  aria-labelledby="acc-btn-1"
                  className="px-5 pb-5 pt-3 border-t border-slate-200 space-y-4"
                >
                  {/* Entitlement Selector */}
                  <div>
                    <span className={labelClass}>Health Entitlement Pathway</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEntitlement('medicare');
                          setMedicareNumber('0000 00000 0 / IRN 1 [Sample]');
                          announce('Switched to Medicare plus Private Health Fund.');
                        }}
                        className={`min-h-[44px] px-4 py-2 rounded-lg border text-left text-xs font-bold transition ${
                          entitlement === 'medicare'
                            ? 'bg-teal-50 border-[#0F4C5C] text-[#0F4C5C] ring-1 ring-[#0F4C5C]'
                            : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        Medicare + Private Health Fund
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEntitlement('dva');
                          setMedicareNumber('DVA-GOLD-000000 [Sample]');
                          announce('Switched to DVA Gold Card zero-gap direct claim.');
                        }}
                        className={`min-h-[44px] px-4 py-2 rounded-lg border text-left text-xs font-bold transition ${
                          entitlement === 'dva'
                            ? 'bg-amber-50 border-amber-700 text-amber-950 ring-1 ring-amber-700'
                            : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        DVA Gold Card ($0 No-Gap Direct Claim)
                      </button>
                    </div>
                  </div>

                  {/* NSQHS Maiden-to-Married Name Mismatch Banner (FR-11) */}
                  {previousAka && (
                    <div className="p-3 rounded-lg bg-amber-50 border border-amber-300 text-xs text-amber-950 flex items-start gap-2.5">
                      <AlertIcon />
                      <div>
                        <p className="font-bold">NSQHS 3-Point ID &amp; Medicare Surname Update Detected</p>
                        <p className="mt-0.5">
                          Legal surname changed from <strong>{previousAka}</strong> to <strong>{surname}</strong>. Retained{' '}
                          <strong>{previousAka}</strong> in <em>Previous / Maiden Name (AKA)</em> so existing 12-month GP referrals stay linked while verifying updated Medicare card details.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Patient Demographics Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="min-w-0">
                      <label htmlFor="rn-given-name" className={labelClass}>
                        Legal Given Name <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="rn-given-name"
                        type="text"
                        required
                        aria-required="true"
                        value={givenName}
                        onChange={(e) => setGivenName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="rn-surname" className={labelClass}>
                        Current Legal Surname <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="rn-surname"
                        type="text"
                        required
                        aria-required="true"
                        value={surname}
                        onChange={(e) => handleSurnameChange(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="rn-aka" className={labelClass}>
                        Previous / Maiden Name (AKA)
                      </label>
                      <input
                        id="rn-aka"
                        type="text"
                        placeholder="Auto-retained if surname changed"
                        value={previousAka}
                        onChange={(e) => setPreviousAka(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="min-w-0 overflow-hidden">
                      <label htmlFor="rn-dob" className={labelClass}>
                        Date of Birth <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="rn-dob"
                        type="date"
                        required
                        aria-required="true"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className={dateInputClass}
                        style={dateInputStyle}
                      />
                    </div>
                    <div className="min-w-0 overflow-hidden">
                      <label htmlFor="rn-medicare" className={labelClass}>
                        {entitlement === 'dva' ? 'DVA File Number [Sample]' : 'Medicare Number & IRN [Sample]'}
                      </label>
                      <input
                        id="rn-medicare"
                        type="text"
                        value={medicareNumber}
                        onChange={(e) => setMedicareNumber(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="min-w-0 overflow-hidden">
                      <label htmlFor="rn-expiry" className={labelClass}>
                        Card Expiry Date
                      </label>
                      <input
                        id="rn-expiry"
                        type="month"
                        value={medicareExpiry}
                        onChange={(e) => setMedicareExpiry(e.target.value)}
                        className={dateInputClass}
                        style={dateInputStyle}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="min-w-0">
                      <label htmlFor="rn-address" className={labelClass}>
                        Residential Address (NSQHS 3rd Identifier)
                      </label>
                      <input
                        id="rn-address"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="rn-completed-by" className={labelClass}>
                        Form Completed By (Proxy Governance)
                      </label>
                      <select
                        id="rn-completed-by"
                        value={completedBy}
                        onChange={(e) => {
                          setCompletedBy(e.target.value);
                          announce(`Completed by set to ${e.target.value}.`);
                        }}
                        className={selectClass}
                        style={selectChevronStyle}
                      >
                        <option value="Patient">Patient (Self)</option>
                        <option value="Carer / Family Member">Carer / Family Member (Locks Part B Consent)</option>
                        <option value="Legal Guardian / Person Responsible">Legal Guardian / Person Responsible</option>
                      </select>
                    </div>
                  </div>

                  {/* Referring GP & 12-Month Referral Gate */}
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs">
                      <span className="font-bold text-slate-900">Referring GP: Dr. Priya Nair (Harbour Medical)</span>
                      <span className="ml-2 px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-medium">
                        Synced from PMS
                      </span>
                      <p className="text-slate-600 mt-0.5">12-month referral valid until 14 Aug 2027 (Covers theatre date).</p>
                    </div>
                    <label className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold text-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={gpReferralValid}
                        onChange={(e) => setGpReferralValid(e.target.checked)}
                        className="w-4 h-4 accent-[#0F4C5C]"
                      />
                      12-Month GP Referral Verified
                    </label>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenSection(2);
                        announce('Section 1 saved and validated. Moving to Section 2.');
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3945] text-white text-xs font-bold transition"
                    >
                      Save &amp; Validate Section 1
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* =================================================================
                PROGRESSIVE ACCORDION 2: CLINICAL HISTORY, DIFF QUEUE & ESCORT
            ================================================================= */}
            <section ref={sec2Ref} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <h2>
                <button
                  type="button"
                  id="acc-btn-2"
                  aria-expanded={openSection === 2}
                  aria-controls="acc-panel-2"
                  onClick={() => setOpenSection(openSection === 2 ? null : 2)}
                  className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F4C5C]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">
                        2. Clinical Screening, PMS Sync Diff &amp; Day-Surgery Escort
                      </span>
                      <span
                        className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${
                          sec2Ready
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                            : 'bg-amber-100 text-amber-900 border-amber-300'
                        }`}
                      >
                        {sec2Ready ? 'Clinically Cleared' : 'Action / Fields Required'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Allergies: {allergies} &bull; Escort: {escortName ? `${escortName} (${escortPhone})` : 'Missing Required Escort'}
                    </p>
                  </div>
                  <ChevronIcon open={openSection === 2} />
                </button>
              </h2>

              {openSection === 2 && (
                <div
                  id="acc-panel-2"
                  role="region"
                  aria-labelledby="acc-btn-2"
                  className="px-5 pb-5 pt-3 border-t border-slate-200 space-y-4"
                >
                  {/* Human-in-the-Loop PMS Diff Queue (FR-04) */}
                  {pendingAllergyDiff && (
                    <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-300 space-y-2.5">
                      <div className="flex items-start gap-2 text-amber-950 text-xs">
                        <AlertIcon />
                        <div>
                          <p className="font-bold">Human-in-the-Loop PMS Sync Diff — RN Approval Required</p>
                          <p className="mt-0.5">
                            Patient reported a new allergy on mobile that differs from Gentu PMS master record:
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded bg-white border border-slate-300">
                          <span className="font-bold text-slate-600 block">Current Clinic PMS:</span>
                          <span className="text-slate-900">{allergies}</span>
                        </div>
                        <div className="p-2.5 rounded bg-amber-100/70 border border-amber-400">
                          <span className="font-bold text-amber-950 block">Patient Mobile Submission:</span>
                          <span className="text-amber-950 font-semibold">{pendingAllergyDiff}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setAllergies('Penicillin (Rash) + Iodine Contrast (Hives) [Verified]');
                            setPendingAllergyDiff(null);
                            announce('Approved allergy update and synced to master PMS.');
                          }}
                          className="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold"
                        >
                          Approve &amp; Sync to Master PMS
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPendingAllergyDiff(null);
                            announce('Discarded patient allergy diff.');
                          }}
                          className="min-h-[44px] px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-50"
                        >
                          Discard Update
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="min-w-0">
                      <label htmlFor="rn-allergies" className={labelClass}>
                        Verified Allergies &amp; Adverse Reactions
                      </label>
                      <input
                        id="rn-allergies"
                        type="text"
                        value={allergies}
                        onChange={(e) => setAllergies(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="rn-medications" className={labelClass}>
                        Current Regular Medications
                      </label>
                      <input
                        id="rn-medications"
                        type="text"
                        value={medications}
                        onChange={(e) => setMedications(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Anticoagulant Safety Gate (FR-05) */}
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
                    <label className="inline-flex items-center gap-2.5 min-h-[44px] text-xs font-bold text-slate-900 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={anticoagulantHold}
                        onChange={(e) => setAnticoagulantHold(e.target.checked)}
                        className="w-4 h-4 accent-amber-700"
                      />
                      Patient takes Anticoagulants / Blood Thinners (Warfarin, Apixaban, Clopidogrel)
                    </label>

                    {anticoagulantHold && (
                      <div>
                        <label htmlFor="rn-cessation" className={labelClass}>
                          Cardiologist / Surgeon Cessation Protocol Notes <span className="text-rose-700">*</span>
                        </label>
                        <input
                          id="rn-cessation"
                          type="text"
                          required
                          aria-required="true"
                          aria-invalid={!cessationNotes.trim()}
                          placeholder="e.g., Last Apixaban dose 48h pre-op confirmed with Dr. Patel"
                          value={cessationNotes}
                          onChange={(e) => setCessationNotes(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    )}
                  </div>

                  {/* Missing Required Fields: STOP-Bang & Escort */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="min-w-0">
                      <label htmlFor="rn-stopbang" className={labelClass}>
                        STOP-Bang Sleep Apnoea Screen <span className="text-rose-700">*</span>
                      </label>
                      <select
                        id="rn-stopbang"
                        required
                        aria-required="true"
                        aria-invalid={!stopBangScore}
                        value={stopBangScore}
                        onChange={(e) => setStopBangScore(e.target.value)}
                        className={selectClass}
                        style={selectChevronStyle}
                      >
                        <option value="">-- Select Risk Score --</option>
                        <option value="Low Risk (0-2/8)">Low Risk (0–2/8)</option>
                        <option value="Intermediate Risk (3-4/8)">Intermediate Risk (3–4/8)</option>
                        <option value="High Risk (5-8/8) - CPAP Required">High Risk (5–8/8) — Bring CPAP</option>
                      </select>
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="rn-escort-name" className={labelClass}>
                        Mandatory Day-Surgery Escort Name <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="rn-escort-name"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={!escortName.trim()}
                        placeholder="Full name of responsible adult"
                        value={escortName}
                        onChange={(e) => setEscortName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="rn-escort-phone" className={labelClass}>
                        Escort Contact Mobile [Sample] <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="rn-escort-phone"
                        type="tel"
                        required
                        aria-required="true"
                        aria-invalid={!escortPhone.trim()}
                        placeholder="e.g., 0400 000 000"
                        value={escortPhone}
                        onChange={(e) => setEscortPhone(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenSection(3);
                        announce('Section 2 clinical triage details saved.');
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3945] text-white text-xs font-bold transition"
                    >
                      Save &amp; Validate Section 2
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* =================================================================
                PROGRESSIVE ACCORDION 3: SURGICAL CONSENT & APP PRIVACY
            ================================================================= */}
            <section ref={sec3Ref} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <h2>
                <button
                  type="button"
                  id="acc-btn-3"
                  aria-expanded={openSection === 3}
                  aria-controls="acc-panel-3"
                  onClick={() => setOpenSection(openSection === 3 ? null : 3)}
                  className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F4C5C]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">
                        3. Two-Part Surgical Consent &amp; Australian Privacy Principles (APP)
                      </span>
                      <span
                        className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${
                          isCarerLocked
                            ? 'bg-sky-100 text-sky-900 border-sky-300'
                            : sec3Ready
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                            : 'bg-amber-100 text-amber-900 border-amber-300'
                        }`}
                      >
                        {isCarerLocked ? 'Part B Locked (Carer Proxy)' : sec3Ready ? 'Executed' : 'Pending Signature'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Part A Locked: Left Knee Arthroscopy &bull; APP Privacy: {appPrivacyConsent ? 'Consented' : 'Pending'}
                    </p>
                  </div>
                  <ChevronIcon open={openSection === 3} />
                </button>
              </h2>

              {openSection === 3 && (
                <div
                  id="acc-panel-3"
                  role="region"
                  aria-labelledby="acc-btn-3"
                  className="px-5 pb-5 pt-3 border-t border-slate-200 space-y-4"
                >
                  {/* Read-only Surgeon Locked Part A */}
                  <div className="p-3.5 rounded-lg bg-slate-100 border border-slate-300 flex items-start gap-2.5 text-xs">
                    <LockIcon />
                    <div>
                      <p className="font-bold text-slate-900">
                        Part A Surgical Scope &amp; Laterality — Locked by Dr. Marcus Thorne (T-14 Days)
                      </p>
                      <p className="text-slate-700 mt-0.5">
                        Procedure: <strong>Left Knee Arthroscopy &amp; Medial Meniscectomy</strong> &bull; Site/Side:{' '}
                        <strong>LEFT KNEE</strong> (Read-only; cannot be modified by patient or intake staff).
                      </p>
                    </div>
                  </div>

                  {/* Proxy Carer Lock Banner (FR-02) */}
                  {isCarerLocked ? (
                    <div className="p-3.5 rounded-lg bg-sky-50 border border-sky-300 text-xs text-sky-950 flex items-start gap-2.5">
                      <LockIcon />
                      <div>
                        <p className="font-bold">Part B Surgical Consent Locked — Non-Guardian Carer Proxy Selected</p>
                        <p className="mt-0.5">
                          Under Australian medico-legal consent rules, a family carer without Legal Guardianship cannot sign Part B Surgical Consent remotely. Status set to{' '}
                          <strong>WARD SIGN-OFF</strong> for on-site patient tablet signature upon arrival.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <label className="flex items-start gap-3 p-3.5 rounded-lg border border-slate-300 bg-white min-h-[44px] cursor-pointer text-xs">
                      <input
                        type="checkbox"
                        checked={partBSigned}
                        onChange={(e) => setPartBSigned(e.target.checked)}
                        className="w-4 h-4 mt-0.5 accent-[#0F4C5C]"
                      />
                      <span className="text-slate-900">
                        <strong>Part B Patient / Legal Guardian Surgical Consent:</strong> Confirmed patient understands the nature, risks, anaesthetic plan, and laterality (Left Knee) of the procedure.
                      </span>
                    </label>
                  )}

                  {/* Unbundled APP & My Health Record Toggles (FR-06) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50 min-h-[44px] cursor-pointer text-xs">
                      <input
                        type="checkbox"
                        checked={appPrivacyConsent}
                        onChange={(e) => setAppPrivacyConsent(e.target.checked)}
                        className="w-4 h-4 mt-0.5 accent-[#0F4C5C]"
                      />
                      <span>
                        <strong>APP Collection Notice:</strong> Consent to clinical data sharing with treating anaesthetist, pathology, and health fund.
                      </span>
                    </label>
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50 min-h-[44px] cursor-pointer text-xs">
                      <input
                        type="checkbox"
                        checked={mhrUploadConsent}
                        onChange={(e) => setMhrUploadConsent(e.target.checked)}
                        className="w-4 h-4 mt-0.5 accent-[#0F4C5C]"
                      />
                      <span>
                        <strong>My Health Record (Optional):</strong> Upload discharge summary to national My Health Record.
                      </span>
                    </label>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenSection(4);
                        announce('Section 3 consent and privacy saved.');
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3945] text-white text-xs font-bold transition"
                    >
                      Save &amp; Validate Section 3
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* =================================================================
                PROGRESSIVE ACCORDION 4: BILLING, ECLIPSE, IFC & 2026 AOB
            ================================================================= */}
            <section ref={sec4Ref} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <h2>
                <button
                  type="button"
                  id="acc-btn-4"
                  aria-expanded={openSection === 4}
                  aria-controls="acc-panel-4"
                  onClick={() => setOpenSection(openSection === 4 ? null : 4)}
                  className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F4C5C]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">
                        4. Unified Fee Estimate, ECLIPSE OEC, IFC &amp; 2026 Medicare AoB
                      </span>
                      <span
                        className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${
                          sec4Ready
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                            : 'bg-amber-100 text-amber-900 border-amber-300'
                        }`}
                      >
                        {sec4Ready ? 'Financially Cleared' : 'Sign-Off Pending'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {entitlement === 'dva'
                        ? 'DVA Gold Card Direct Claim • $0.00 Patient Out-of-Pocket'
                        : `ECLIPSE: ${eclipseStatus} • Est. Out-of-Pocket Gap: $250.00 AUD`}
                    </p>
                  </div>
                  <ChevronIcon open={openSection === 4} />
                </button>
              </h2>

              {openSection === 4 && (
                <div
                  id="acc-panel-4"
                  role="region"
                  aria-labelledby="acc-btn-4"
                  className="px-5 pb-5 pt-3 border-t border-slate-200 space-y-4"
                >
                  {entitlement === 'dva' ? (
                    <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-300 text-xs text-amber-950">
                      <p className="font-bold">DVA Gold Card (MRCA/VEA) Direct Billing Arrangement</p>
                      <p className="mt-1">
                        Surgeon (MBS 49561), Anaesthetist (MBS 23025), and Day-Surgery Theatre fees are billed directly to the Department of Veterans&apos; Affairs. <strong>Patient Out-of-Pocket Gap: $0.00 AUD.</strong>
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-800">ECLIPSE Online Eligibility Check (OEC):</span>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label="ECLIPSE Online Eligibility Status"
                            value={eclipseStatus}
                            onChange={(e) => setEclipseStatus(e.target.value)}
                            className="h-[44px] max-w-full box-border appearance-none pl-3 pr-9 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white bg-no-repeat focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] focus-visible:border-[#0F4C5C]"
                            style={selectChevronStyle}
                          >
                            <option value="Verified">Verified (Hospital Cover Active • $250 Excess)</option>
                            <option value="Pending Billing Check">Pending Billing Check (Manual Fund Verification)</option>
                          </select>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                        <div className="flex justify-between">
                          <span className="text-slate-700">Surgeon Fee (Dr. Marcus Thorne &bull; MBS 49561):</span>
                          <span className="font-semibold text-slate-900">$1,450.00 AUD (No-Gap Scheme)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-700">Anaesthetist Estimate (Dr. A. Lin &bull; MBS 23025):</span>
                          <span className="font-semibold text-slate-900">$680.00 AUD (Known-Gap $0)</span>
                        </div>
                        <div className="flex justify-between pt-1.5 border-t border-slate-300 font-bold text-slate-900">
                          <span>Estimated Patient Out-of-Pocket (Hospital Excess):</span>
                          <span>$250.00 AUD</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-slate-300 bg-white min-h-[44px] cursor-pointer text-xs">
                      <input
                        type="checkbox"
                        checked={ifcSigned}
                        onChange={(e) => setIfcSigned(e.target.checked)}
                        className="w-4 h-4 mt-0.5 accent-[#0F4C5C]"
                      />
                      <span>
                        <strong>Informed Financial Consent (IFC):</strong> Patient has reviewed and accepted the written fee estimate ({entitlement === 'dva' ? '$0.00 DVA covered' : '$250.00 hospital excess'}).
                      </span>
                    </label>

                    <label className="flex items-start gap-3 p-3 rounded-lg border border-slate-300 bg-white min-h-[44px] cursor-pointer text-xs">
                      <input
                        type="checkbox"
                        checked={aob2026Signed}
                        onChange={(e) => setAob2026Signed(e.target.checked)}
                        className="w-4 h-4 mt-0.5 accent-[#0F4C5C]"
                      />
                      <span>
                        <strong>2026 Episodic Medicare Assignment of Benefit (AoB):</strong> Patient authorises electronic assignment of Medicare benefits for this specific surgical episode (compliant with 1 July 2026 digital AoB rules).
                      </span>
                    </label>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenSection(null);
                        announce('Section 4 billing and consent validated.');
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition"
                    >
                      Complete &amp; Close Accordion
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {/* =====================================================================
            SURFACE 2B: DR. MARCUS THORNE (SURGEON DAILY THEATRE LIST)
        ===================================================================== */}
        {activeSurface === 'surgeon' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-lg font-bold text-slate-900">Daily Theatre List &mdash; Thu 17 Dec 2026</h1>
                <p className="text-xs text-slate-600 mt-0.5">
                  Harbourview Day Surgery &bull; Theatre #2 &bull; Select any patient row for Read-Only Pre-Op Governance Drawer
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-900 border border-slate-300 whitespace-nowrap">
                4 Cases &bull; {overallReady ? 'All Primary Cleared' : '1 Action Required'}
              </span>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    <th className="py-3 px-4">Theatre Time</th>
                    <th className="py-3 px-4">Patient &amp; AKA</th>
                    <th className="py-3 px-4">Procedure &amp; Laterality</th>
                    <th className="py-3 px-4">Clinical &amp; Billing Status</th>
                    <th className="py-3 px-4 text-right">Theatre Ready</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {theatreList.map((pt) => (
                    <tr
                      key={pt.id}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect pre-op record for ${pt.name}`}
                      onClick={() => setSelectedTheatrePatient(pt)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedTheatrePatient(pt);
                        }
                      }}
                      className="hover:bg-teal-50/50 cursor-pointer transition focus:outline-none focus-visible:bg-teal-50"
                    >
                      <td className="py-3.5 px-4 align-top whitespace-nowrap">
                        <div className="font-bold text-slate-900">{pt.time}</div>
                        <div className="text-slate-500 mt-0.5">{pt.id}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-bold text-slate-900 text-sm">{pt.name}</div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1 text-slate-600">
                          {pt.aka && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 font-bold text-[11px] whitespace-nowrap">
                              AKA: {pt.aka}
                            </span>
                          )}
                          <span className="whitespace-nowrap">DOB {pt.dob}</span>
                          <span>&bull;</span>
                          <span className="whitespace-nowrap">{pt.mrn}</span>
                        </div>
                        <div className="mt-1">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-300 text-[11px] font-semibold whitespace-nowrap">
                            {pt.entitlementLabel}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-semibold text-slate-900">{pt.procedure}</div>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-300 font-bold text-[11px] whitespace-nowrap">
                          {pt.laterality}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-semibold text-slate-900">{pt.clinicalSummary}</div>
                        <div className="text-slate-600 mt-0.5">{pt.billingSummary}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right min-w-[164px]">
                        <span
                          className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide border whitespace-nowrap shrink-0 ${pt.statusBadge.cls}`}
                        >
                          {pt.statusBadge.label}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =====================================================================
            SURFACE 1: PATIENT / CARER MOBILE MAGIC-LINK VIEW (iPhone 17 Pro Max)
        ===================================================================== */}
        {activeSurface === 'mobile' && (
          <div className="flex justify-center py-4 px-2">
            {/* iPhone 17 Pro Max Titanium Hardware Frame */}
            <div className="relative w-full max-w-[414px]">
              {/* Left Physical Hardware Buttons: Action + Volume Up / Down */}
              <div aria-hidden="true" className="hidden sm:block absolute -left-[3px] top-[128px] w-[3px] h-[28px] rounded-l-sm bg-zinc-600 shadow-xs" />
              <div aria-hidden="true" className="hidden sm:block absolute -left-[3px] top-[176px] w-[3px] h-[54px] rounded-l-sm bg-zinc-600 shadow-xs" />
              <div aria-hidden="true" className="hidden sm:block absolute -left-[3px] top-[242px] w-[3px] h-[54px] rounded-l-sm bg-zinc-600 shadow-xs" />
              {/* Right Physical Hardware Buttons: Side Power + Camera Control */}
              <div aria-hidden="true" className="hidden sm:block absolute -right-[3px] top-[198px] w-[3px] h-[78px] rounded-r-sm bg-zinc-600 shadow-xs" />
              <div aria-hidden="true" className="hidden sm:block absolute -right-[3px] top-[520px] w-[3px] h-[44px] rounded-r-sm bg-zinc-500/90 shadow-xs" />

              {/* Outer Brushed Titanium Bezel */}
              <div className="rounded-[54px] p-[11px] bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-800 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.45),inset_0_1px_1px_rgba(255,255,255,0.28)] ring-1 ring-slate-950/90">
                {/* Fixed-Height Glass Display (Never Shrinks to Hug Short Screens) */}
                <div className="h-[812px] w-full bg-white rounded-[43px] overflow-hidden flex flex-col relative ring-1 ring-black/25">
                  {/* iOS Status Bar + Dynamic Island */}
                  <div className="bg-[#0F4C5C] text-white px-7 pt-3 pb-1.5 flex items-center justify-between shrink-0 select-none">
                    <span className="text-[12px] font-semibold tracking-tight tabular-nums">9:41</span>
                    <div
                      aria-hidden="true"
                      className="w-[114px] h-[30px] rounded-full bg-black shadow-inner flex items-center justify-end pr-2.5 ring-1 ring-white/10"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-slate-700/80 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-indigo-400/60" />
                      </span>
                    </div>
                    <div aria-hidden="true" className="flex items-center gap-1.5">
                      {/* Signal Bars */}
                      <svg className="w-3.5 h-3 text-white" viewBox="0 0 16 12" fill="currentColor">
                        <rect x="0" y="8" width="2.5" height="4" rx="0.6" />
                        <rect x="4" y="5.5" width="2.5" height="6.5" rx="0.6" />
                        <rect x="8" y="3" width="2.5" height="9" rx="0.6" />
                        <rect x="12" y="0.5" width="2.5" height="11.5" rx="0.6" />
                      </svg>
                      {/* Wi-Fi */}
                      <svg className="w-3.5 h-3 text-white" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                        <path d="M1.5 4.2C5.2 1.1 10.8 1.1 14.5 4.2" />
                        <path d="M4 6.9C6.3 5 9.7 5 12 6.9" />
                        <circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none" />
                      </svg>
                      {/* Battery */}
                      <div className="flex items-center gap-0.5">
                        <div className="w-[21px] h-[10.5px] rounded-[3px] border border-white/80 p-[1.5px] flex items-center">
                          <div className="w-full h-full rounded-[1.5px] bg-white" />
                        </div>
                        <div className="w-[1.5px] h-[4px] rounded-r-sm bg-white/80" />
                      </div>
                    </div>
                  </div>

                  {/* Mobile Top App Bar */}
                  <div className="bg-[#0F4C5C] text-white px-4 pt-1.5 pb-3 shrink-0">
                    <div className="flex items-center justify-between text-[11px] text-teal-100">
                      <span>Harbourview Day Surgery</span>
                      <span>Encrypted SMS Link</span>
                    </div>
                    <h1 className="font-bold text-base mt-1">
                      {mobileStage === 'intake' ? 'Digital Pre-Admission' : '24-Hour Fasting & Health Check'}
                    </h1>
                    <p className="text-xs text-teal-100 mt-0.5">
                      Thu 17 Dec 2026 &bull; Left Knee Arthroscopy
                    </p>

                    {/* Mobile Stage Switcher */}
                    <div className="grid grid-cols-2 gap-1.5 mt-3 bg-teal-950/50 p-1 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setMobileStage('intake')}
                        className={`min-h-[38px] rounded-md text-xs font-bold transition ${
                          mobileStage === 'intake' ? 'bg-white text-[#0F4C5C]' : 'text-teal-100'
                        }`}
                      >
                        T-14d Intake Form
                      </button>
                      <button
                        type="button"
                        onClick={() => setMobileStage('microcheck')}
                        className={`min-h-[38px] rounded-md text-xs font-bold transition ${
                          mobileStage === 'microcheck' ? 'bg-white text-[#0F4C5C]' : 'text-teal-100'
                        }`}
                      >
                        T-1d (2pm) Check
                      </button>
                    </div>
                  </div>

                  {/* Mobile Body Content (Fills Remaining Fixed Display Height) */}
                  <div className="flex-1 min-h-0 p-4 overflow-y-auto space-y-4 bg-white">
                {mobileStage === 'intake' ? (
                  mobileSubmitted ? (
                    /* In-Device Submission Receipt (Contained inside 390px phone!) */
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-3">
                      <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
                        <CheckIcon />
                        <span>Pre-Admission Submitted</span>
                      </div>
                      <p className="text-xs text-emerald-900">
                        Submitted <strong>{mobileSubmitTime}</strong> and synced to Chloe Nguyen (Senior Intake RN).
                      </p>
                      <div className="p-3 rounded-xl bg-white border border-emerald-200 text-xs space-y-1.5 text-slate-800">
                        <p>
                          <strong>Patient:</strong> {givenName} {surname} {previousAka ? `(AKA ${previousAka})` : ''}
                        </p>
                        <p>
                          <strong>Entitlement:</strong> {entitlement === 'dva' ? 'DVA Gold Card ($0 Gap)' : 'Medicare + Private Health'}
                        </p>
                        <p>
                          <strong>Consent &amp; Billing:</strong>{' '}
                          {isCarerLocked ? 'Part B Locked for Arrival' : 'Part B Signed'} &bull; IFC &amp; 2026 AoB Executed
                        </p>
                      </div>
                      <p className="text-xs text-slate-700">
                        <strong>Next Step:</strong> You will receive your exact Nil-By-Mouth fasting time via SMS at{' '}
                        <strong>2:00 PM the day before surgery</strong>.
                      </p>
                      <button
                        type="button"
                        onClick={() => setMobileSubmitted(false)}
                        className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-bold hover:bg-slate-50"
                      >
                        Review / Edit Responses
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleMobileSubmit} className="space-y-3.5 text-xs">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">1. Confirm Your Details</span>
                          <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800 text-[11px] font-semibold">
                            Pre-filled
                          </span>
                        </div>

                        <div>
                          <label htmlFor="mob-surname" className={labelClass}>
                            Current Legal Surname (Edit if recently married)
                          </label>
                          <input
                            id="mob-surname"
                            type="text"
                            value={surname}
                            onChange={(e) => handleSurnameChange(e.target.value)}
                            className={inputClass}
                          />
                          {previousAka && (
                            <p className="text-[11px] font-semibold text-amber-900 mt-1">
                              Previous surname &ldquo;{previousAka}&rdquo; retained as AKA for GP referral matching.
                            </p>
                          )}
                        </div>

                        <div className="min-w-0">
                          <label htmlFor="mob-entitlement" className={labelClass}>
                            Medicare or DVA Card
                          </label>
                          <select
                            id="mob-entitlement"
                            value={entitlement}
                            onChange={(e) => setEntitlement(e.target.value)}
                            className={selectClass}
                            style={selectChevronStyle}
                          >
                            <option value="medicare">Medicare + Private Health Fund</option>
                            <option value="dva">DVA Gold Card ($0 No-Gap)</option>
                          </select>
                        </div>

                        <div className="min-w-0">
                          <label htmlFor="mob-proxy" className={labelClass}>
                            Who is completing this form?
                          </label>
                          <select
                            id="mob-proxy"
                            value={completedBy}
                            onChange={(e) => setCompletedBy(e.target.value)}
                            className={selectClass}
                            style={selectChevronStyle}
                          >
                            <option value="Patient">I am the Patient</option>
                            <option value="Carer / Family Member">Carer / Family Member</option>
                            <option value="Legal Guardian / Person Responsible">Legal Guardian</option>
                          </select>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                        <span className="font-bold text-slate-900 block">2. Health &amp; Escort Check</span>
                        <div>
                          <label htmlFor="mob-escort" className={labelClass}>
                            Adult Escort Taking You Home <span className="text-rose-700">*</span>
                          </label>
                          <input
                            id="mob-escort"
                            type="text"
                            required
                            placeholder="Escort full name"
                            value={escortName}
                            onChange={(e) => setEscortName(e.target.value)}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="mob-escort-ph" className={labelClass}>
                            Escort Mobile Number [Sample] <span className="text-rose-700">*</span>
                          </label>
                          <input
                            id="mob-escort-ph"
                            type="tel"
                            required
                            placeholder="0400 000 000"
                            value={escortPhone}
                            onChange={(e) => setEscortPhone(e.target.value)}
                            className={inputClass}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPendingAllergyDiff('Iodine Contrast (Hives) — Added by Patient');
                            announce('Added new allergy diff to RN queue.');
                          }}
                          className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-amber-400 bg-amber-50 text-amber-950 font-semibold text-left"
                        >
                          + Report New Allergy (Tests RN Sync Queue)
                        </button>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                        <span className="font-bold text-slate-900 block">3. Consent &amp; Fee Estimate</span>
                        <div className="flex justify-between text-slate-800">
                          <span>Estimated Out-of-Pocket Gap:</span>
                          <strong>{entitlement === 'dva' ? '$0.00 (DVA Covered)' : '$250.00 AUD'}</strong>
                        </div>

                        {isCarerLocked ? (
                          <p className="p-2 rounded bg-sky-100 text-sky-950 font-semibold">
                            Carer Proxy active: Patient will sign Part B Surgical Consent on arrival.
                          </p>
                        ) : (
                          <label className="flex items-start gap-2.5 min-h-[44px] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={partBSigned}
                              onChange={(e) => setPartBSigned(e.target.checked)}
                              className="w-4 h-4 mt-0.5 accent-[#0F4C5C]"
                            />
                            <span>I sign Part B Surgical Consent for Left Knee Arthroscopy.</span>
                          </label>
                        )}

                        <label className="flex items-start gap-2.5 min-h-[44px] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={ifcSigned && aob2026Signed}
                            onChange={(e) => {
                              setIfcSigned(e.target.checked);
                              setAob2026Signed(e.target.checked);
                            }}
                            className="w-4 h-4 mt-0.5 accent-[#0F4C5C]"
                          />
                          <span>
                            I accept Informed Financial Consent (IFC) &amp; 2026 electronic Medicare Assignment of Benefit.
                          </span>
                        </label>
                      </div>

                      <button
                        type="submit"
                        className="w-full min-h-[48px] rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm shadow-sm transition"
                      >
                        Submit Pre-Admission Intake
                      </button>
                    </form>
                  )
                ) : (
                  /* T-1 Day 24h Micro-Check Screen */
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-300 text-teal-950">
                      <p className="font-bold text-sm">Final Fasting Window Confirmed</p>
                      <p className="mt-1">
                        Theatre Check-In: <strong>07:15 AM tomorrow</strong>
                      </p>
                      <p className="mt-1">
                        &bull; <strong>No solid food or milk</strong> after <strong>01:15 AM</strong>
                      </p>
                      <p>
                        &bull; <strong>Clear water only</strong> until <strong>05:15 AM</strong>
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-slate-300 space-y-3">
                      <p className="font-bold text-slate-900 text-sm">
                        24-Hour Safety Check: Have you had any illness, fever, or new medications in the last 48 hours?
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setLateClinicalChange(false);
                          announce('Confirmed no health changes at T-1 day.');
                        }}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-800 text-white font-bold"
                      >
                        No &mdash; No Health or Medication Changes
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setLateClinicalChange(true);
                          setLateChangeReason('Started oral antibiotics yesterday for dental infection');
                          announce('Reported late clinical change. RN Triage Workspace alerted.');
                        }}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-950 font-bold"
                      >
                        Yes &mdash; Something Changed (Alert RN)
                      </button>
                      {lateClinicalChange && (
                        <p className="p-2.5 rounded-lg bg-rose-100 text-rose-950 font-semibold">
                          Alert sent! Senior Intake RN Chloe Nguyen has been notified and will call you shortly.
                        </p>
                      )}
                    </div>
                  </div>
                )}
                  </div>

                  {/* iOS Home Indicator Bar */}
                  <div aria-hidden="true" className="shrink-0 bg-white pt-2 pb-2.5 flex justify-center border-t border-slate-100/80">
                    <div className="w-32 h-[5px] rounded-full bg-slate-900/85" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* =====================================================================
          SURGEON READ-ONLY PRE-OP GOVERNANCE SLIDE-OVER DRAWER (FR-12)
      ===================================================================== */}
      {selectedTheatrePatient && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 flex justify-end"
          onClick={() => setSelectedTheatrePatient(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 p-5 overflow-y-auto flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C]">
                    Read-Only Surgeon Pre-Op Snapshot
                  </span>
                  <h2 id="drawer-title" className="text-lg font-bold text-slate-900 mt-0.5">
                    {selectedTheatrePatient.name}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {selectedTheatrePatient.aka ? `AKA: ${selectedTheatrePatient.aka} • ` : ''}
                    DOB {selectedTheatrePatient.dob} &bull; {selectedTheatrePatient.mrn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTheatrePatient(null)}
                  className="min-h-[44px] min-w-[44px] rounded-lg border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100"
                  aria-label="Close Pre-Op Drawer"
                >
                  &times;
                </button>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                <span className="font-bold text-slate-700 block">Booked Procedure &amp; Laterality</span>
                <p className="font-bold text-slate-900 text-sm">{selectedTheatrePatient.procedure}</p>
                <span className="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-900 font-bold text-[11px]">
                  {selectedTheatrePatient.laterality}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs space-y-2">
                <div>
                  <span className="font-bold text-slate-700 block">Verified Allergies:</span>
                  <p className="text-slate-900 mt-0.5">{selectedTheatrePatient.allergies}</p>
                </div>
                <div>
                  <span className="font-bold text-slate-700 block">Regular Medications &amp; Anticoagulant Notes:</span>
                  <p className="text-slate-900 mt-0.5">{selectedTheatrePatient.medications}</p>
                  <p className="text-slate-700 mt-0.5">{selectedTheatrePatient.cessationNotes}</p>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs space-y-1.5">
                <span className="font-bold text-slate-700 block">Surgical Consent &amp; Billing Governance</span>
                <p className="text-slate-900">{selectedTheatrePatient.consentDetail}</p>
                <p className="text-slate-700">
                  {selectedTheatrePatient.entitlementLabel} &bull; {selectedTheatrePatient.billingSummary}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmedScopeIds((prev) => ({
                    ...prev,
                    [selectedTheatrePatient.id]: !prev[selectedTheatrePatient.id],
                  }));
                  announce(`Toggled Part A surgical scope confirmation for ${selectedTheatrePatient.name}.`);
                }}
                className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg text-xs font-bold transition ${
                  confirmedScopeIds[selectedTheatrePatient.id]
                    ? 'bg-emerald-800 text-white'
                    : 'bg-[#0F4C5C] hover:bg-[#0B3945] text-white'
                }`}
              >
                {confirmedScopeIds[selectedTheatrePatient.id]
                  ? 'Part A Surgical Scope Confirmed'
                  : 'Confirm Part A Surgical Scope'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          COLLAPSIBLE BOTTOM-RIGHT PROTOTYPE CONTROLS DRAWER
      ===================================================================== */}
      <div className="sticky bottom-3 z-30 flex justify-end px-4 mt-4 pointer-events-none">
        {controlsOpen ? (
          <div
            role="dialog"
            aria-label="Prototype Demo Controls"
            className="pointer-events-auto w-80 bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-700 p-4 space-y-3.5 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-700 pb-2">
              <span className="font-bold text-sm">Prototype Controls (v3.4)</span>
              <button
                type="button"
                onClick={() => setControlsOpen(false)}
                className="min-h-[44px] min-w-[44px] rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold"
                aria-label="Close Prototype Controls"
              >
                &times;
              </button>
            </div>

            {/* Surface Switcher */}
            <div>
              <span className="text-slate-300 font-semibold block mb-1.5">1. Active User Surface</span>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { id: 'rn', label: 'Chloe Nguyen (Intake RN Workspace)' },
                  { id: 'surgeon', label: 'Dr. Marcus Thorne (Surgeon Theatre List)' },
                  { id: 'mobile', label: 'Patient / Carer Mobile Magic-Link (390px)' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setActiveSurface(s.id);
                      announce(`Switched view to ${s.label}`);
                    }}
                    className={`min-h-[44px] px-3 py-2 rounded-lg text-left font-semibold transition ${
                      activeSurface === s.id
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario Preset Switcher */}
            <div>
              <span className="text-slate-300 font-semibold block mb-1.5">2. Clinical &amp; Form State Preset</span>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { id: 'default', label: '1. Default (Fresh PMS Pull)' },
                  { id: 'missing', label: '2. Missing Required Fields' },
                  { id: 'name_conflict', label: '3. Maiden-to-Married Name + Diff' },
                  { id: 'completed', label: '4. Completed & Theatre Ready' },
                ].map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => applyScenario(sc.id)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg text-left font-semibold transition ${
                      scenario === sc.id
                        ? 'bg-amber-600 text-white'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* T-1 Day Micro-Check Simulator */}
            <div className="pt-1 border-t border-slate-700">
              <button
                type="button"
                onClick={() => {
                  const next = !lateClinicalChange;
                  setLateClinicalChange(next);
                  if (next) setLateChangeReason('Started oral antibiotics yesterday for dental infection');
                  announce(next ? 'Simulated T-1 Day late clinical alert.' : 'Cleared T-1 Day alert.');
                }}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold"
              >
                {lateClinicalChange ? 'Clear T-1d Late Change Alert' : 'Simulate T-1d 24h Alert'}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setControlsOpen(true)}
            className="pointer-events-auto min-h-[44px] px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-lg border border-slate-700 flex items-center gap-2"
          >
            <span>Prototype Controls</span>
          </button>
        )}
      </div>
    </div>
  );
}

window.HarbourviewPreAdmissionV3_4 = HarbourviewPreAdmissionV3_4;
