import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RotateCcw,
  Share2,
  Copy,
  Check,
  Download,
  Plus,
  Trash2,
  Smartphone,
} from 'lucide-react';
import { CalculatorPageSpec } from '../data/calculators';
import { SITE_CONFIG } from '../data/siteConfig';
import { calculateAttendance, formatPct } from '../utils/attendanceMath';
import { trackEvent } from '../utils/analytics';
import { LiveDonutGauge } from './LiveDonutGauge';

interface SubjectRow {
  id: string;
  name: string;
  attended: number;
  total: number;
  extra: number; // OD/DL or Lab weight
}

type DayState = 'P' | 'H' | 'A' | 'O';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const UNIVERSITY_PRESETS = [
  { id: 'vtu', name: 'VTU (Belagavi) — 85% Rule (75% Condonation)', target: 85 },
  { id: 'jntuh', name: 'JNTUH / JNTUK — 75% Rule (65% Condonation)', target: 75 },
  { id: 'anna', name: 'Anna University — 75% Rule (65% Condonation)', target: 75 },
  { id: 'aktu', name: 'AKTU (Lucknow) — 75% Rule', target: 75 },
  { id: 'du', name: 'Delhi University (DU) — 66.67% (Two-Thirds)', target: 66.67 },
  { id: 'amity', name: 'Amity / MG University — 75% Rule', target: 75 },
  { id: 'sbtet', name: 'TS SBTET / Polytechnic — 75% Rule', target: 75 },
  { id: 'bed', name: 'B.Ed (NCTE) — 80% Theory Rule', target: 80 },
];

export const HeroCalculatorWidget: React.FC<{ spec: CalculatorPageSpec }> = ({ spec }) => {
  const storageKey = `ap_calc_${spec.engine}`;

  // Core numeric states
  const [attended, setAttended] = useState<number>(spec.defaultAttended);
  const [total, setTotal] = useState<number>(spec.defaultTotal);
  const [target, setTarget] = useState<number>(spec.defaultTarget);
  const [homeMode, setHomeMode] = useState<'standard' | '75' | 'bunk' | 'monthly'>('standard');

  // Bunk simulator
  const [skipCount, setSkipCount] = useState<number>(2);
  const [classesPerWeek, setClassesPerWeek] = useState<number>(20);

  // 75% of X Days quick converter
  const [xDays, setXDays] = useState<number>(180);

  // Hinglish bilingual toggle
  const [lang, setLang] = useState<'hinglish' | 'english'>('hinglish');

  // University preset selector
  const [selectedUni, setSelectedUni] = useState<string>('vtu');

  // Multi-subject rows (Saveetha, SRM, VIT, LPU)
  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { id: '1', name: 'Course 1 (Theory)', attended: spec.defaultAttended, total: spec.defaultTotal, extra: 2 },
    { id: '2', name: 'Course 2 (Lab / Core)', attended: 22, total: 26, extra: 0 },
  ]);

  // KL L-T-P-S components
  const [ltps, setLtps] = useState({
    lAtt: 24,
    lTot: 28,
    tAtt: 10,
    tTot: 12,
    pAtt: 12,
    pTot: 14,
    sAtt: 8,
    sTot: 10,
  });

  // VIT FFCS forecast
  const [vitUpcomingAttend, setVitUpcomingAttend] = useState<number>(2);
  const [vitUpcomingMiss, setVitUpcomingMiss] = useState<number>(0);
  const [vitIsLab, setVitIsLab] = useState<boolean>(false);

  // Monthly calendar states (30 days)
  const [daysInMonth, setDaysInMonth] = useState<number>(30);
  const [dayStates, setDayStates] = useState<DayState[]>(() =>
    Array.from({ length: 31 }, (_, i) => ((i + 1) % 7 === 0 ? 'O' : i === 4 || i === 16 ? 'A' : i === 10 ? 'H' : 'P'))
  );

  // Student & Class Register tabs
  const [classTab, setClassTab] = useState<'single' | 'register' | 'nar'>('register');
  const [regStudentDays, setRegStudentDays] = useState<number>(924);
  const [regOnRoll, setRegOnRoll] = useState<number>(48);
  const [regWorkDays, setRegWorkDays] = useState<number>(22);
  const [narAttending, setNarAttending] = useState<number>(68);
  const [narTotalCohort, setNarTotalCohort] = useState<number>(85);

  // Excel builder
  const [excelPlatform, setExcelPlatform] = useState<'excel' | 'sheets'>('excel');
  const [excelRange, setExcelRange] = useState<string>('B2:AF2');
  const [excelHalfDay, setExcelHalfDay] = useState<boolean>(true);
  const [excelExcludeWO, setExcelExcludeWO] = useState<boolean>(true);
  const [excelCheckboxes, setExcelCheckboxes] = useState<boolean>(false);

  // HR & Payroll
  const [hrMode, setHrMode] = useState<'salary' | 'cycle21' | 'shrinkage' | 'overtime'>('salary');
  const [hrSalary, setHrSalary] = useState<number>(45000);
  const [hrCycleDays, setHrCycleDays] = useState<number>(30);
  const [hrPaidDays, setHrPaidDays] = useState<number>(27.5);
  const [hrSchedHours, setHrSchedHours] = useState<number>(1600);
  const [hrLostHours, setHrLostHours] = useState<number>(112);
  const [hrOtHours, setHrOtHours] = useState<number>(14);
  const [hrOtMult, setHrOtMult] = useState<number>(1.5);

  // Copy & PWA install feedback
  const [copied, setCopied] = useState<boolean>(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [pwaInstalledHint, setPwaInstalledHint] = useState<string>('');

  // Load saved state on client (skip stale invalid inputs)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          typeof parsed.attended === 'number' &&
          typeof parsed.total === 'number' &&
          parsed.total > 0 &&
          parsed.attended >= 0 &&
          parsed.attended <= parsed.total
        ) {
          setAttended(parsed.attended);
          setTotal(parsed.total);
        }
        if (typeof parsed.target === 'number' && parsed.target >= 1 && parsed.target <= 100) {
          setTarget(parsed.target);
        }
        if (Array.isArray(parsed.subjects) && parsed.subjects.length > 0) setSubjects(parsed.subjects);
      }
    } catch {
      // Ignore storage read issues
    }
  }, [storageKey]);

  // Persist only valid inputs locally so invalid errors never greet returning visitors
  useEffect(() => {
    if (total <= 0 || attended < 0 || attended > total) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ attended, total, target, subjects }));
    } catch {
      // Ignore quota errors
    }
  }, [storageKey, attended, total, target, subjects]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Derive active attended/total for specialized engines
  const derivedCounts = useMemo(() => {
    if (spec.engine === 'monthly-calendar' || (spec.engine === 'home-multi' && homeMode === 'monthly')) {
      const active = dayStates.slice(0, daysInMonth);
      let p = 0;
      let w = 0;
      active.forEach((st) => {
        if (st === 'P') {
          p += 1;
          w += 1;
        } else if (st === 'H') {
          p += 0.5;
          w += 1;
        } else if (st === 'A') {
          w += 1;
        }
      });
      return { att: p, tot: w };
    }
    if (spec.engine === 'kl-ltps') {
      return {
        att: ltps.lAtt + ltps.tAtt + ltps.pAtt + ltps.sAtt,
        tot: ltps.lTot + ltps.tTot + ltps.pTot + ltps.sTot,
      };
    }
    if (spec.engine === 'vit-ffcs') {
      const mult = vitIsLab ? 2 : 1;
      return {
        att: attended + vitUpcomingAttend * mult,
        tot: total + (vitUpcomingAttend + vitUpcomingMiss) * mult,
      };
    }
    if (spec.engine === 'saveetha' || spec.engine === 'srm' || spec.engine === 'lpu-ums') {
      const sumAtt = subjects.reduce((acc, s) => acc + s.attended + (spec.engine === 'srm' ? 0 : s.extra), 0);
      const sumTot = subjects.reduce((acc, s) => acc + s.total, 0);
      return { att: sumAtt, tot: sumTot };
    }
    return { att: attended, tot: total };
  }, [
    spec.engine,
    homeMode,
    dayStates,
    daysInMonth,
    ltps,
    attended,
    total,
    vitUpcomingAttend,
    vitUpcomingMiss,
    vitIsLab,
    subjects,
  ]);

  const effectiveTarget = spec.engine === 'home-multi' && homeMode === '75' ? 75 : target;
  const result = useMemo(
    () => calculateAttendance(derivedCounts.att, derivedCounts.tot, effectiveTarget),
    [derivedCounts.att, derivedCounts.tot, effectiveTarget]
  );

  // Skip simulator result for bunk planner
  const bunkSimResult = useMemo(() => {
    const newTotal = derivedCounts.tot + Math.max(0, skipCount);
    return calculateAttendance(derivedCounts.att, newTotal, effectiveTarget);
  }, [derivedCounts.att, derivedCounts.tot, skipCount, effectiveTarget]);

  // Excel formula string
  const generatedExcelFormula = useMemo(() => {
    if (excelPlatform === 'sheets' && excelCheckboxes) {
      return `=COUNTIF(${excelRange},TRUE)/COUNTA(${excelRange})`;
    }
    const num = excelHalfDay
      ? `(COUNTIF(${excelRange},"P")+0.5*COUNTIF(${excelRange},"H"))`
      : `COUNTIF(${excelRange},"P")`;
    const den = excelExcludeWO ? `COUNTIF(${excelRange},"<>WO")` : `COUNTA(${excelRange})`;
    return `=${num}/${den}`;
  }, [excelPlatform, excelCheckboxes, excelRange, excelHalfDay, excelExcludeWO]);

  const handleReset = () => {
    setAttended(spec.defaultAttended);
    setTotal(spec.defaultTotal);
    setTarget(spec.defaultTarget);
    setSkipCount(2);
    setVitUpcomingAttend(2);
    setVitUpcomingMiss(0);
    trackEvent('calc_interact', { page_mode: spec.engine, action: 'reset' });
  };

  const handleShareCopy = async () => {
    const text = `${spec.shortName}: ${formatPct(result.percentage)} (${derivedCounts.att}/${derivedCounts.tot}) — ${result.summaryText} | Check at ${SITE_CONFIG.domain}${spec.slug}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback noop
    }
    trackEvent('calc_interact', { page_mode: spec.engine, action: 'share_copy' });
  };

  const handleInstallPwa = async () => {
    trackEvent('pwa_install_prompt', { page_mode: spec.engine });
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      setPwaInstalledHint('Tip: Use your browser menu → "Add to Home Screen / Install App" for offline access.');
      setTimeout(() => setPwaInstalledHint(''), 4500);
    }
  };

  const cycleDayState = (idx: number) => {
    const order: DayState[] = ['P', 'H', 'A', 'O'];
    setDayStates((prev) =>
      prev.map((s, i) => (i === idx ? order[(order.indexOf(s) + 1) % order.length] : s))
    );
    trackEvent('calc_interact', { page_mode: 'monthly-calendar' });
  };

  const downloadExcelCsv = () => {
    const csv = [
      'Student/Employee,Day1,Day2,Day3,Day4,Day5,Day6,Day7,Attendance %',
      'Sample User,P,P,H,P,A,P,WO,"=(COUNTIF(B2:H2,""P"")+0.5*COUNTIF(B2:H2,""H""))/COUNTIF(B2:H2,""<>WO"")"',
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'attendance-register-template.csv';
    a.click();
    URL.revokeObjectURL(url);
    trackEvent('excel_formula_copy', { action: 'csv_download' });
  };

  const labelAttended =
    spec.engine === 'hinglish' && lang === 'hinglish'
      ? 'Present Din / Attended Classes'
      : 'Classes / Days Attended';
  const labelTotal =
    spec.engine === 'hinglish' && lang === 'hinglish'
      ? 'Kul Din / Total Classes Held'
      : 'Total Classes Conducted';

  const statusBadgeClass =
    result.status === 'safe' ? 'safe' : result.status === 'warn' ? 'warn' : 'danger';

  const renderStandardInputs = () => (
    <>
      <div className="calc-inputs-grid">
        <div className="input-group">
          <label htmlFor="input-attended">{labelAttended}</label>
          <div className="stepper-wrap">
            <button
              type="button"
              className="stepper-btn"
              aria-label="Decrease attended"
              onClick={() => {
                setAttended((v) => Math.max(0, v - 1));
                trackEvent('calc_interact', { page_mode: spec.engine });
              }}
            >
              −
            </button>
            <input
              id="input-attended"
              type="number"
              inputMode="numeric"
              pattern="[0-9]*"
              min={0}
              className="calc-number-input"
              value={attended}
              onChange={(e) => {
                setAttended(Math.max(0, Number(e.target.value || 0)));
                trackEvent('calc_interact', { page_mode: spec.engine });
              }}
            />
            <button
              type="button"
              className="stepper-btn"
              aria-label="Increase attended"
              onClick={() => {
                setAttended((v) => v + 1);
                trackEvent('calc_interact', { page_mode: spec.engine });
              }}
            >
              +
            </button>
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="input-total">{labelTotal}</label>
          <div className="stepper-wrap">
            <button
              type="button"
              className="stepper-btn"
              aria-label="Decrease total"
              onClick={() => {
                setTotal((v) => Math.max(0, v - 1));
                trackEvent('calc_interact', { page_mode: spec.engine });
              }}
            >
              −
            </button>
            <input
              id="input-total"
              type="number"
              inputMode="numeric"
              pattern="[0-9]*"
              min={0}
              className="calc-number-input"
              value={total}
              onChange={(e) => {
                setTotal(Math.max(0, Number(e.target.value || 0)));
                trackEvent('calc_interact', { page_mode: spec.engine });
              }}
            />
            <button
              type="button"
              className="stepper-btn"
              aria-label="Increase total"
              onClick={() => {
                setTotal((v) => v + 1);
                trackEvent('calc_interact', { page_mode: spec.engine });
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="target-chips-row">
        <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
          Target %:
        </span>
        {[75, 80, 85, 90].map((preset) => (
          <button
            key={preset}
            type="button"
            className={`chip-btn ${Math.round(effectiveTarget) === preset ? 'active' : ''}`}
            onClick={() => {
              setTarget(preset);
              if (spec.engine === 'home-multi' && homeMode === '75' && preset !== 75) {
                setHomeMode('standard');
              }
              trackEvent('target_preset_click', { target: preset, page_mode: spec.engine });
            }}
          >
            {preset}%
          </button>
        ))}
        <input
          type="number"
          inputMode="numeric"
          aria-label="Custom Target Percentage"
          min={1}
          max={100}
          value={effectiveTarget}
          onChange={(e) => {
            const val = Math.min(100, Math.max(1, Number(e.target.value || 75)));
            setTarget(val);
            if (spec.engine === 'home-multi' && homeMode === '75' && val !== 75) {
              setHomeMode('standard');
            }
          }}
          style={{
            width: 78,
            minHeight: 48,
            borderRadius: 12,
            border: '1.5px solid var(--border-strong)',
            textAlign: 'center',
            fontWeight: 700,
            fontFamily: 'var(--font-mono)',
          }}
        />
      </div>
    </>
  );

  return (
    <div className="hero-grid">
      <div className="calc-card animate-in">
        {/* Zone B: Hero Mode Switcher Pills + Internal Links */}
        <div className="mode-pills" role="navigation" aria-label="Calculator Modes">
          {spec.engine === 'home-multi' ? (
            <>
              <button
                type="button"
                className={`mode-pill ${homeMode === 'standard' ? 'active' : ''}`}
                onClick={() => setHomeMode('standard')}
              >
                Simple %
              </button>
              <button
                type="button"
                className={`mode-pill ${homeMode === '75' ? 'active' : ''}`}
                onClick={() => {
                  setHomeMode('75');
                  setTarget(75);
                }}
              >
                75% Target
              </button>
              <button
                type="button"
                className={`mode-pill ${homeMode === 'bunk' ? 'active' : ''}`}
                onClick={() => setHomeMode('bunk')}
              >
                Bunk Planner
              </button>
              <button
                type="button"
                className={`mode-pill ${homeMode === 'monthly' ? 'active' : ''}`}
                onClick={() => setHomeMode('monthly')}
              >
                Monthly Calendar
              </button>
              <Link to="/university-attendance-calculators/" className="mode-pill">
                University Rules →
              </Link>
            </>
          ) : (
            <>
              <Link to="/" className={`mode-pill ${spec.slug === '/' ? 'active' : ''}`}>
                Simple %
              </Link>
              <Link
                to="/75-attendance-calculator/"
                className={`mode-pill ${spec.slug === '/75-attendance-calculator/' ? 'active' : ''}`}
              >
                75% Rule
              </Link>
              <Link
                to="/bunk-calculator/"
                className={`mode-pill ${spec.slug === '/bunk-calculator/' ? 'active' : ''}`}
              >
                Bunk Planner
              </Link>
              <Link
                to="/monthly-attendance-calculator/"
                className={`mode-pill ${spec.slug === '/monthly-attendance-calculator/' ? 'active' : ''}`}
              >
                Monthly Calendar
              </Link>
              <Link
                to="/university-attendance-calculators/"
                className={`mode-pill ${spec.slug === '/university-attendance-calculators/' ? 'active' : ''}`}
              >
                Universities
              </Link>
            </>
          )}
        </div>

        {/* ENGINE 1: EXCEL & SHEETS FORMULA BUILDER */}
        {spec.engine === 'excel-builder' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div className="calc-inputs-grid">
              <div className="input-group">
                <label htmlFor="excel-platform">Spreadsheet Platform</label>
                <select
                  id="excel-platform"
                  className="text-input"
                  value={excelPlatform}
                  onChange={(e) => setExcelPlatform(e.target.value as 'excel' | 'sheets')}
                >
                  <option value="excel">Microsoft Excel (.xlsx)</option>
                  <option value="sheets">Google Sheets</option>
                </select>
              </div>
              <div className="input-group">
                <label htmlFor="excel-range">Attendance Cell Range</label>
                <input
                  id="excel-range"
                  type="text"
                  className="text-input"
                  value={excelRange}
                  onChange={(e) => setExcelRange(e.target.value || 'B2:AF2')}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={excelHalfDay}
                  onChange={(e) => setExcelHalfDay(e.target.checked)}
                />
                Include Half-Day (&quot;H&quot; = 0.5)
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={excelExcludeWO}
                  onChange={(e) => setExcelExcludeWO(e.target.checked)}
                />
                Exclude Weekly Off (&quot;WO&quot;)
              </label>
              {excelPlatform === 'sheets' && (
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={excelCheckboxes}
                    onChange={(e) => setExcelCheckboxes(e.target.checked)}
                  />
                  Google Sheets Checkboxes (TRUE)
                </label>
              )}
            </div>

            <div className="formula-box">
              <div style={{ fontSize: '0.78rem', color: '#A7F3D0', marginBottom: 6 }}>
                LIVE GENERATED FORMULA (Format Cell as Percentage %)
              </div>
              <div className="formula-highlight" style={{ wordBreak: 'break-all' }}>
                {generatedExcelFormula}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(generatedExcelFormula);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  } catch {
                    // ignore
                  }
                  trackEvent('excel_formula_copy', { platform: excelPlatform });
                }}
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
                {copied ? 'Formula Copied!' : '1-Click Copy Formula'}
              </button>
              <button type="button" className="btn btn-outline" onClick={downloadExcelCsv}>
                <Download size={17} /> Download .CSV Template
              </button>
            </div>
          </div>
        )}

        {/* ENGINE 2: HR, PAYROLL & BPO SHRINKAGE */}
        {spec.engine === 'hr-payroll' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div className="mode-pills" style={{ marginBottom: 4 }}>
              {[
                { id: 'salary', label: 'Salary Proration' },
                { id: 'cycle21', label: '21-to-20 Cycle' },
                { id: 'shrinkage', label: 'BPO Shrinkage %' },
                { id: 'overtime', label: 'Overtime (28d/Hr)' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`chip-btn ${hrMode === m.id ? 'active' : ''}`}
                  onClick={() => setHrMode(m.id as typeof hrMode)}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {(hrMode === 'salary' || hrMode === 'cycle21') && (
              <>
                <div className="calc-inputs-grid">
                  <div className="input-group">
                    <label htmlFor="hr-salary">Monthly Gross Salary</label>
                    <input
                      id="hr-salary"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={hrSalary}
                      onChange={(e) => setHrSalary(Math.max(0, Number(e.target.value || 0)))}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="hr-cycle">Cycle Days (e.g. 28 / 30 / 31)</label>
                    <input
                      id="hr-cycle"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={hrCycleDays}
                      onChange={(e) => setHrCycleDays(Math.max(1, Number(e.target.value || 30)))}
                    />
                  </div>
                </div>
                <div className="input-group">
                  <label htmlFor="hr-paid">Payable Days (Present + Paid Leaves + Half-Days)</label>
                  <input
                    id="hr-paid"
                    type="number"
                    step="0.5"
                    inputMode="decimal"
                    className="text-input"
                    value={hrPaidDays}
                    onChange={(e) => setHrPaidDays(Math.max(0, Number(e.target.value || 0)))}
                  />
                </div>
                <div className="calc-result-card">
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      {hrMode === 'cycle21' ? '21st–20th Cycle Payable Salary' : 'Prorated Net Salary'}
                    </div>
                    <div className="result-pct" style={{ color: 'var(--brand-primary)' }}>
                      {Math.round(hrSalary * (Math.min(hrPaidDays, hrCycleDays) / hrCycleDays)).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ fontWeight: 700, color: 'var(--text-body)' }}>
                    Attendance Ratio: {((Math.min(hrPaidDays, hrCycleDays) / hrCycleDays) * 100).toFixed(1)}%
                  </div>
                </div>
              </>
            )}

            {hrMode === 'shrinkage' && (
              <>
                <div className="calc-inputs-grid">
                  <div className="input-group">
                    <label htmlFor="hr-sched">Total Scheduled Roster Hours</label>
                    <input
                      id="hr-sched"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={hrSchedHours}
                      onChange={(e) => setHrSchedHours(Math.max(1, Number(e.target.value || 1)))}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="hr-lost">Total Lost Hours (Absent + Late + Breaks)</label>
                    <input
                      id="hr-lost"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={hrLostHours}
                      onChange={(e) => setHrLostHours(Math.max(0, Number(e.target.value || 0)))}
                    />
                  </div>
                </div>
                <div className="calc-result-card">
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      BPO Attendance Shrinkage %
                    </div>
                    <div className="result-pct" style={{ color: 'var(--brand-coral)' }}>
                      {((hrLostHours / hrSchedHours) * 100).toFixed(2)}%
                    </div>
                  </div>
                  <div style={{ fontWeight: 700, color: 'var(--status-safe)' }}>
                    Effective Adherence: {(100 - (hrLostHours / hrSchedHours) * 100).toFixed(2)}%
                  </div>
                </div>
              </>
            )}

            {hrMode === 'overtime' && (
              <>
                <div className="calc-inputs-grid">
                  <div className="input-group">
                    <label htmlFor="hr-ot-sal">Monthly Base Salary</label>
                    <input
                      id="hr-ot-sal"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={hrSalary}
                      onChange={(e) => setHrSalary(Math.max(0, Number(e.target.value || 0)))}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="hr-ot-hrs">Overtime Hours Logged</label>
                    <input
                      id="hr-ot-hrs"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={hrOtHours}
                      onChange={(e) => setHrOtHours(Math.max(0, Number(e.target.value || 0)))}
                    />
                  </div>
                </div>
                <div className="calc-inputs-grid">
                  <div className="input-group">
                    <label htmlFor="hr-ot-days">Month Divisor (28 / 30 Days)</label>
                    <input
                      id="hr-ot-days"
                      type="number"
                      className="text-input"
                      value={hrCycleDays}
                      onChange={(e) => setHrCycleDays(Math.max(1, Number(e.target.value || 28)))}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="hr-ot-mult">OT Multiplier (1.5x / 2x)</label>
                    <input
                      id="hr-ot-mult"
                      type="number"
                      step="0.25"
                      className="text-input"
                      value={hrOtMult}
                      onChange={(e) => setHrOtMult(Math.max(1, Number(e.target.value || 1.5)))}
                    />
                  </div>
                </div>
                <div className="calc-result-card">
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      Estimated Overtime Payout (8-hr Shift)
                    </div>
                    <div className="result-pct" style={{ color: 'var(--brand-primary)' }}>
                      {Math.round((hrSalary / (hrCycleDays * 8)) * hrOtMult * hrOtHours).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ fontWeight: 700 }}>
                    Hourly Base: {(hrSalary / (hrCycleDays * 8)).toFixed(2)}/hr
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ENGINE 3: MONTHLY CALENDAR GRID */}
        {(spec.engine === 'monthly-calendar' || (spec.engine === 'home-multi' && homeMode === 'monthly')) && (
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                Tap dates to cycle: Present (P) → Half-Day (0.5) → Absent (A) → Holiday (O)
              </span>
              <select
                aria-label="Days in month"
                value={daysInMonth}
                onChange={(e) => setDaysInMonth(Number(e.target.value))}
                style={{ padding: '6px 10px', borderRadius: 10, border: '1.5px solid var(--border-strong)', fontWeight: 700 }}
              >
                <option value={28}>28 Days (Feb)</option>
                <option value={30}>30 Days</option>
                <option value={31}>31 Days</option>
              </select>
            </div>
            <div className="calendar-grid">
              {dayStates.slice(0, daysInMonth).map((st, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => cycleDayState(idx)}
                  className={`cal-day-btn state-${st}`}
                  title={`Day ${idx + 1}: ${st === 'H' ? 'Half-Day (0.5)' : st === 'P' ? 'Present' : st === 'A' ? 'Absent' : 'Holiday/Off'}`}
                >
                  <span>{idx + 1}</span>
                  <span style={{ fontSize: '0.7rem' }}>{st === 'H' ? '0.5' : st}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ENGINE 4: STUDENT & CLASS REGISTER DUAL TAB */}
        {spec.engine === 'student-class' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div className="mode-pills" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`chip-btn ${classTab === 'register' ? 'active' : ''}`}
                onClick={() => setClassTab('register')}
              >
                Whole Class Register
              </button>
              <button
                type="button"
                className={`chip-btn ${classTab === 'single' ? 'active' : ''}`}
                onClick={() => setClassTab('single')}
              >
                Single Student Term %
              </button>
              <button
                type="button"
                className={`chip-btn ${classTab === 'nar' ? 'active' : ''}`}
                onClick={() => setClassTab('nar')}
              >
                Net Attendance Ratio (Class 10)
              </button>
            </div>

            {classTab === 'single' && renderStandardInputs()}

            {classTab === 'register' && (
              <>
                <div className="calc-inputs-grid">
                  <div className="input-group">
                    <label htmlFor="reg-sd">Total Student-Days Present</label>
                    <input
                      id="reg-sd"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={regStudentDays}
                      onChange={(e) => setRegStudentDays(Math.max(0, Number(e.target.value || 0)))}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="reg-roll">Average No. on Roll</label>
                    <input
                      id="reg-roll"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={regOnRoll}
                      onChange={(e) => setRegOnRoll(Math.max(1, Number(e.target.value || 1)))}
                    />
                  </div>
                </div>
                <div className="input-group">
                  <label htmlFor="reg-wd">Working Days in Month</label>
                  <input
                    id="reg-wd"
                    type="number"
                    inputMode="numeric"
                    className="text-input"
                    value={regWorkDays}
                    onChange={(e) => setRegWorkDays(Math.max(1, Number(e.target.value || 1)))}
                  />
                </div>
                <div className="calc-result-card">
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      Whole Class Register Average
                    </div>
                    <div className="result-pct" style={{ color: 'var(--brand-primary)' }}>
                      {((regStudentDays / (regOnRoll * regWorkDays)) * 100).toFixed(2)}%
                    </div>
                  </div>
                  <div style={{ fontWeight: 700 }}>
                    Avg Daily Attendance: {(regStudentDays / regWorkDays).toFixed(1)} students/day
                  </div>
                </div>
              </>
            )}

            {classTab === 'nar' && (
              <>
                <div className="calc-inputs-grid">
                  <div className="input-group">
                    <label htmlFor="nar-att">Children Age 14–15 Attending School</label>
                    <input
                      id="nar-att"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={narAttending}
                      onChange={(e) => setNarAttending(Math.max(0, Number(e.target.value || 0)))}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="nar-tot">Total Children Age 14–15 in Area</label>
                    <input
                      id="nar-tot"
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      value={narTotalCohort}
                      onChange={(e) => setNarTotalCohort(Math.max(1, Number(e.target.value || 1)))}
                    />
                  </div>
                </div>
                <div className="calc-result-card">
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      Net Attendance Ratio (Class 10 Economics)
                    </div>
                    <div className="result-pct" style={{ color: 'var(--brand-primary)' }}>
                      {((narAttending / narTotalCohort) * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div style={{ fontWeight: 600 }}>Age Cohort: 14–15 Years</div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ENGINE 5: MULTI-SUBJECT ROWS (SAVEETHA, SRM, VIT, LPU) */}
        {(spec.engine === 'saveetha' || spec.engine === 'srm' || spec.engine === 'lpu-ums') && (
          <div style={{ display: 'grid', gap: 12 }}>
            {spec.engine === 'saveetha' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button
                  type="button"
                  className={`chip-btn ${target === 80 ? 'active' : ''}`}
                  onClick={() => setTarget(80)}
                >
                  80% Saveetha Standard
                </button>
                <button
                  type="button"
                  className={`chip-btn ${target === 75 ? 'active' : ''}`}
                  onClick={() => setTarget(75)}
                >
                  75% Condonation Mode
                </button>
              </div>
            )}
            {subjects.map((row) => {
              const rowRes = calculateAttendance(
                row.attended + (spec.engine === 'srm' ? 0 : row.extra),
                row.total,
                effectiveTarget
              );
              return (
                <div
                  key={row.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.4fr 1fr 1fr 0.9fr auto',
                    gap: 8,
                    alignItems: 'end',
                    background: 'var(--bg-canvas)',
                    padding: 10,
                    borderRadius: 12,
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="input-group">
                    <label>Course</label>
                    <input
                      type="text"
                      className="text-input"
                      style={{ minHeight: 42, padding: '6px 10px' }}
                      value={row.name}
                      onChange={(e) =>
                        setSubjects((prev) =>
                          prev.map((s) => (s.id === row.id ? { ...s, name: e.target.value } : s))
                        )
                      }
                    />
                  </div>
                  <div className="input-group">
                    <label>Attended</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      style={{ minHeight: 42, padding: '6px 10px' }}
                      value={row.attended}
                      onChange={(e) =>
                        setSubjects((prev) =>
                          prev.map((s) =>
                            s.id === row.id ? { ...s, attended: Math.max(0, Number(e.target.value || 0)) } : s
                          )
                        )
                      }
                    />
                  </div>
                  <div className="input-group">
                    <label>Conducted</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      className="text-input"
                      style={{ minHeight: 42, padding: '6px 10px' }}
                      value={row.total}
                      onChange={(e) =>
                        setSubjects((prev) =>
                          prev.map((s) =>
                            s.id === row.id ? { ...s, total: Math.max(0, Number(e.target.value || 0)) } : s
                          )
                        )
                      }
                    />
                  </div>
                  {spec.engine !== 'srm' ? (
                    <div className="input-group">
                      <label>{spec.engine === 'lpu-ums' ? 'Duty Leave' : 'OD / ML'}</label>
                      <input
                        type="number"
                        inputMode="numeric"
                        className="text-input"
                        style={{ minHeight: 42, padding: '6px 10px' }}
                        value={row.extra}
                        onChange={(e) =>
                          setSubjects((prev) =>
                            prev.map((s) =>
                              s.id === row.id ? { ...s, extra: Math.max(0, Number(e.target.value || 0)) } : s
                            )
                          )
                        }
                      />
                    </div>
                  ) : (
                    <div style={{ fontWeight: 800, fontSize: '0.84rem', paddingBottom: 10 }}>
                      {rowRes.valid
                        ? `${formatPct(rowRes.percentage)} (${
                            rowRes.neededClasses > 0 ? `-${rowRes.neededClasses} req` : `+${rowRes.safeBunks} margin`
                          })`
                        : 'Invalid'}
                    </div>
                  )}
                  <button
                    type="button"
                    aria-label="Remove subject"
                    onClick={() =>
                      setSubjects((prev) => (prev.length > 1 ? prev.filter((s) => s.id !== row.id) : prev))
                    }
                    style={{
                      minWidth: 42,
                      minHeight: 42,
                      borderRadius: 10,
                      border: '1px solid var(--border-subtle)',
                      background: '#fff',
                      cursor: 'pointer',
                      color: 'var(--status-danger)',
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() =>
                setSubjects((prev) => [
                  ...prev,
                  { id: String(Date.now()), name: `Course ${prev.length + 1}`, attended: 30, total: 40, extra: 0 },
                ])
              }
            >
              <Plus size={16} /> Add Another Subject Row
            </button>
          </div>
        )}

        {/* ENGINE 6: KL UNIVERSITY L-T-P-S */}
        {spec.engine === 'kl-ltps' && (
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className={`chip-btn ${target === 85 ? 'active' : ''}`} onClick={() => setTarget(85)}>
                85% KLU Norm
              </button>
              <button type="button" className={`chip-btn ${target === 75 ? 'active' : ''}`} onClick={() => setTarget(75)}>
                75% Condonation Band
              </button>
            </div>
            <div className="calc-inputs-grid">
              {[
                { label: 'Lecture (L)', attKey: 'lAtt', totKey: 'lTot' },
                { label: 'Tutorial (T)', attKey: 'tAtt', totKey: 'tTot' },
                { label: 'Practical (P)', attKey: 'pAtt', totKey: 'pTot' },
                { label: 'Skill (S)', attKey: 'sAtt', totKey: 'sTot' },
              ].map((comp) => (
                <div
                  key={comp.label}
                  style={{
                    padding: 10,
                    background: 'var(--bg-canvas)',
                    borderRadius: 12,
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: '0.84rem', marginBottom: 6 }}>{comp.label}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <input
                      type="number"
                      inputMode="numeric"
                      aria-label={`${comp.label} Attended`}
                      className="text-input"
                      style={{ minHeight: 42 }}
                      value={ltps[comp.attKey as keyof typeof ltps]}
                      onChange={(e) =>
                        setLtps((prev) => ({ ...prev, [comp.attKey]: Math.max(0, Number(e.target.value || 0)) }))
                      }
                    />
                    <input
                      type="number"
                      inputMode="numeric"
                      aria-label={`${comp.label} Total`}
                      className="text-input"
                      style={{ minHeight: 42 }}
                      value={ltps[comp.totKey as keyof typeof ltps]}
                      onChange={(e) =>
                        setLtps((prev) => ({ ...prev, [comp.totKey]: Math.max(0, Number(e.target.value || 0)) }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENGINE 7: STANDARD / 75% / BUNK / VIT / UNI-HUB / FORMULA / HINGLISH */}
        {(spec.engine === 'home-multi' && homeMode !== 'monthly') ||
        spec.engine === 'target-75' ||
        spec.engine === 'bunk-planner' ||
        spec.engine === 'vit-ffcs' ||
        spec.engine === 'university-hub' ||
        spec.engine === 'formula-solver' ||
        spec.engine === 'hinglish' ? (
          <>
            {spec.engine === 'hinglish' && (
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <button
                  type="button"
                  className={`chip-btn ${lang === 'hinglish' ? 'active' : ''}`}
                  onClick={() => setLang('hinglish')}
                >
                  Hinglish (Kul / Present Din)
                </button>
                <button
                  type="button"
                  className={`chip-btn ${lang === 'english' ? 'active' : ''}`}
                  onClick={() => setLang('english')}
                >
                  English Labels
                </button>
              </div>
            )}

            {spec.engine === 'university-hub' && (
              <div className="input-group" style={{ marginBottom: 14 }}>
                <label htmlFor="uni-preset">Select University Preset</label>
                <select
                  id="uni-preset"
                  className="text-input"
                  value={selectedUni}
                  onChange={(e) => {
                    const found = UNIVERSITY_PRESETS.find((u) => u.id === e.target.value);
                    setSelectedUni(e.target.value);
                    if (found) setTarget(found.target);
                  }}
                >
                  {UNIVERSITY_PRESETS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {renderStandardInputs()}

            {/* VIT FFCS Upcoming Forecast */}
            {spec.engine === 'vit-ffcs' && (
              <div
                style={{
                  marginTop: 14,
                  padding: 12,
                  borderRadius: 14,
                  background: 'var(--bg-mint-soft)',
                  border: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
                  <strong style={{ fontSize: '0.88rem' }}>FFCS Upcoming Classes Forecast</strong>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', fontWeight: 700 }}>
                    <input
                      type="checkbox"
                      checked={vitIsLab}
                      onChange={(e) => setVitIsLab(e.target.checked)}
                    />
                    2-Hour Lab Slot Mode (2x weight)
                  </label>
                </div>
                <div className="calc-inputs-grid">
                  <div className="input-group">
                    <label htmlFor="vit-att">Upcoming Classes to Attend</label>
                    <input
                      id="vit-att"
                      type="number"
                      min={0}
                      className="text-input"
                      value={vitUpcomingAttend}
                      onChange={(e) => setVitUpcomingAttend(Math.max(0, Number(e.target.value || 0)))}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="vit-miss">Upcoming Classes to Skip</label>
                    <input
                      id="vit-miss"
                      type="number"
                      min={0}
                      className="text-input"
                      value={vitUpcomingMiss}
                      onChange={(e) => setVitUpcomingMiss(Math.max(0, Number(e.target.value || 0)))}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Bunk Slider Simulator */}
            {(spec.engine === 'bunk-planner' || (spec.engine === 'home-multi' && homeMode === 'bunk')) && (
              <div
                style={{
                  marginTop: 14,
                  padding: 14,
                  borderRadius: 14,
                  background: 'var(--bg-coral-soft)',
                  border: '1px solid #FED7AA',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem' }}>
                  <label htmlFor="skip-slider">Skip X Classes Simulator: {skipCount} class(es)</label>
                  <span>
                    Projected: {bunkSimResult.valid ? formatPct(bunkSimResult.percentage) : '—'}
                  </span>
                </div>
                <input
                  id="skip-slider"
                  type="range"
                  min={0}
                  max={25}
                  value={skipCount}
                  onChange={(e) => {
                    setSkipCount(Number(e.target.value));
                    trackEvent('bunk_slider_move', { skip: Number(e.target.value) });
                  }}
                  style={{ width: '100%', accentColor: 'var(--brand-coral)', marginTop: 8 }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, fontSize: '0.84rem' }}>
                  <label htmlFor="classes-week" style={{ fontWeight: 700 }}>
                    Classes/Week:
                  </label>
                  <input
                    id="classes-week"
                    type="number"
                    min={1}
                    max={60}
                    value={classesPerWeek}
                    onChange={(e) => setClassesPerWeek(Math.max(1, Number(e.target.value || 20)))}
                    style={{ width: 64, padding: '4px 8px', borderRadius: 8, border: '1px solid var(--border-strong)' }}
                  />
                  <span>
                    ≈ {(result.safeBunks / Math.max(1, classesPerWeek)).toFixed(1)} week(s) of safe bunk budget
                  </span>
                </div>
              </div>
            )}

            {/* 75% of X Days quick converter */}
            {spec.engine === 'target-75' && (
              <div
                style={{
                  marginTop: 14,
                  padding: 12,
                  borderRadius: 14,
                  background: 'var(--bg-mint-soft)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <label htmlFor="x-days-input" style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                    75% of X Days Converter:
                  </label>
                  <input
                    id="x-days-input"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    value={xDays}
                    onChange={(e) => setXDays(Math.max(1, Number(e.target.value || 1)))}
                    style={{
                      width: 78,
                      padding: '6px 10px',
                      borderRadius: 10,
                      border: '1.5px solid var(--border-strong)',
                      fontWeight: 700,
                    }}
                  />
                </div>
                <strong style={{ color: 'var(--brand-primary)' }}>
                  Need {Math.ceil(xDays * 0.75)} days (Max {xDays - Math.ceil(xDays * 0.75)} absences)
                </strong>
              </div>
            )}

            {/* Formula Live Substituted Solver */}
            {spec.engine === 'formula-solver' && (
              <div className="formula-box" style={{ marginTop: 14 }}>
                <div style={{ fontSize: '0.78rem', color: '#A7F3D0', marginBottom: 4 }}>
                  LIVE SUBSTITUTED EQUATION
                </div>
                <div className="formula-highlight">
                  ({derivedCounts.att} ÷ {derivedCounts.tot || 1}) × 100 = {formatPct(result.percentage)}
                </div>
                <div style={{ fontSize: '0.84rem', marginTop: 6, color: '#D1FAE5' }}>
                  {result.percentage < effectiveTarget
                    ? `Recovery: ceil((${(effectiveTarget / 100).toFixed(2)} × ${derivedCounts.tot} − ${derivedCounts.att}) ÷ ${(1 - effectiveTarget / 100).toFixed(2)}) = ${result.neededClasses} classes`
                    : `Safe Bunks: floor((${derivedCounts.att} ÷ ${(effectiveTarget / 100).toFixed(2)}) − ${derivedCounts.tot}) = ${result.safeBunks} classes`}
                </div>
              </div>
            )}
          </>
        ) : null}

        {/* LIVE RESULT PANEL (Standard, Bunk, Monthly, University, Formula, Hinglish) */}
        {spec.engine !== 'excel-builder' &&
          spec.engine !== 'hr-payroll' &&
          !(spec.engine === 'student-class' && classTab !== 'single') && (
            <div
              className={`calc-result-card ${
                result.status === 'warn' ? 'status-warn' : result.status === 'danger' ? 'status-danger' : ''
              }`}
              aria-live="polite"
            >
              {!result.valid ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--status-danger)', fontWeight: 700 }}>
                    <XCircle size={22} style={{ flexShrink: 0 }} />
                    <span>{result.error}</span>
                  </div>
                  <button type="button" className="btn btn-outline btn-sm" onClick={handleReset}>
                    <RotateCcw size={14} /> Fix &amp; Reset
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span className="result-pct">{formatPct(result.percentage)}</span>
                      <span className={`status-badge ${statusBadgeClass}`}>
                        {result.status === 'safe' && <CheckCircle2 size={15} />}
                        {result.status === 'warn' && <AlertTriangle size={15} />}
                        {result.status === 'danger' && <XCircle size={15} />}
                        {result.status === 'safe'
                          ? `Safe (≥ ${effectiveTarget}%)`
                          : result.status === 'warn'
                          ? 'Borderline'
                          : 'Shortage'}
                      </span>
                    </div>
                    <p style={{ margin: '8px 0 0', fontWeight: 700, color: 'var(--text-ink)' }}>
                      {result.summaryText}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: '0.86rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    <div>Attended: {derivedCounts.att}</div>
                    <div>Conducted: {derivedCounts.tot}</div>
                  </div>
                </>
              )}
            </div>
          )}

        {/* ACTION BAR: Reset, Copy/Share, Install Free App (Offline) */}
        <div className="calc-actions-bar">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleReset}>
              <RotateCcw size={15} /> Reset
            </button>
            <button type="button" className="btn btn-emerald btn-sm" onClick={handleShareCopy}>
              {copied ? <Check size={15} /> : <Share2 size={15} />}
              {copied ? 'Summary Copied!' : 'Copy / Share Result'}
            </button>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleInstallPwa}>
            <Smartphone size={15} /> Install Free App (Offline)
          </button>
        </div>
        {pwaInstalledHint && (
          <p style={{ margin: '8px 0 0', fontSize: '0.82rem', color: 'var(--brand-primary)', fontWeight: 600 }}>
            {pwaInstalledHint}
          </p>
        )}
      </div>

      {/* RIGHT PANEL: LIVE SVG GAUGE + TRANSPARENT HERO ILLUSTRATION */}
      <div className="hero-visual-panel animate-in">
        <LiveDonutGauge
          percentage={result.valid ? result.percentage : null}
          target={effectiveTarget}
          status={result.status}
          label={spec.shortName}
        />
        <img
          src={spec.illustrationHero}
          alt={spec.illustrationHeroAlt}
          width={600}
          height={450}
          className="float-illustration"
          style={{ maxWidth: 250, width: '100%', height: 'auto' }}
        />
        <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--brand-primary)' }}>100% Client-Side:</strong> Calculations run
          instantly in browser memory with zero data stored on servers.
        </div>
      </div>
    </div>
  );
};
