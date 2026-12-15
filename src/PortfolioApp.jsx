    const { useState, useMemo, useRef, useEffect } = React;

    // =========================================================================
    // 1. HARBOURVIEW BRD v2.4 SPECIFICATIONS (FR-00 TO FR-13)
    // =========================================================================
    const BRD_SPECS_VERBATIM = [
      { id: 'FR-00', title: 'Dual-Surface Architecture', text: 'External Patient/Carer SMS magic-link form + One unified internal clinical portal with RBAC views for Intake RN and Surgeon.' },
      { id: 'FR-01', title: 'Access & Draft Persistence', text: 'SMS magic link at T-14 Days with auto-save for paused financial steps.' },
      { id: 'FR-02', title: 'Proxy / Carer Governance', text: 'Completed By selector (Patient, Carer / Family Member, Legal Guardian); non-guardian Carers lock Part B consent for Day-0 ward sign-off.' },
      { id: 'FR-03', title: 'PMS Auto-Fill & Provenance', text: 'Pre-populated demographics, Medicare/DVA, and 12-month GP referral checks with provenance tags.' },
      { id: 'FR-04', title: 'Human-in-the-Loop PMS Sync', text: 'Side-by-side RN diff approval queue protecting master PMS data.' },
      { id: 'FR-05', title: 'Hard Clinical Safety Gates', text: 'Anticoagulant (Apixaban/Warfarin) and contrast allergy holds + mandatory day-surgery escort validation.' },
      { id: 'FR-06', title: 'Surgeon-First Consent & APP Privacy', text: 'Surgeon-locked Part A scope/laterality + unbundled APP Privacy and My Health Record toggles.' },
      { id: 'FR-07', title: 'Unified Billing, ECLIPSE/DVA & 2026 AoB', text: 'Surgeon + Anaesthetist MBS estimates, ECLIPSE OEC states, DVA Gold $0 no-gap routing, IFC (>$0), and 2026 episodic AoB sign-off.' },
      { id: 'FR-08', title: 'T-1 Day Fasting & 24h Micro-Check', text: 'T-1 Day (2:00 PM) fasting window SMS + 1-tap wellness micro-check auto-downgrading "Yes" replies to LATE CHANGE.' },
      { id: 'FR-09', title: 'Compact Interactive Readiness Bar', text: 'Single-line 4-pillar jump-bar scrolling directly to flagged accordions.' },
      { id: 'FR-10', title: 'Progressive Accordions & RN Assisted Entry', text: 'Collapsible 4-section accordions supporting phone-assisted triage entry and live validation.' },
      { id: 'FR-11', title: 'Outdated Identity / Maiden Name Governance', text: 'Retains prior surname as Previous / Maiden Name (AKA) while verifying updated Medicare/DVA cards.' },
      { id: 'FR-12', title: 'Surgeon Theatre List & Pre-Op Drawer', text: 'Scannable Daily Theatre List with clickable rows opening a read-only Pre-Op Governance Drawer (Confirm Part A Surgical Scope).' },
      { id: 'FR-13', title: 'WCAG 2.2 AA & DDA Accessibility', text: '>= 4.5:1 contrast ratios, >= 44x44px touch targets, full ARIA accordion/dialog/live-region semantics, keyboard Escape dismissal, and plain-English consent copy.' }
    ];

    // =========================================================================
    // 4. PLAYABLE WEEKEND AI LAB MINI-GAME ("WEEKEND MODE: BLOCKER & SPARK CATCHER")
    // =========================================================================
    function WeekendSnackGame({ onHighFive }) {
      const canvasRef = useRef(null);
      const containerRef = useRef(null);
      const [phase, setPhase] = useState('idle'); // 'idle' | 'playing' | 'gameover'
      const [score, setScore] = useState(0);
      const [bestScore, setBestScore] = useState(0);
      const [lives, setLives] = useState(3);
      const [isNewBest, setIsNewBest] = useState(false);
      const [dodgedCount, setDodgedCount] = useState(0);

      const keysRef = useRef({ left: false, right: false });
      const stateRef = useRef({
        running: false,
        playerX: 160,
        items: [],
        particles: [],
        popups: [],
        score: 0,
        best: 0,
        lives: 3,
        dodged: 0,
        shakeFrames: 0,
        highFived: false,
        frame: 0
      });

      const clearCanvasSurface = React.useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }, []);

      const syncCanvasSize = React.useCallback(() => {
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return;
        const nextW = Math.max(220, Math.round(container.clientWidth || 320));
        const nextH = Math.max(235, Math.round(container.clientHeight || 235));
        if (canvas.width !== nextW || canvas.height !== nextH) {
          const prevW = canvas.width || nextW;
          canvas.width = nextW;
          canvas.height = nextH;
          if (stateRef.current.running) {
            stateRef.current.playerX = Math.max(44, Math.min(nextW - 44, (stateRef.current.playerX / prevW) * nextW));
          } else {
            stateRef.current.playerX = nextW / 2;
          }
        }
      }, []);

      // Dynamically keep canvas dimensions synced with its stretched container
      useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        syncCanvasSize();
        let ro;
        if (typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver(() => syncCanvasSize());
          ro.observe(container);
        }
        window.addEventListener('resize', syncCanvasSize);
        return () => {
          if (ro) ro.disconnect();
          window.removeEventListener('resize', syncCanvasSize);
        };
      }, [syncCanvasSize]);

      const startGame = () => {
        syncCanvasSize();
        const canvas = canvasRef.current;
        if (!canvas) return;
        stateRef.current.playerX = canvas.width / 2;
        stateRef.current.items = [];
        stateRef.current.particles = [];
        stateRef.current.popups = [];
        stateRef.current.score = 0;
        stateRef.current.lives = 3;
        stateRef.current.dodged = 0;
        stateRef.current.shakeFrames = 0;
        stateRef.current.highFived = false;
        stateRef.current.frame = 0;
        stateRef.current.running = true;
        setScore(0);
        setLives(3);
        setIsNewBest(false);
        setDodgedCount(0);
        setPhase('playing');
      };

      const quitToStart = React.useCallback(() => {
        stateRef.current.running = false;
        stateRef.current.items = [];
        stateRef.current.particles = [];
        stateRef.current.popups = [];
        stateRef.current.score = 0;
        stateRef.current.lives = 3;
        stateRef.current.dodged = 0;
        stateRef.current.shakeFrames = 0;
        keysRef.current.left = false;
        keysRef.current.right = false;
        clearCanvasSurface();
        setScore(0);
        setLives(3);
        setIsNewBest(false);
        setDodgedCount(0);
        setPhase('idle');
      }, [clearCanvasSurface]);

      // Keyboard Left/Right arrow controls + Escape to quit during active play
      useEffect(() => {
        if (phase !== 'playing') return;
        const onKeyDown = (e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            quitToStart();
          } else if (e.key === 'ArrowLeft') {
            keysRef.current.left = true;
            e.preventDefault();
          } else if (e.key === 'ArrowRight') {
            keysRef.current.right = true;
            e.preventDefault();
          }
        };
        const onKeyUp = (e) => {
          if (e.key === 'ArrowLeft') keysRef.current.left = false;
          if (e.key === 'ArrowRight') keysRef.current.right = false;
        };
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);
        return () => {
          keysRef.current.left = false;
          keysRef.current.right = false;
          window.removeEventListener('keydown', onKeyDown);
          window.removeEventListener('keyup', onKeyUp);
        };
      }, [phase, quitToStart]);

      useEffect(() => {
        if (phase !== 'playing') return;
        syncCanvasSize();
        let animId;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const sparks = [
          { icon: '✨', label: 'AI Prompt' },
          { icon: '☕', label: 'Flat White' },
          { icon: '🎨', label: 'Token' }
        ];
        const blockers = [
          { icon: '📅', label: 'Unplanned Sync' },
          { icon: '⚠️', label: 'Scope Creep' },
          { icon: '🐛', label: 'Bug' }
        ];

        const spawnParticles = (x, y, colors) => {
          for (let p = 0; p < 8; p++) {
            const angle = (Math.PI * 2 * p) / 8 + Math.random() * 0.4;
            const speed = 1.2 + Math.random() * 2.2;
            stateRef.current.particles.push({
              x,
              y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              life: 1,
              color: colors[p % colors.length]
            });
          }
        };

        const loop = () => {
          if (!stateRef.current.running) return;
          const st = stateRef.current;
          st.frame += 1;

          // Keyboard movement
          const keySpeed = 5.6;
          if (keysRef.current.left) st.playerX -= keySpeed;
          if (keysRef.current.right) st.playerX += keySpeed;

          const platformW = 76;
          const platformH = 8;
          const avatarRadius = 17;
          const clampedX = Math.max(platformW / 2 + 8, Math.min(canvas.width - platformW / 2 - 8, st.playerX));
          st.playerX = clampedX;
          const platformY = canvas.height - 18;
          const avatarCenterY = platformY - 12;

          ctx.save();
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // Playful screen shake on blocker hit
          if (st.shakeFrames > 0) {
            const dx = (Math.random() - 0.5) * 7;
            const dy = (Math.random() - 0.5) * 5;
            ctx.translate(dx, dy);
            st.shakeFrames -= 1;
          }

          // Subtle architectural dot grid
          ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
          for (let gx = 16; gx < canvas.width; gx += 24) {
            for (let gy = 40; gy < canvas.height; gy += 24) {
              ctx.fillRect(gx, gy, 1.5, 1.5);
            }
          }

          // Spawn sparks (~68%) and blockers (~32%)
          if (Math.random() < 0.042) {
            const isBlocker = Math.random() < 0.32;
            const pool = isBlocker ? blockers : sparks;
            const pick = pool[Math.floor(Math.random() * pool.length)];
            st.items.push({
              x: 22 + Math.random() * (canvas.width - 44),
              y: 38,
              speed: (isBlocker ? 1.85 : 1.65) + Math.random() * 1.15,
              icon: pick.icon,
              type: isBlocker ? 'blocker' : 'spark'
            });
          }

          // Draw subtle glowing teal platform bar
          const isHitFlash = st.shakeFrames > 0;
          ctx.save();
          ctx.shadowColor = isHitFlash ? 'rgba(248, 113, 113, 0.8)' : 'rgba(45, 212, 191, 0.75)';
          ctx.shadowBlur = 12;
          ctx.fillStyle = isHitFlash ? '#991B1B' : '#0F4C5C';
          ctx.strokeStyle = isHitFlash ? '#FCA5A5' : '#2DD4BF';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(clampedX - platformW / 2, platformY, platformW, platformH, 4);
          ctx.fill();
          ctx.stroke();

          // Draw circular avatar badge with 👩🏻‍💻 emoji centered on platform
          ctx.shadowBlur = 10;
          ctx.fillStyle = isHitFlash ? '#7F1D1D' : '#0F172A';
          ctx.strokeStyle = isHitFlash ? '#FCA5A5' : '#2DD4BF';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(clampedX, avatarCenterY, avatarRadius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          ctx.font = '20px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('👩🏻‍💻', clampedX, avatarCenterY + 1);

          // Update & draw falling items
          ctx.font = '18px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          let endedThisFrame = false;

          for (let i = st.items.length - 1; i >= 0; i--) {
            const item = st.items[i];
            item.y += item.speed;

            // Subtle halo behind blockers for visual distinction
            if (item.type === 'blocker') {
              ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
              ctx.beginPath();
              ctx.arc(item.x, item.y, 13, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.fillText(item.icon, item.x, item.y);

            const hit =
              item.y + 9 >= avatarCenterY - avatarRadius &&
              item.y - 8 <= platformY + platformH + 4 &&
              Math.abs(item.x - clampedX) <= platformW / 2 + 8;

            if (hit) {
              if (item.type === 'spark') {
                st.score += 10;
                setScore(st.score);
                spawnParticles(item.x, avatarCenterY - 8, ['#2DD4BF', '#FBBF24', '#FFFFFF']);
                st.popups.push({ x: item.x, y: avatarCenterY - 18, text: '+10', color: '#2DD4BF', life: 1 });

                if (st.score > st.best) {
                  st.best = st.score;
                  setBestScore(st.best);
                  setIsNewBest(true);
                }
                if (!st.highFived && st.score >= 50 && onHighFive) {
                  st.highFived = true;
                  onHighFive();
                }
              } else {
                st.lives -= 1;
                st.shakeFrames = 10;
                setLives(st.lives);
                spawnParticles(item.x, avatarCenterY - 8, ['#F87171', '#FBBF24', '#FFFFFF']);
                st.popups.push({ x: item.x, y: avatarCenterY - 18, text: '-1 ❤️', color: '#F87171', life: 1 });

                if (st.lives <= 0) {
                  st.running = false;
                  endedThisFrame = true;
                  setDodgedCount(st.dodged);
                  setPhase('gameover');
                }
              }
              st.items.splice(i, 1);
              if (endedThisFrame) break;
              continue;
            }

            if (item.y > canvas.height + 18) {
              if (item.type === 'blocker') {
                st.dodged += 1;
              }
              st.items.splice(i, 1);
            }
          }

          if (endedThisFrame) {
            st.items = [];
            st.particles = [];
            st.popups = [];
            ctx.restore();
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return;
          }

          // Update & draw particles
          for (let p = st.particles.length - 1; p >= 0; p--) {
            const pt = st.particles[p];
            pt.x += pt.vx;
            pt.y += pt.vy;
            pt.life -= 0.045;
            if (pt.life <= 0) {
              st.particles.splice(p, 1);
              continue;
            }
            ctx.globalAlpha = pt.life;
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;

          // Update & draw floating score popups
          ctx.font = '700 11px "JetBrains Mono", monospace';
          for (let u = st.popups.length - 1; u >= 0; u--) {
            const pop = st.popups[u];
            pop.y -= 0.9;
            pop.life -= 0.035;
            if (pop.life <= 0) {
              st.popups.splice(u, 1);
              continue;
            }
            ctx.globalAlpha = pop.life;
            ctx.fillStyle = pop.color;
            ctx.fillText(pop.text, pop.x, pop.y);
          }
          ctx.globalAlpha = 1;
          ctx.restore();

          if (st.running) {
            animId = requestAnimationFrame(loop);
          }
        };

        animId = requestAnimationFrame(loop);
        return () => {
          stateRef.current.running = false;
          cancelAnimationFrame(animId);
        };
      }, [phase, syncCanvasSize]);

      const handlePointerMove = (clientX) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        stateRef.current.playerX = clientX - rect.left;
      };

      return (
        <div className="flex-1 h-full flex flex-col gap-3.5">
          {/* Header Row + Title */}
          <div className="shrink-0">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 font-mono-jb text-[10px] font-bold tracking-wide truncate">
                WEEKEND AI LAB · PLAYABLE PROTOTYPE
              </span>
              <div className="flex items-center gap-1.5 font-mono-jb text-[11px] shrink-0">
                <span className="text-slate-600 whitespace-nowrap">
                  Best: <strong className="text-[#0F172A]">{bestScore}</strong>
                </span>
                <button
                  type="button"
                  onClick={phase === 'idle' ? startGame : quitToStart}
                  aria-label="Reset Weekend Mode game"
                  title="Reset game"
                  className="w-7 h-7 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#0F4C5C] flex items-center justify-center text-xs font-bold transition cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
                >
                  ↻
                </button>
              </div>
            </div>

            <h2 className="font-jakarta text-base font-extrabold text-[#0F172A] leading-snug">
              Weekend Mode: Blocker &amp; Spark Catcher
            </h2>
          </div>

          {/* Stretched Dark Architectural Game Arena */}
          <div
            ref={containerRef}
            tabIndex={0}
            aria-label="Weekend Mode: Blocker and Spark Catcher game canvas. Move with mouse, touch, or Left and Right arrow keys. Press Escape to quit."
            className="relative flex-1 min-h-[235px] w-full rounded-xl bg-slate-950 border border-slate-800 overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
          >
            <canvas
              ref={canvasRef}
              onMouseMove={(e) => handlePointerMove(e.clientX)}
              onTouchMove={(e) => e.touches[0] && handlePointerMove(e.touches[0].clientX)}
              className="w-full h-full block cursor-pointer"
            />

            {/* Live In-Canvas HUD During Play (Left: Score + Lives | Right: Quit) */}
            {phase === 'playing' && (
              <div className="pointer-events-none absolute top-2 left-2.5 right-2.5 flex items-center justify-between gap-2 font-mono-jb text-[11px] font-semibold">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-1 rounded-md bg-slate-900/85 border border-slate-700/80 text-teal-300 whitespace-nowrap">
                    Score: <strong className="text-white">{score}</strong>
                  </span>
                  <span
                    className="px-2 py-1 rounded-md bg-slate-900/85 border border-slate-700/80 text-slate-200 whitespace-nowrap"
                    aria-label={`Lives remaining: ${lives}`}
                  >
                    {'❤️'.repeat(Math.max(0, lives))}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={quitToStart}
                  aria-label="Quit game and return to start screen"
                  title="Quit (ESC)"
                  className="pointer-events-auto min-h-[36px] px-2.5 text-xs rounded-lg bg-slate-800/95 hover:bg-slate-700 text-white border border-slate-500/80 font-mono-jb font-bold shadow transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
                >
                  Quit
                </button>
              </div>
            )}

            {/* Idle Start Screen with Scannable Micro-Onboarding */}
            {phase === 'idle' && (
              <div className="absolute inset-0 bg-slate-950/92 flex flex-col items-center justify-center text-center px-3.5 py-3">
                <div className="w-full max-w-[300px] space-y-1.5 text-[11px] leading-snug mb-3.5">
                  <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5 text-slate-200">
                    <span className="font-mono-jb font-bold text-teal-300">Catch (+10):</span>{' '}
                    <span>✨ AI Prompt · ☕ Flat White · 🎨 Token</span>
                  </div>
                  <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5 text-slate-200">
                    <span className="font-mono-jb font-bold text-rose-300">Dodge (-1 ❤️):</span>{' '}
                    <span>📅 Unplanned Sync · ⚠️ Scope Creep · 🐛 Bug</span>
                  </div>
                  <div className="text-slate-300 font-mono-jb text-[10.5px] pt-0.5">
                    <span className="font-bold text-slate-100">Controls:</span> Drag, move cursor, or use ← → keys
                  </div>
                </div>
                <button
                  type="button"
                  onClick={startGame}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#B45309] hover:bg-[#D97706] text-white font-mono-jb text-xs font-bold shadow transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Start Weekend Mode
                </button>
              </div>
            )}

            {/* Clean Game Over Screen (Canvas Entities Cleared) */}
            {phase === 'gameover' && (
              <div className="absolute inset-0 bg-slate-950/95 flex flex-col items-center justify-center text-center p-4">
                <div className="font-jakarta text-sm sm:text-base font-extrabold text-white mb-1">
                  {isNewBest && score > 0 ? `New Best! Score: ${score}` : `Weekend Saved! Score: ${score}`}
                </div>
                <p className="font-mono-jb text-[11px] text-amber-300 mb-3.5">
                  {dodgedCount > 0
                    ? `${dodgedCount} 9–5 blocker${dodgedCount === 1 ? '' : 's'} dodged.`
                    : '0 unplanned syncs survived.'}
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#B45309] hover:bg-[#D97706] text-white font-mono-jb text-xs font-bold shadow transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Play Again
                </button>
              </div>
            )}
          </div>

          {/* Clean, Lightweight Footer Caption Directly on Card Surface */}
          <p className="text-xs text-slate-600 leading-relaxed shrink-0">
            Serious enterprise systems 9–5 on weekdays. Joyful AI experiments built in 15-minute sprints with Gemini, Claude &amp; my 9-year-old QA partner on weekends.
          </p>
        </div>
      );
    }

    // =========================================================================
    // 4B. NEXUS RLM BEFORE & AFTER COMPARISON SLIDER (2025 v1 vs DEC 2026 v3.15)
    // =========================================================================
    function BeforeAfterSlider() {
      const [split, setSplit] = useState(50);
      const [stageWidth, setStageWidth] = useState(960);
      const [isDragging, setIsDragging] = useState(false);
      const stageRef = useRef(null);

      useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const updateWidth = () => {
          const w = el.getBoundingClientRect().width;
          if (w > 0) setStageWidth(w);
        };
        updateWidth();
        if (typeof ResizeObserver !== 'undefined') {
          const ro = new ResizeObserver(updateWidth);
          ro.observe(el);
          return () => ro.disconnect();
        }
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
      }, []);

      const scale = stageWidth / 1280;
      const stageHeight = Math.round(800 * scale);

      const updateSplitFromClientX = (clientX) => {
        const el = stageRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setSplit(Math.max(0, Math.min(100, pct)));
      };

      const handlePointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (err) {}
        updateSplitFromClientX(e.clientX);
      };

      const handlePointerMove = (e) => {
        if (!isDragging) return;
        updateSplitFromClientX(e.clientX);
      };

      const handlePointerUp = (e) => {
        if (!isDragging) return;
        setIsDragging(false);
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch (err) {}
      };

      const handleKeyDown = (e) => {
        const step = e.shiftKey ? 10 : 5;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setSplit((prev) => Math.max(0, prev - step));
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setSplit((prev) => Math.min(100, prev + step));
        } else if (e.key === 'Home') {
          e.preventDefault();
          setSplit(0);
        } else if (e.key === 'End') {
          e.preventDefault();
          setSplit(100);
        }
      };

      const activePreset =
        Math.round(split) === 100
          ? 'v1'
          : Math.round(split) === 50
            ? 'split'
            : Math.round(split) === 0
              ? 'v3'
              : null;

      return (
        <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                LIVE PROTOTYPE EVOLUTION · 1280×800 1:1 COMPARISON
              </span>
              <h4 className="font-jakarta text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                Before &amp; After: 2025 Figma v1 vs. Dec 2026 v3.15
              </h4>
            </div>
            <span className="font-mono-jb text-[11px] text-slate-500 dark:text-slate-400">
              Drag handle or use ← → keys
            </span>
          </div>

          {/* Scaled 1280x800 Comparison Stage */}
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ height: `${stageHeight}px` }}
            className="relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] select-none touch-none cursor-ew-resize shadow-inner"
          >
            {/* Side B (Base Layer): Dec 2026 v3.15 · Rebuilt Cockpit */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
              <iframe
                src="/prototypes/nexus-rlm/?preview=1"
                title="Nexus RLM Dec 2026 v3.15 Rebuilt Cockpit"
                tabIndex={-1}
                aria-hidden="true"
                scrolling="no"
                style={{
                  width: '1280px',
                  height: '800px',
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left'
                }}
                className="block border-0 pointer-events-none select-none bg-[#F8FAFC]"
              />
            </div>

            {/* Side A (Clipped Top Layer): 2025 Figma v1 · Initial Pass */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none select-none"
              style={{
                clipPath: `inset(0 ${100 - split}% 0 0)`,
                WebkitClipPath: `inset(0 ${100 - split}% 0 0)`
              }}
            >
              <iframe
                src="/prototypes/nexus-rlm-v1/?preview=1"
                title="Nexus RLM 2025 Figma v1 Initial Pass"
                tabIndex={-1}
                aria-hidden="true"
                scrolling="no"
                style={{
                  width: '1280px',
                  height: '800px',
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left'
                }}
                className="block border-0 pointer-events-none select-none bg-[#F8FAFC]"
              />
            </div>

            {/* Corner Version Badges */}
            <div
              className={`absolute top-3 left-3 z-10 pointer-events-none transition-opacity duration-150 ${
                split < 14 ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/85 text-white font-mono-jb text-[10px] sm:text-[11px] font-bold tracking-wide shadow-md backdrop-blur-xs border border-white/15">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                2025 FIGMA v1 · INITIAL PASS
              </span>
            </div>
            <div
              className={`absolute top-3 right-3 z-10 pointer-events-none transition-opacity duration-150 ${
                split > 86 ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0F4C5C]/90 text-white font-mono-jb text-[10px] sm:text-[11px] font-bold tracking-wide shadow-md backdrop-blur-xs border border-white/15">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                DEC 2026 v3.15 · REBUILT COCKPIT
              </span>
            </div>

            {/* Vertical Divider Line + Accessible < | > Drag Handle */}
            <div
              style={{ left: `${split}%` }}
              className="absolute inset-y-0 z-20 -translate-x-1/2 flex items-center justify-center pointer-events-none"
            >
              <div className="w-0.5 h-full bg-[#0F4C5C] dark:bg-[#2DD4BF] shadow-[0_0_0_1px_rgba(255,255,255,0.75)]" />
              <div
                role="slider"
                tabIndex={0}
                aria-label="Compare 2025 Figma v1 and December 2026 v3.15 Nexus RLM prototypes"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(split)}
                aria-valuetext={`${Math.round(split)}% 2025 v1, ${Math.round(100 - split)}% Dec 2026 v3.15`}
                onKeyDown={handleKeyDown}
                className={`absolute top-1/2 -translate-y-1/2 pointer-events-auto w-11 h-11 rounded-full bg-white text-[#0F172A] border-2 border-[#0F4C5C] shadow-lg flex items-center justify-center gap-1 font-mono-jb text-xs font-extrabold cursor-ew-resize transition-transform ${
                  isDragging ? 'scale-110' : 'hover:scale-105'
                } ${SHELL_FOCUS}`}
              >
                <span aria-hidden="true">&lsaquo;</span>
                <span className="w-px h-3.5 bg-slate-300" aria-hidden="true" />
                <span aria-hidden="true">&rsaquo;</span>
              </div>
            </div>
          </div>

          {/* Quick-Jump Preset Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Comparison split presets">
              <button
                type="button"
                onClick={() => setSplit(100)}
                aria-pressed={activePreset === 'v1'}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${SHELL_FOCUS} ${
                  activePreset === 'v1'
                    ? 'bg-[#0F4C5C] dark:bg-[#2DD4BF] text-white dark:text-[#090D16] shadow-2xs'
                    : 'bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                2025 v1 (100%)
              </button>
              <button
                type="button"
                onClick={() => setSplit(50)}
                aria-pressed={activePreset === 'split'}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${SHELL_FOCUS} ${
                  activePreset === 'split'
                    ? 'bg-[#0F4C5C] dark:bg-[#2DD4BF] text-white dark:text-[#090D16] shadow-2xs'
                    : 'bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                50 / 50 Split
              </button>
              <button
                type="button"
                onClick={() => setSplit(0)}
                aria-pressed={activePreset === 'v3'}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${SHELL_FOCUS} ${
                  activePreset === 'v3'
                    ? 'bg-[#0F4C5C] dark:bg-[#2DD4BF] text-white dark:text-[#090D16] shadow-2xs'
                    : 'bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Dec 2026 v3.15 (100%)
              </button>
            </div>
            <span className="font-mono-jb text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              v1 {Math.round(split)}% · v3.15 {Math.round(100 - split)}%
            </span>
          </div>
        </div>
      );
    }

    // =========================================================================
    // 5. MAIN PORTFOLIO APPLICATION
    // =========================================================================
    const SHELL_FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] dark:focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#090D16]';

    const AVAILABLE_BLOG_SLUGS = [
      'harbourview',
      'orchestrating-ai-portfolio',
      'ai-design-operating-model',
      'cat-chaos-arcade',
      'brd-wireframes-workshop',
      'sydney-rail-shift',
      'nexus-rlm',
      'sticker-pop-studio',
      'synthetic-focus-groups',
      'purrsync-sydney',
      'ai-blog-workflow-split'
    ];

    const ROUTE_TITLES = {
      '/': 'Klarisse — Product Design',
      '/about/': 'About — Klarisse — Product Design',
      '/case-studies/': 'Selected Case Studies — Klarisse — Product Design',
      '/case-studies/harbourview/': 'Harbourview Specialist & Day Surgery — Case Study — Klarisse',
      '/case-studies/harbourview/brd/': 'Harbourview BRD v2.4 Specifications — Case Study — Klarisse',
      '/case-studies/nexus-rlm/': 'Designing Nexus RLM — Case Study — Klarisse',
      '/case-studies/purrsync-sydney/': 'PurrSync Sydney — Case Study — Klarisse',
      '/blog/': 'Blog — Writing on AI DesignOps, Regulated UX & Weekend Craft — Klarisse',
      '/blog/harbourview/': 'Designing Enterprise Healthcare Under NDA with an AI Clinical SME — Klarisse',
      '/blog/orchestrating-ai-portfolio/': 'Shipping My Portfolio Without Being a Developer: How I Orchestrated Gemini, Claude & Antigravity — Klarisse',
      '/blog/ai-design-operating-model/': 'How I Architected a Dual-Stage AI Operating Model for a 6-Person Product Design Team — Klarisse',
      '/blog/cat-chaos-arcade/': 'How I Built and Shipped a 6-Game 3D Claymorphic Web Arcade With My 9-Year-Old — Klarisse',
      '/blog/brd-wireframes-workshop/': 'Why "Just Add Wireframes to the BRD" Failed—And the 3-Part Workshop That Fixed Our Handoff — Klarisse',
      '/blog/sydney-rail-shift/': 'Co-Designing a 3D Sydney Train Simulator With a 9-Year-Old Rail Expert — Klarisse',
      '/blog/nexus-rlm/': 'Dusting Off a Year-Old Figma File to Solve “Shared Operational Trauma”: Designing Nexus RLM — Klarisse',
      '/blog/sticker-pop-studio/': 'Scissors, Paper Tabs, and Pixels: Building a Toca Boca-Inspired Dress-Up Game for My 9-Year-Old — Klarisse',
      '/blog/synthetic-focus-groups/': 'From Post-Launch Tsunamis to Synthetic Focus Groups: Designing Human-in-the-Loop Research — Klarisse',
      '/blog/purrsync-sydney/': 'Why Relentless Manual QA Matters When a Whim Turns Into a Real Project — Klarisse',
      '/blog/ai-blog-workflow-split/': 'How I Fixed Voice Drift and Wasted Credits in My AI Blog Workflow by Splitting Drafting from Packaging — Klarisse'
    };

    function parsePortfolioLocation(pathname = '/', search = '', hash = '') {
      if (hash === '#ai-design-operating-model') {
        return {
          view: 'blog-post',
          article: 'ai-design-operating-model',
          hvTab: 'casestudy',
          canonicalPath: '/blog/ai-design-operating-model/',
          replaceUrl: true
        };
      }

      let clean = (pathname || '/').replace(/\/index\.html$/i, '').replace(/\/+$/, '');
      if (!clean) clean = '/';

      if (clean === '/') {
        return { view: 'overview', article: 'harbourview', hvTab: 'casestudy', canonicalPath: '/' };
      }
      if (clean === '/about') {
        return { view: 'about', article: 'harbourview', hvTab: 'casestudy', canonicalPath: '/about/' };
      }
      if (clean === '/case-studies') {
        return { view: 'case-studies', article: 'harbourview', hvTab: 'casestudy', canonicalPath: '/case-studies/' };
      }
      if (clean === '/case-studies/harbourview') {
        const tabParam = new URLSearchParams(search || '').get('tab');
        if (tabParam === 'brd') {
          return {
            view: 'case-study-harbourview',
            article: 'harbourview',
            hvTab: 'brd',
            canonicalPath: '/case-studies/harbourview/brd/',
            replaceUrl: true
          };
        }
        return {
          view: 'case-study-harbourview',
          article: 'harbourview',
          hvTab: 'casestudy',
          canonicalPath: '/case-studies/harbourview/'
        };
      }
      if (clean === '/case-studies/harbourview/brd') {
        return {
          view: 'case-study-harbourview',
          article: 'harbourview',
          hvTab: 'brd',
          canonicalPath: '/case-studies/harbourview/brd/'
        };
      }
      if (clean === '/case-studies/nexus-rlm') {
        return {
          view: 'case-study-nexus-rlm',
          article: 'harbourview',
          hvTab: 'casestudy',
          canonicalPath: '/case-studies/nexus-rlm/'
        };
      }
      if (clean === '/case-studies/purrsync-sydney') {
        return {
          view: 'case-study-purrsync-sydney',
          article: 'harbourview',
          hvTab: 'casestudy',
          canonicalPath: '/case-studies/purrsync-sydney/'
        };
      }
      if (clean === '/blog') {
        return { view: 'blog', article: 'harbourview', hvTab: 'casestudy', canonicalPath: '/blog/' };
      }
      if (clean.startsWith('/blog/')) {
        const slug = clean.slice('/blog/'.length);
        if (AVAILABLE_BLOG_SLUGS.includes(slug)) {
          return {
            view: 'blog-post',
            article: slug,
            hvTab: 'casestudy',
            canonicalPath: `/blog/${slug}/`
          };
        }
        return { view: 'blog', article: 'harbourview', hvTab: 'casestudy', canonicalPath: '/blog/' };
      }
      if (clean.startsWith('/case-studies/')) {
        return { view: 'case-studies', article: 'harbourview', hvTab: 'casestudy', canonicalPath: '/case-studies/' };
      }

      return { view: 'overview', article: 'harbourview', hvTab: 'casestudy', canonicalPath: '/' };
    }

    function PortfolioApp() {
      const initialRoute = useMemo(() => {
        if (typeof window === 'undefined') {
          return { view: 'overview', article: 'harbourview', hvTab: 'casestudy', canonicalPath: '/' };
        }
        return parsePortfolioLocation(window.location.pathname, window.location.search, window.location.hash);
      }, []);

      // Views: 'overview' | 'case-studies' | 'case-study-harbourview' | 'case-study-nexus-rlm' | 'blog' | 'blog-post' | 'about'
      const [activeView, setActiveView] = useState(initialRoute.view);
      const [cursorsOn, setCursorsOn] = useState(true);
      const [theme, setTheme] = useState(() => {
        try {
          return localStorage.getItem('kt-portfolio-theme') === 'dark' ? 'dark' : 'light';
        } catch (e) {
          return 'light';
        }
      });
      const [leadPos, setLeadPos] = useState({ x: '1.2vw', y: '76vh', msg: '' });
      const [juniorPos, setJuniorPos] = useState({ x: '88vw', y: '66vh', msg: '' });
      const [leadHop, setLeadHop] = useState(false);
      const [juniorHop, setJuniorHop] = useState(false);
      const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
        try {
          return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        } catch (e) {
          return false;
        }
      });

      // Harbourview Full-Page Tab State ('casestudy' | 'brd')
      const [hvActiveTab, setHvActiveTab] = useState(initialRoute.hvTab);
      const [brdSearch, setBrdSearch] = useState('');

      // Active Blog Post ('harbourview' | 'orchestrating-ai-portfolio' | 'ai-design-operating-model' | 'cat-chaos-arcade' | 'brd-wireframes-workshop' | 'sydney-rail-shift' | 'nexus-rlm' | 'sticker-pop-studio')
      const SYDNEY_RAIL_SHIFT_URL = 'https://klaklaaa.github.io/syd-train-sim/';
      const NEXUS_RLM_PROTOTYPE_URL = '/prototypes/nexus-rlm/';
      const HARBOURVIEW_PROTOTYPE_URL = '/prototypes/harbourview/';
      const [activeArticle, setActiveArticle] = useState(initialRoute.article);
      const [ringoImgError, setRingoImgError] = useState(false);

      const labCardRef = useRef(null);
      const leadCursorRef = useRef(null);
      const juniorCursorRef = useRef(null);
      const cursorHoverRef = useRef({ lead: false, junior: false });
      const cursorNudgeRef = useRef({ lead: 0, junior: 0 });

      // Listen for prefers-reduced-motion changes
      useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return;
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = (e) => setPrefersReducedMotion(e.matches);
        setPrefersReducedMotion(mq.matches);
        if (mq.addEventListener) {
          mq.addEventListener('change', onChange);
          return () => mq.removeEventListener('change', onChange);
        } else if (mq.addListener) {
          mq.addListener(onChange);
          return () => mq.removeListener(onChange);
        }
      }, []);

      // Persist & apply Light/Dark mode on the outer portfolio shell (default: Light)
      useEffect(() => {
        const rootEl = document.documentElement;
        if (theme === 'dark') {
          rootEl.classList.add('dark');
        } else {
          rootEl.classList.remove('dark');
        }
        try {
          localStorage.setItem('kt-portfolio-theme', theme);
        } catch (e) {}
      }, [theme]);

      // Sync browser Back/Forward (popstate) and upgrade legacy hash/query URLs cleanly
      useEffect(() => {
        if (typeof window === 'undefined') return;
        if (initialRoute.replaceUrl && window.history && window.history.replaceState) {
          window.history.replaceState(null, '', initialRoute.canonicalPath);
        }
        const onPopState = () => {
          const next = parsePortfolioLocation(window.location.pathname, window.location.search, window.location.hash);
          setActiveView(next.view);
          setActiveArticle(next.article);
          setHvActiveTab(next.hvTab);
          if (typeof document !== 'undefined' && ROUTE_TITLES[next.canonicalPath]) {
            document.title = ROUTE_TITLES[next.canonicalPath];
          }
        };
        window.addEventListener('popstate', onPopState);
        return () => window.removeEventListener('popstate', onPopState);
      }, [initialRoute]);

      // Keep document.title synced with active route
      useEffect(() => {
        let canonical = '/';
        if (activeView === 'about') canonical = '/about/';
        else if (activeView === 'case-studies') canonical = '/case-studies/';
        else if (activeView === 'case-study-harbourview') {
          canonical = hvActiveTab === 'brd' ? '/case-studies/harbourview/brd/' : '/case-studies/harbourview/';
        } else if (activeView === 'case-study-nexus-rlm') canonical = '/case-studies/nexus-rlm/';
        else if (activeView === 'case-study-purrsync-sydney') canonical = '/case-studies/purrsync-sydney/';
        else if (activeView === 'blog') canonical = '/blog/';
        else if (activeView === 'blog-post') canonical = `/blog/${activeArticle}/`;

        if (typeof document !== 'undefined' && ROUTE_TITLES[canonical]) {
          document.title = ROUTE_TITLES[canonical];
        }
      }, [activeView, activeArticle, hvActiveTab]);

      // Reset window scroll position immediately on view, article, or Harbourview tab switch
      useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, [activeView, activeArticle, hvActiveTab]);

      // Smooth GPU-composited rAF spring/lerp + subtle organic drift for live multiplayer cursors
      useEffect(() => {
        if (!cursorsOn) return;

        const leadMsgs = ['', 'aligned!', '', 'WCAG 2.2 AA ✓'];
        const juniorMsgs = ['', 'smooth ✨', '', 'ship it!'];

        const computeWaypoints = () => {
          const vw = window.innerWidth || 1280;
          const vh = window.innerHeight || 800;
          const contentW = activeView === 'about' ? 1024 : 1280;
          const sideGutter = Math.max(0, (vw - contentW) / 2);

          // Safe left outer margin zone (never overlaps cards or headings)
          const leftBaseX = sideGutter > 110
            ? Math.max(14, sideGutter - 102)
            : Math.max(10, Math.min(20, vw * 0.012));

          const leadPts = [
            { x: leftBaseX, y: Math.min(vh - 96, vh * 0.76) },
            { x: leftBaseX + 6, y: Math.max(116, vh * 0.62) },
            { x: leftBaseX - 2, y: Math.min(vh - 88, vh * 0.83) },
            { x: leftBaseX + 5, y: Math.max(116, vh * 0.54) }
          ];

          // Safe right outer margin zone (stays clear of Weekend AI Lab card & score header)
          let rightBaseX = sideGutter > 160
            ? Math.min(vw - 156, vw - sideGutter + 14)
            : Math.max(vw - 158, vw * 0.875);

          let juniorPts = [
            { x: rightBaseX, y: Math.min(vh - 96, vh * 0.68) },
            { x: rightBaseX + 4, y: Math.max(148, vh * 0.42) },
            { x: rightBaseX - 4, y: Math.min(vh - 88, vh * 0.78) },
            { x: rightBaseX + 2, y: Math.max(148, vh * 0.56) }
          ];

          if (activeView === 'overview' && labCardRef.current) {
            const rect = labCardRef.current.getBoundingClientRect();
            const safeX = Math.min(vw - 156, Math.max(24, rect.right + 12));
            const baseY = Math.min(vh - 96, Math.max(168, rect.bottom - 24));
            juniorPts = [
              { x: safeX, y: baseY },
              { x: safeX, y: Math.min(vh - 92, baseY + 26) },
              { x: Math.max(safeX - 4, 24), y: Math.max(168, baseY - 14) },
              { x: safeX, y: Math.min(vh - 92, baseY + 14) }
            ];
          }

          return { leadPts, juniorPts };
        };

        let { leadPts, juniorPts } = computeWaypoints();

        // Calm, static resting positions when prefers-reduced-motion is enabled
        if (prefersReducedMotion) {
          const applyStatic = () => {
            const pts = computeWaypoints();
            if (leadCursorRef.current) {
              leadCursorRef.current.style.transform = `translate3d(${pts.leadPts[0].x.toFixed(1)}px, ${pts.leadPts[0].y.toFixed(1)}px, 0) rotate(0deg)`;
            }
            if (juniorCursorRef.current) {
              juniorCursorRef.current.style.transform = `translate3d(${pts.juniorPts[0].x.toFixed(1)}px, ${pts.juniorPts[0].y.toFixed(1)}px, 0) rotate(0deg)`;
            }
          };
          applyStatic();
          window.addEventListener('resize', applyStatic);
          return () => window.removeEventListener('resize', applyStatic);
        }

        const lead = {
          x: leadPts[0].x,
          y: leadPts[0].y,
          vx: 0,
          vy: 0,
          tx: leadPts[0].x,
          ty: leadPts[0].y,
          step: 0,
          nextSwitch: performance.now() + 4200
        };
        const junior = {
          x: juniorPts[0].x,
          y: juniorPts[0].y,
          vx: 0,
          vy: 0,
          tx: juniorPts[0].x,
          ty: juniorPts[0].y,
          step: 0,
          nextSwitch: performance.now() + 5100
        };

        const onResize = () => {
          const updated = computeWaypoints();
          leadPts = updated.leadPts;
          juniorPts = updated.juniorPts;
          lead.tx = leadPts[lead.step % leadPts.length].x;
          lead.ty = leadPts[lead.step % leadPts.length].y;
          junior.tx = juniorPts[junior.step % juniorPts.length].x;
          junior.ty = juniorPts[junior.step % juniorPts.length].y;
        };
        window.addEventListener('resize', onResize);

        let rafId;
        let prevTime = performance.now();
        let lastLeadNudge = cursorNudgeRef.current.lead;
        let lastJuniorNudge = cursorNudgeRef.current.junior;

        const stepPhysics = (c, dt) => {
          // Soft spring-damper for silky glide + gentle settle
          const stiffness = 3.2;
          const damping = Math.pow(0.08, dt);
          c.vx = (c.vx + (c.tx - c.x) * stiffness * dt) * damping;
          c.vy = (c.vy + (c.ty - c.y) * stiffness * dt) * damping;
          c.x += c.vx * dt * 60 * 0.045 + (c.tx - c.x) * Math.min(1, dt * 2.2);
          c.y += c.vy * dt * 60 * 0.045 + (c.ty - c.y) * Math.min(1, dt * 2.2);
        };

        const tick = (now) => {
          const dt = Math.min(0.05, Math.max(0.008, (now - prevTime) / 1000));
          prevTime = now;

          // Handle playful click nudges
          if (cursorNudgeRef.current.lead !== lastLeadNudge) {
            lastLeadNudge = cursorNudgeRef.current.lead;
            lead.step = (lead.step + 1) % leadPts.length;
            lead.tx = leadPts[lead.step].x;
            lead.ty = leadPts[lead.step].y;
            lead.vy -= 18;
            lead.nextSwitch = now + 4800;
          }
          if (cursorNudgeRef.current.junior !== lastJuniorNudge) {
            lastJuniorNudge = cursorNudgeRef.current.junior;
            junior.step = (junior.step + 1) % juniorPts.length;
            junior.tx = juniorPts[junior.step].x;
            junior.ty = juniorPts[junior.step].y;
            junior.vy -= 18;
            junior.nextSwitch = now + 5200;
          }

          // Advance soft margin waypoints gently (paused while hovered)
          if (!cursorHoverRef.current.lead && now >= lead.nextSwitch) {
            lead.step = (lead.step + 1) % leadPts.length;
            lead.tx = leadPts[lead.step].x;
            lead.ty = leadPts[lead.step].y;
            lead.nextSwitch = now + 4800;
            const nextMsg = leadMsgs[lead.step % leadMsgs.length];
            setLeadPos((prev) => (prev.msg === nextMsg ? prev : { ...prev, msg: nextMsg }));
          }
          if (!cursorHoverRef.current.junior && now >= junior.nextSwitch) {
            junior.step = (junior.step + 1) % juniorPts.length;
            junior.tx = juniorPts[junior.step].x;
            junior.ty = juniorPts[junior.step].y;
            junior.nextSwitch = now + 5400;
            const nextMsg = juniorMsgs[junior.step % juniorMsgs.length];
            setJuniorPos((prev) => (prev.msg === nextMsg ? prev : { ...prev, msg: nextMsg }));
          }

          stepPhysics(lead, dt);
          stepPhysics(junior, dt);

          // Subtle organic float + gentle rotation strictly within ±2deg
          const t = now * 0.001;
          const leadFloatX = Math.sin(t * 0.85) * 2.5;
          const leadFloatY = Math.cos(t * 1.15) * 3.8;
          const leadRot = Math.max(-2, Math.min(2, Math.sin(t * 0.9) * 1.2 + lead.vx * 0.08));

          const juniorFloatX = Math.cos(t * 0.78 + 1.3) * 2.5;
          const juniorFloatY = Math.sin(t * 1.05 + 0.7) * 4.0;
          const juniorRot = Math.max(-2, Math.min(2, Math.cos(t * 0.85 + 0.9) * 1.2 + junior.vx * 0.08));

          if (leadCursorRef.current) {
            leadCursorRef.current.style.transform = `translate3d(${(lead.x + leadFloatX).toFixed(2)}px, ${(lead.y + leadFloatY).toFixed(2)}px, 0) rotate(${leadRot.toFixed(2)}deg)`;
          }
          if (juniorCursorRef.current) {
            juniorCursorRef.current.style.transform = `translate3d(${(junior.x + juniorFloatX).toFixed(2)}px, ${(junior.y + juniorFloatY).toFixed(2)}px, 0) rotate(${juniorRot.toFixed(2)}deg)`;
          }

          rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener('resize', onResize);
        };
      }, [cursorsOn, activeView, prefersReducedMotion]);

      const triggerCursorPlayfulHop = (who) => {
        if (who === 'lead') {
          cursorNudgeRef.current.lead += 1;
          setLeadHop(false);
          requestAnimationFrame(() => setLeadHop(true));
          setLeadPos((prev) => ({ ...prev, msg: prev.msg === 'aligned!' ? 'WCAG 2.2 AA ✓' : 'aligned!' }));
          setTimeout(() => setLeadHop(false), 480);
        } else {
          cursorNudgeRef.current.junior += 1;
          setJuniorHop(false);
          requestAnimationFrame(() => setJuniorHop(true));
          setJuniorPos((prev) => ({ ...prev, msg: prev.msg === 'ship it!' ? 'smooth ✨' : 'ship it!' }));
          setTimeout(() => setJuniorHop(false), 480);
        }
      };

      const navigateToPath = (targetPath) => {
        const next = parsePortfolioLocation(targetPath, '', '');
        setActiveView(next.view);
        setActiveArticle(next.article);
        setHvActiveTab(next.hvTab);
        if (typeof window !== 'undefined' && window.history && window.history.pushState) {
          const currentNorm = (window.location.pathname || '/').replace(/\/index\.html$/i, '').replace(/\/+$/, '') || '/';
          const targetNorm = next.canonicalPath.replace(/\/+$/, '') || '/';
          if (currentNorm !== targetNorm || window.location.search || window.location.hash) {
            window.history.pushState(null, '', next.canonicalPath);
          }
        }
        if (typeof document !== 'undefined' && ROUTE_TITLES[next.canonicalPath]) {
          document.title = ROUTE_TITLES[next.canonicalPath];
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      };

      const handleRouteClick = (e, targetPath) => {
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.altKey ||
          e.ctrlKey ||
          e.shiftKey ||
          (e.button !== undefined && e.button !== 0)
        ) {
          return;
        }
        e.preventDefault();
        navigateToPath(targetPath);
      };

      const filteredBrd = useMemo(() => {
        const q = brdSearch.trim().toLowerCase();
        if (!q) return BRD_SPECS_VERBATIM;
        return BRD_SPECS_VERBATIM.filter(
          (s) => s.id.toLowerCase().includes(q) || s.title.toLowerCase().includes(q) || s.text.toLowerCase().includes(q)
        );
      }, [brdSearch]);

      const isCaseStudiesActive =
        activeView === 'case-studies' ||
        activeView === 'case-study-harbourview' ||
        activeView === 'case-study-nexus-rlm' ||
        activeView === 'case-study-purrsync-sydney';
      const isBlogActive = activeView === 'blog' || activeView === 'blog-post';

      return (
        <div className="min-h-screen flex flex-col">
          {/* Skip to Main Content Link (WCAG 2.2 AA) */}
          <a
            href="#main-content"
            className={`sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:min-h-[44px] focus:inline-flex focus:items-center focus:rounded-xl focus:bg-[#0F4C5C] dark:focus:bg-[#2DD4BF] focus:text-white dark:focus:text-[#090D16] focus:font-jakarta focus:text-sm focus:font-bold focus:shadow-lg ${SHELL_FOCUS}`}
          >
            Skip to main content
          </a>

          {/* ================================================================= */}
          {/* LIVE MULTIPLAYER FIGMA CURSORS (NON-BLOCKING MARGIN WAYPOINTS)    */}
          {/* ================================================================= */}
          {cursorsOn && (
            <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden hidden md:block" aria-hidden="true">
              {/* Lead UX Cursor */}
              <div
                ref={leadCursorRef}
                className="figma-cursor absolute top-0 left-0 flex flex-col items-start"
                style={{ transform: 'translate3d(16px, 76vh, 0)' }}
              >
                <div
                  className={`figma-cursor-badge flex flex-col items-start select-none ${leadHop ? 'figma-cursor-hop' : ''}`}
                  onMouseEnter={() => { cursorHoverRef.current.lead = true; }}
                  onMouseLeave={() => { cursorHoverRef.current.lead = false; }}
                  onClick={() => triggerCursorPlayfulHop('lead')}
                >
                  <svg className="w-4 h-4 text-[#0F4C5C] dark:text-[#2DD4BF] drop-shadow-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4.5 2.5L20 11.8L12.6 13.7L9.3 20.6L4.5 2.5Z" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
                  </svg>
                  <div className="ml-3 -mt-1 px-2.5 py-0.5 rounded-full bg-[#0F4C5C] dark:bg-[#2DD4BF] text-white dark:text-[#090D16] font-mono-jb text-[11px] font-semibold shadow-md ring-1 ring-white/25 dark:ring-slate-900/30 whitespace-nowrap">
                    Lead UX
                  </div>
                </div>
                {leadPos.msg && (
                  <div className="ml-3 mt-1 px-2.5 py-0.5 rounded-xl rounded-tl-none bg-teal-50/95 dark:bg-teal-950/95 border border-teal-200 dark:border-teal-700 text-teal-950 dark:text-teal-100 font-mono-jb text-[10px] font-medium shadow-xs backdrop-blur-xs whitespace-nowrap transition-opacity duration-300">
                    {leadPos.msg}
                  </div>
                )}
              </div>

              {/* Junior QA · Age 9 Cursor */}
              <div
                ref={juniorCursorRef}
                className="figma-cursor absolute top-0 left-0 flex flex-col items-start"
                style={{ transform: 'translate3d(88vw, 66vh, 0)' }}
              >
                <div
                  className={`figma-cursor-badge flex flex-col items-start select-none ${juniorHop ? 'figma-cursor-hop' : ''}`}
                  onMouseEnter={() => { cursorHoverRef.current.junior = true; }}
                  onMouseLeave={() => { cursorHoverRef.current.junior = false; }}
                  onClick={() => triggerCursorPlayfulHop('junior')}
                >
                  <svg className="w-4 h-4 text-[#B45309] dark:text-[#FBBF24] drop-shadow-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4.5 2.5L20 11.8L12.6 13.7L9.3 20.6L4.5 2.5Z" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
                  </svg>
                  <div className="ml-3 -mt-1 px-2.5 py-0.5 rounded-full bg-[#B45309] dark:bg-[#FBBF24] text-white dark:text-[#090D16] font-mono-jb text-[11px] font-bold shadow-md ring-1 ring-white/25 dark:ring-slate-900/30 whitespace-nowrap">
                    Junior QA · Age 9
                  </div>
                </div>
                {juniorPos.msg && (
                  <div className="ml-3 mt-1 px-2.5 py-0.5 rounded-xl rounded-tl-none bg-amber-50/95 dark:bg-amber-950/95 border border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100 text-[11px] font-medium shadow-xs backdrop-blur-xs whitespace-nowrap transition-opacity duration-300">
                    {juniorPos.msg}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 1. STICKY TOP NAVIGATION BAR (SIMPLIFIED FOR RECRUITER INTENT)    */}
          {/* ================================================================= */}
          <header className="sticky top-0 z-40 bg-[#F8FAFC]/90 dark:bg-[#090D16]/90 backdrop-blur-xl border-b border-[#CBD5E1] dark:border-[#1E293B] transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 min-h-[64px] py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
              {/* Left: Monogram KT + Klarisse (Home Link) */}
              <a
                href="/"
                onClick={(e) => handleRouteClick(e, '/')}
                aria-label="Klarisse — Home"
                className={`min-h-[44px] min-w-[44px] flex items-center gap-2.5 text-left group shrink-0 cursor-pointer rounded-lg px-1 -ml-1 ${SHELL_FOCUS}`}
              >
                <span className="w-8 h-8 rounded-lg bg-[#0F172A] dark:bg-[#2DD4BF] group-hover:bg-[#0F4C5C] dark:group-hover:bg-teal-300 text-white dark:text-[#090D16] font-mono-jb text-xs font-bold flex items-center justify-center transition-colors shadow-2xs">
                  KT
                </span>
                <div className="leading-tight">
                  <span className="font-jakarta text-sm font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] block">
                    Klarisse
                  </span>
                  <span className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-400 block">Sydney, Australia</span>
                </div>
              </a>

              {/* Right: Clean Text Links (Case Studies, Blog, About) + Theme Toggle + Cursor Toggle */}
              <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary Navigation">
                  <a
                    href="/case-studies/"
                    onClick={(e) => handleRouteClick(e, '/case-studies/')}
                    aria-current={isCaseStudiesActive ? 'page' : undefined}
                    className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg text-xs sm:text-[13px] transition cursor-pointer inline-flex items-center justify-center whitespace-nowrap ${SHELL_FOCUS} ${
                      isCaseStudiesActive
                        ? 'font-semibold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-200/80 dark:bg-[#1E293B]'
                        : 'font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-slate-200/40 dark:hover:bg-[#1E293B]/60'
                    }`}
                  >
                    Case Studies
                  </a>
                  <a
                    href="/blog/"
                    onClick={(e) => handleRouteClick(e, '/blog/')}
                    aria-current={isBlogActive ? 'page' : undefined}
                    className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg text-xs sm:text-[13px] transition cursor-pointer inline-flex items-center justify-center whitespace-nowrap ${SHELL_FOCUS} ${
                      isBlogActive
                        ? 'font-semibold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-200/80 dark:bg-[#1E293B]'
                        : 'font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-slate-200/40 dark:hover:bg-[#1E293B]/60'
                    }`}
                  >
                    Blog
                  </a>
                  <a
                    href="/about/"
                    onClick={(e) => handleRouteClick(e, '/about/')}
                    aria-current={activeView === 'about' ? 'page' : undefined}
                    className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg text-xs sm:text-[13px] transition cursor-pointer inline-flex items-center justify-center whitespace-nowrap ${SHELL_FOCUS} ${
                      activeView === 'about'
                        ? 'font-semibold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-200/80 dark:bg-[#1E293B]'
                        : 'font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-slate-200/40 dark:hover:bg-[#1E293B]/60'
                    }`}
                  >
                    About
                  </a>
                </nav>

                <span className="h-5 w-px bg-slate-300/80 dark:bg-slate-700 mx-0.5 hidden sm:inline-block" aria-hidden="true"></span>

                {/* Light / Dark Mode Toggle */}
                <button
                  type="button"
                  onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                  aria-pressed={theme === 'dark'}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  className={`min-h-[44px] min-w-[44px] rounded-lg border transition flex items-center justify-center shrink-0 cursor-pointer bg-white dark:bg-[#111827] border-[#CBD5E1] dark:border-[#1E293B] text-[#0F172A] dark:text-[#FBBF24] hover:bg-slate-100 dark:hover:bg-[#1E293B] shadow-2xs ${SHELL_FOCUS}`}
                >
                  {theme === 'dark' ? (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2" />
                      <path d="M12 20v2" />
                      <path d="m4.93 4.93 1.41 1.41" />
                      <path d="m17.66 17.66 1.41 1.41" />
                      <path d="M2 12h2" />
                      <path d="M20 12h2" />
                      <path d="m6.34 17.66-1.41 1.41" />
                      <path d="m19.07 4.93-1.41 1.41" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                    </svg>
                  )}
                </button>

                {/* Multiplayer Cursors Toggle */}
                <button
                  type="button"
                  onClick={() => setCursorsOn((c) => !c)}
                  aria-pressed={cursorsOn}
                  aria-label={cursorsOn ? 'Hide live multiplayer Figma cursors' : 'Show live multiplayer Figma cursors'}
                  title={cursorsOn ? 'Multiplayer cursors: On' : 'Multiplayer cursors: Off'}
                  className={`relative min-h-[44px] min-w-[44px] rounded-lg border transition flex items-center justify-center shrink-0 cursor-pointer ${SHELL_FOCUS} ${
                    cursorsOn
                      ? 'bg-white dark:bg-[#111827] border-[#CBD5E1] dark:border-[#1E293B] text-[#0F4C5C] dark:text-[#2DD4BF] hover:bg-slate-100 dark:hover:bg-[#1E293B] shadow-2xs'
                      : 'bg-transparent border-transparent text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-slate-200/50 dark:hover:bg-[#1E293B]/60'
                  }`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4.5 2.5L20 11.8L12.6 13.7L9.3 20.6L4.5 2.5Z" />
                  </svg>
                  {cursorsOn && (
                    <span className="absolute top-2 right-2 flex h-1.5 w-1.5" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F4C5C] dark:bg-[#2DD4BF] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#0F4C5C] dark:bg-[#2DD4BF]"></span>
                    </span>
                  )}
                </button>
              </div>
            </div>
          </header>

          {/* ================================================================= */}
          {/* PRIMARY CONTENT LANDMARK                                          */}
          {/* ================================================================= */}
          <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
          {/* ================================================================= */}
          {/* 2. VIEW 1: OVERVIEW (ABOVE-THE-FOLD EXECUTIVE BENTO GRID)         */}
          {/* ================================================================= */}
          {activeView === 'overview' && (
            <div className="view-panel max-w-7xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-7 flex-1 flex flex-col justify-center relative z-20 space-y-4 sm:space-y-5">
              {/* TOP ROW: HERO INTRO (7 COLS) + DEDICATED WEEKEND AI LAB CARD (5 COLS, FIXED MATCHING HEIGHT) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
                {/* LEFT HERO INTRO CARD (7 COLS) */}
                <section className="bento-card lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between min-w-0 h-full">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono-jb text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-4">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400"></span>
                      </span>
                      <span>Product Design · Sydney, Australia</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-[34px] font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] leading-[1.15] mb-4">
                      Designing resilient enterprise workflows &amp; scalable design systems for regulated industries.
                    </h1>

                    <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
                      In my 9–5, I untangle high-compliance enterprise finance workflows protected under NDA—architecting role-based governance, human-in-the-loop data integrity, and WCAG 2.2 AA design systems. On weekends, I build AI-assisted prototypes with my 9-year-old QA partner to sharpen rapid validation and zero-friction UX.
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-slate-100 dark:border-[#1E293B]">
                    <a
                      href="/case-studies/"
                      onClick={(e) => handleRouteClick(e, '/case-studies/')}
                      className={`min-h-[44px] inline-flex items-center gap-2 font-jakarta text-sm sm:text-[15px] font-bold text-[#0F4C5C] dark:text-[#2DD4BF] hover:text-[#0B3945] dark:hover:text-teal-300 group cursor-pointer transition rounded-lg px-1 -ml-1 ${SHELL_FOCUS}`}
                    >
                      <span className="group-hover:underline underline-offset-4">Explore Case Studies</span>
                      <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
                    </a>
                  </div>
                </section>

                {/* RIGHT DEDICATED WEEKEND AI LAB CARD (5 COLS — PERMANENT, ZERO MODE-SWITCH HEIGHT JUMP) */}
                <aside
                  ref={labCardRef}
                  aria-label="Weekend AI Lab Interactive Prototype"
                  className="bento-card lg:col-span-5 p-6 sm:p-7 flex flex-col gap-4 relative overflow-hidden min-w-0 h-full ring-1 ring-amber-400/50 dark:ring-amber-400/35"
                >
                  <div className="flex-1 flex flex-col rounded-xl bg-white text-[#0F172A] dark:p-3.5 dark:border dark:border-[#1E293B]">
                    <WeekendSnackGame
                      onHighFive={() => {
                        if (cursorsOn) {
                          setJuniorPos((prev) => ({ ...prev, msg: 'ship it!' }));
                        }
                      }}
                    />
                  </div>
                </aside>
              </div>

              {/* BOTTOM ROW: 2-COLUMN MINIMAL CLICKABLE CARDS (CASE STUDY + BLOG) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <a
                  href="/case-studies/harbourview/"
                  onClick={(e) => handleRouteClick(e, '/case-studies/harbourview/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-7 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C5C]/60 dark:hover:border-[#2DD4BF]/60 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF] mb-2">
                      Case Study Spotlight
                    </div>
                    <h2 className="font-jakarta text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0F4C5C] dark:group-hover:text-[#2DD4BF] leading-snug mb-2.5 transition-colors">
                      Harbourview Specialist &amp; Day Surgery — Zero-Cancellation Digital Pre-Admission &amp; Triage Portal
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      End-to-end Australian private day surgery intake ecosystem governed by NSQHS, Medicare/DVA, ECLIPSE, and 1 July 2026 AoB rules—complete with BRD v2.4 specs and a live v3.4 WCAG 2.2 AA prototype.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-[#0F4C5C] text-white dark:border dark:border-teal-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Case Study
                    </span>
                  </div>
                </a>

                <a
                  href="/blog/harbourview/"
                  onClick={(e) => handleRouteClick(e, '/blog/harbourview/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-7 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-[#FBBF24] mb-2">
                      Featured Blog
                    </div>
                    <h2 className="font-jakarta text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-2.5 transition-colors">
                      Designing Enterprise Healthcare Under NDA with an AI Clinical SME
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      How 15-minute coffee-break sprints and a custom AI domain critic surfaced clinical safety, surgical consent, and Medicare/DVA billing edge cases—and where human field testing must take over.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 3. VIEW 2: CASE STUDIES INDEX (2-COLUMN MINIMAL CARD GRID)        */}
          {/* ================================================================= */}
          {activeView === 'case-studies' && (
            <section className="view-panel max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 flex-1 relative z-20" aria-labelledby="case-studies-heading">
              <div className="mb-8">
                <div className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF] mb-1.5">
                  CASE STUDIES // SYSTEMS ARCHITECTURE &amp; CRAFT
                </div>
                <h1 id="case-studies-heading" className="font-jakarta text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  Selected Case Studies
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl">
                  Deep-dive systems architecture, regulatory service blueprinting, and end-to-end execution. Click any case study to open the full reader view and linked prototypes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* CARD 1: HARBOURVIEW SPECIALIST & DAY SURGERY */}
                <a
                  href="/case-studies/harbourview/"
                  onClick={(e) => handleRouteClick(e, '/case-studies/harbourview/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C5C]/60 dark:hover:border-[#2DD4BF]/60 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0F4C5C] dark:group-hover:text-[#2DD4BF] leading-snug mb-3 transition-colors">
                      Harbourview Specialist &amp; Day Surgery — Zero-Cancellation Digital Pre-Admission &amp; Triage Portal
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      End-to-end discovery, dual-surface RBAC systems architecture, 7-stage service blueprinting (T-14 Days to Day 0), BRD v2.4 functional specifications (FR-00 to FR-13), and an interactive 3-surface WCAG 2.2 AA prototype built for Australian private day surgery.
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-[#0F4C5C] text-white dark:border dark:border-teal-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Case Study
                    </span>
                  </div>
                </a>

                {/* CARD 2: NEXUS RLM — RESIDENTIAL LIFECYCLE & OPERATIONS COCKPIT */}
                <a
                  href="/case-studies/nexus-rlm/"
                  onClick={(e) => handleRouteClick(e, '/case-studies/nexus-rlm/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C5C]/60 dark:hover:border-[#2DD4BF]/60 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0F4C5C] dark:group-hover:text-[#2DD4BF] leading-snug mb-3 transition-colors">
                      Replacing 7 Browser Tabs and 5 Spreadsheets with One Live Operations Cockpit: Designing Nexus RLM
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Unifying 35 student accommodation properties and 300 beds across Sydney &amp; Brisbane into a single live, role-aware operations cockpit—validated directly through task-based usability testing across v3.1–v3.15.
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-[#0F4C5C] text-white dark:border dark:border-teal-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Case Study
                    </span>
                  </div>
                </a>

                {/* CARD 3: PURRSYNC SYDNEY */}
                <a
                  href="/case-studies/purrsync-sydney/"
                  onClick={(e) => handleRouteClick(e, '/case-studies/purrsync-sydney/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C5C]/60 dark:hover:border-[#2DD4BF]/60 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0F4C5C] dark:group-hover:text-[#2DD4BF] leading-snug mb-3 transition-colors">
                      PurrSync Sydney: Product Case Study
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Designing a calm, zero-account discovery layer to help Greater Sydney&apos;s rescue cats and their right-fit humans match faster—and shipping it to live production.
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-[#0F4C5C] text-white dark:border dark:border-teal-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Case Study
                    </span>
                  </div>
                </a>
              </div>
            </section>
          )}

          {/* ================================================================= */}
          {/* 4. VIEW 3: BLOG INDEX (MINIMAL CLICKABLE CARDS TAGGED "BLOG")     */}
          {/* ================================================================= */}
          {activeView === 'blog' && (
            <section className="view-panel max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 flex-1 relative z-20" aria-labelledby="blog-heading">
              <div className="mb-8">
                <div className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24] mb-1.5">
                  BLOG // WRITING &amp; FIELD NOTES
                </div>
                <h1 id="blog-heading" className="font-jakarta text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  Writing on AI DesignOps, Regulated UX &amp; Weekend Craft
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl">
                  Practical field notes on scaling AI workflows with governance, navigating NDA portfolio constraints with simulated SMEs, and shipping playful software with a 9-year-old QA lead.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* BLOG CARD 1: HARBOURVIEW AI CLINICAL SME */}
                <a
                  href="/blog/harbourview/"
                  onClick={(e) => handleRouteClick(e, '/blog/harbourview/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      Designing Enterprise Healthcare Under NDA with an AI Clinical SME
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      How 15-minute coffee-break sprints and a custom Australian Clinical Intake SME critic surfaced NSQHS consent traps, PMS diff queues, and accessibility blind spots—and why real human field testing always comes next.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 2: SHIPPING MY PORTFOLIO WITHOUT BEING A DEVELOPER */}
                <a
                  href="/blog/orchestrating-ai-portfolio/"
                  onClick={(e) => handleRouteClick(e, '/blog/orchestrating-ai-portfolio/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      Shipping My Portfolio Without Being a Developer: How I Orchestrated Gemini, Claude &amp; Antigravity
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      What happens when a Head of Design with minimal coding background pairs AI tools with UX rigor—from handling Git and custom domains to fixing Bento clutter and WCAG accessibility.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 3: DUAL-STAGE AI DESIGN OPERATING MODEL */}
                <a
                  href="/blog/ai-design-operating-model/"
                  onClick={(e) => handleRouteClick(e, '/blog/ai-design-operating-model/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      How I Architected a Dual-Stage AI Operating Model for a 6-Person Product Design Team (With Zero New Spend)
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Auditing bottlenecks across Pre-Contract Discovery and Post-Contract DBT, proving a self-hosted Figma MCP + Claude Code workflow, and packaging 4 standardised AI Skills backed by Ways of Working governance charters.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 3: CAT CHAOS ARCADE */}
                <a
                  href="/blog/cat-chaos-arcade/"
                  onClick={(e) => handleRouteClick(e, '/blog/cat-chaos-arcade/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      How I Built and Shipped a 6-Game 3D Claymorphic Web Arcade With My 9-Year-Old (Using AI-Assisted Workflows)
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Turning our Siamese cat Ringo's daily mischief into 6 iPad-first mini-games—complete with a lightweight 2D-to-3D SVG claymorphic shading system, .clay-* design tokens, and dual-mode portal compliance.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 5: BRD WIREFRAMES WORKSHOP */}
                <a
                  href="/blog/brd-wireframes-workshop/"
                  onClick={(e) => handleRouteClick(e, '/blog/brd-wireframes-workshop/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      Why "Just Add Wireframes to the BRD" Failed—And the 3-Part Workshop That Fixed Our Handoff
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      How a blind 3-tier fidelity experiment exposed misaligned expectations across Engineering, QA, DevOps, BAs, and Design—and replaced rigid handoff rules with a pragmatic "Depends On" wireframe model and clear war-room UX ownership.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 6: SYDNEY RAIL SHIFT (3D TRAIN SIMULATOR) */}
                <a
                  href="/blog/sydney-rail-shift/"
                  onClick={(e) => handleRouteClick(e, '/blog/sydney-rail-shift/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      Co-Designing a 3D Sydney Train Simulator With a 9-Year-Old Rail Expert
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      How real-time playtesting with a 9-year-old Sydney rail enthusiast reshaped a weekend 3D train simulator—from tactile cab controls across five real lines to a driverless M1 Metro control-room pivot.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 7: NEXUS RLM */}
                <a
                  href="/blog/nexus-rlm/"
                  onClick={(e) => handleRouteClick(e, '/blog/nexus-rlm/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      Dusting Off a Year-Old Figma File to Solve &ldquo;Shared Operational Trauma&rdquo;: Designing Nexus RLM
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Rebuilding a 2025 student accommodation workflow into a 15-iteration live React cockpit—and the five operational handoff blind spots surfaced by testing it with my sister, a practising Operations Manager.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 8: STICKER POP STUDIO */}
                <a
                  href="/blog/sticker-pop-studio/"
                  onClick={(e) => handleRouteClick(e, '/blog/sticker-pop-studio/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      Scissors, Paper Tabs, and Pixels: Building a Toca Boca-Inspired Dress-Up Game for My 9-Year-Old Without Writing a Single Line of Code
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Turning 1990s paper-doll nostalgia into a die-cut vinyl sticker dress-up studio with Gemini Canvas—complete with 12 animal stickers, 4 preset stages, and zero lines of code written.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 9: SYNTHETIC FOCUS GROUPS */}
                <a
                  href="/blog/synthetic-focus-groups/"
                  onClick={(e) => handleRouteClick(e, '/blog/synthetic-focus-groups/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF] mb-2">
                      BLOG / RESEARCH OPS &amp; AI WORKFLOWS · ESSAY
                    </div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      From Post-Launch Tsunamis to Synthetic Focus Groups: Designing Human-in-the-Loop Research
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Moving stakeholder friction upstream—from solo SME validation skills to a facilitated Synthetic Focus Group UI with animated chibi personas.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 10: PURRSYNC SYDNEY */}
                <a
                  href="/blog/purrsync-sydney/"
                  onClick={(e) => handleRouteClick(e, '/blog/purrsync-sydney/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF] mb-2">
                      BLOG / WEEKEND AI LAB · CASE STUDY
                    </div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      Why Relentless Manual QA Matters When a Whim Turns Into a Real Project
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Collating public rescue cat listings into one place, catching subtle Supabase and fallback edge cases through hands-on QA, and designing calm, honest error states.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>

                {/* BLOG CARD 11: AI BLOG WORKFLOW SPLIT */}
                <a
                  href="/blog/ai-blog-workflow-split/"
                  onClick={(e) => handleRouteClick(e, '/blog/ai-blog-workflow-split/')}
                  className={`bento-card min-h-[44px] min-w-[44px] p-6 sm:p-8 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/70 hover:shadow-md cursor-pointer group ${SHELL_FOCUS}`}
                >
                  <div>
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF] mb-2">
                      BLOG
                    </div>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24] leading-snug mb-3 transition-colors">
                      How I Fixed Voice Drift and Wasted Credits in My AI Blog Workflow by Splitting Drafting from Packaging
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Turning a single over-extended prompt into two focused steps—plain-UX drafting in chat first, then locked-copy packaging for Antigravity.
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                      Blog
                    </span>
                  </div>
                </a>
              </div>
            </section>
          )}

          {/* ================================================================= */}
          {/* 5. VIEW 4: INDEPENDENT FULL-PAGE BLOG POST READER                 */}
          {/* ================================================================= */}
          {activeView === 'blog-post' && (
            <section className="view-panel max-w-4xl w-full mx-auto px-4 sm:px-8 pb-12 pt-4 sm:pt-6 flex-1 relative z-20 space-y-6" aria-label="Blog Post Reader">
              {/* Sticky Back to Blog Bar */}
              <div className="sticky top-[65px] z-30 -mx-4 sm:-mx-8 px-4 sm:px-8 py-3 bg-[#F8FAFC]/92 dark:bg-[#090D16]/92 backdrop-blur-md border-b border-[#CBD5E1]/80 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2">
                <a
                  href="/blog/"
                  onClick={(e) => handleRouteClick(e, '/blog/')}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] font-mono-jb text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 shadow-2xs ${SHELL_FOCUS}`}
                >
                  <span aria-hidden="true">←</span>
                  <span>Back to Blog</span>
                </a>
                <span className="px-2.5 py-1 rounded-md bg-amber-700 text-white dark:border dark:border-amber-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                  Blog
                </span>
              </div>

              {/* ARTICLE 0: SHIPPING MY PORTFOLIO WITHOUT BEING A DEVELOPER */}
              {activeArticle === 'orchestrating-ai-portfolio' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-3">
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      BLOG // AI-AUGMENTED DESIGN WORKFLOW
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      Shipping My Portfolio Without Being a Developer: How I Orchestrated Gemini, Claude &amp; Antigravity
                    </h1>

                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                      I don&apos;t write production code for a living. Here is how I combined scraps of engineering knowledge, a Senior Staff Engineer partner, and a trio of AI tools to design, audit, and ship this site myself.
                    </p>
                  </div>

                  {/* Section 1 — Bridging the Technical Gap Without Pretending to Be a Dev */}
                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      01 // BRIDGING THE TECHNICAL GAP
                    </h2>
                    <p>
                      Let&apos;s start with an honest baseline: <strong>I have very little formal development background</strong>. Most of what I understand about front-end engineering comes from years of osmosis working side-by-side with engineering squads, asking my partner—a Senior Staff Engineer—whenever I hit a conceptual wall, and rolling up my sleeves through hands-on experimentation.
                    </p>
                    <p>
                      Historically, that gap meant a designer building a custom interactive site had two choices: settle for a rigid no-code template, or spend weeks fighting terminal errors and deployment configs. Pairing AI tools changed the equation completely. By letting AI accelerate the technical heavy lifting—executing local code changes in Antigravity, pushing clean commits to Git, and walking me step-by-step through DNS records, domain transfers, and GitHub Pages deployment—I could keep my energy squarely on UX rigor, typography, and interaction quality instead of getting stuck on syntax.
                    </p>
                  </div>

                  {/* Section 2 — How I Divided the Work Across Gemini, Claude & Antigravity */}
                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      02 // MULTI-TOOL WORKFLOW
                    </h2>
                    <p>
                      Rather than dumping everything into one sprawling chat thread, I treated each AI tool like a specialist on a product team—separating <strong>upstream critique and content strategy</strong> from <strong>downstream code execution</strong>:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#1E293B] space-y-2">
                        <h3 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Gemini (UX Critic, IA Strategist &amp; Content Distiller)
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          Used as an upstream thought partner to tear down navigation bloat, audit WCAG 2.2 AA compliance, and distill deep, multi-section case studies into pocket-sized companion Blog posts so busy readers can get a quick, digestible summary before diving into the full case study.
                        </p>
                      </div>

                      <div className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#1E293B] space-y-2">
                        <h3 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Claude &amp; Antigravity (Code Execution &amp; Local Repo Workflow)
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          Used to translate scoped design instructions into working HTML, Tailwind, and React updates inside my local repository, preview layout changes across viewports, and manage Git commits and live pushes smoothly.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Section 3 — Four UX Bugs AI Helped Me Catch (and Fix) */}
                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      03 // ITERATIVE UX AUDIT
                    </h2>
                    <p>
                      AI doesn&apos;t replace design judgement—it exposes weak information architecture faster. Running structured critique passes between iterations surfaced four concrete UX bugs across the site shell:
                    </p>

                    <ol className="space-y-3">
                      <li className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-amber-200/80 dark:border-[#1E293B]">
                        <strong className="text-[#0F172A] dark:text-[#F8FAFC]">1. &ldquo;Box-in-a-Box&rdquo; Bento Clutter:</strong>{' '}
                        Early grids packed nested pills, stats, and competing buttons inside every card. Stripping cards down to Title + Summary + one standardised bottom-right tag (<code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Case Study</code> or <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Blog</code>) let typography breathe on laptop and tablet screens.
                      </li>

                      <li className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-amber-200/80 dark:border-[#1E293B]">
                        <strong className="text-[#0F172A] dark:text-[#F8FAFC]">2. Navigation Hierarchy Bloat:</strong>{' '}
                        Trimming 7 competing header elements down to 3 clear destinations (<code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Case Studies</code>, <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Blog</code>, <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">About</code>) plus contextual mode controls removed friction in the first few seconds of a visit.
                      </li>

                      <li className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-amber-200/80 dark:border-[#1E293B]">
                        <strong className="text-[#0F172A] dark:text-[#F8FAFC]">3. Single-Page State &amp; Viewport Bugs:</strong>{' '}
                        Fixing preserved scroll positions between articles (<code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">window.scrollTo(0, 0)</code>) and suppressing decorative floating cursors on mobile and tablet widths where they collided with body text kept reading flows clean across devices.
                      </li>

                      <li className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-amber-200/80 dark:border-[#1E293B]">
                        <strong className="text-[#0F172A] dark:text-[#F8FAFC]">4. Retrofitting WCAG 2.2 AA Accessibility:</strong>{' '}
                        Enforcing <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">44x44px</code> minimum touch targets, <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">&gt;= 4.5:1</code> colour contrast, semantic landmarks, and <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">aria-hidden</code> decorative layers across the portfolio shell ensured inclusive defaults in both Light and Dark modes.
                      </li>
                    </ol>
                  </div>

                  {/* Section 4 — The Biggest Takeaway (Prompting With Strict Guardrails) */}
                  <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                      04 // THE BIGGEST TAKEAWAY
                    </h2>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
                      The single most practical lesson for any designer building with AI is this: <strong className="text-white">broad prompts cause regressions</strong>. Whenever an AI coding agent is asked vaguely to &ldquo;clean up&rdquo; or &ldquo;update&rdquo; a file that also contains working interactive components, it risks rewriting state logic, shifting spacing tokens, or breaking features that already work.
                    </p>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
                      Learning to write tightly scoped prompts with explicit <em className="text-amber-200">Do-Not-Touch Guardrails</em>—protecting working interactive prototypes while iterating strictly on outer shell layouts or copy—is what turned AI from an unpredictable code generator into a reliable execution partner.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">CONTINUE EXPLORING</span>
                      <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Browse more field notes on the Blog or explore full Case Studies.</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="/case-studies/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Explore Case Studies →
                      </a>
                      <a
                        href="/blog/"
                        onClick={(e) => handleRouteClick(e, '/blog/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Back to All Blog Posts
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* ARTICLE 1: DUAL-STAGE AI DESIGN OPERATING MODEL */}
              {activeArticle === 'ai-design-operating-model' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold">
                      <span>BLOG / DESIGNOPS · CASE STUDY</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      How I Architected a Dual-Stage AI Operating Model for a 6-Person Product Design Team (With Zero New Spend)
                    </h1>

                    <div className="space-y-1 font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Role:</strong> Senior Product &amp; Systems Designer (Initiative Lead &amp; Architect)</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Scope:</strong> 6-Designer Product Team · Pre-Contract Discovery &amp; Post-Contract DBT Delivery</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Stack:</strong> Figma Enterprise, Figma MCP, Claude Code, Playwright, Internal Enterprise Cloud</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">4 Skills</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 uppercase">Standardised Workflows</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F4C5C] dark:text-[#2DD4BF]">~50–80%</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Prototype &amp; Scoping Speed</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-emerald-800 dark:text-emerald-300">2–3x</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Critique Throughput</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-amber-900 dark:text-[#FBBF24]">$0</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">New Software Spend</div>
                      </div>
                    </div>
                  </div>

                  <p>
                    A few months ago, leadership issued a direct challenge: <strong>our design team was lagging behind the rest of the organisation on AI innovation, and we needed a concrete plan to close the gap.</strong>
                  </p>

                  <p>
                    When most design teams hear <em>&ldquo;we need to adopt AI,&rdquo;</em> the default reaction is a scattered collection of personal prompt lists, random plug-ins, or shiny new SaaS subscriptions that stall in security review. Across a 6-designer team juggling parallel client streams, ad-hoc experiments don’t scale—they create inconsistent outputs and shadow workflows.
                  </p>

                  <p>
                    My <strong>Eureka moment</strong> came when I stopped looking for AI tools to tack onto our existing habits and instead mapped where delivery actually stalled across both <strong>Pre-Contract Discovery</strong> and <strong>Post-Contract DBT (Design, Build, Test)</strong> execution. By building a working proof-of-concept first—and pairing every automated workflow with strict team governance—I turned an executive mandate into a scalable <strong>4-Skill operating model</strong> using tools we already owned.
                  </p>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Step 1: Prove Dual-Use Value Before Pitching Strategy
                    </h2>
                    <p>
                      Before writing a single slide for leadership, I wanted tangible proof that AI could solve real delivery bottlenecks without creating security or DevOps headaches.
                    </p>
                    <p>
                      In a client-delivery environment, static Figma screens break down at two critical moments:
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>
                        <strong>Pre-Contract Discovery Workshops:</strong> Static mocks fail to surface complex business rules fast enough while scoping requirements with clients.
                      </li>
                      <li>
                        <strong>Post-Contract Client Validation:</strong> Click-through prototypes lack real text inputs, form validation, and end-to-end flow continuity—leading to misinterpretation and late feedback during client sign-off.
                      </li>
                    </ul>
                    <p>
                      Using <strong>Figma MCP and Claude Code</strong>, I architected a repeatable workflow that translates rough requirements or static Figma flows directly into a live, interactive web prototype—complete with real input validation, design system tokens, and a built-in pinned-commenting layer. Crucially, the entire prototype and feedback layer runs <strong>100% self-hosted inside our internal cloud infrastructure</strong>, meaning zero third-party vendor dependencies and zero external data exposure. Once Engineering and Security leadership greenlit that proof-of-concept, the conversation shifted from <em>&ldquo;Should we use AI?&rdquo;</em> to <em>&ldquo;How do we standardise this across the whole team?&rdquo;</em>
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Step 2: Map 4 Standardised AI Skills Across Pre-Contract &amp; DBT Delivery
                    </h2>
                    <p>
                      Rather than treating AI as a novelty, I packaged four reusable <strong>AI Skills</strong> mapped directly to the lifecycle stages where our team experienced the highest friction:
                    </p>

                    <div className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#1E293B] space-y-2.5">
                      <h3 className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                        Track A: Pre-Contract Discovery &amp; Solution Planning
                      </h3>
                      <ul className="list-disc pl-5 space-y-2.5">
                        <li>
                          <strong>Discovery Workshops → <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">rapid-prototype-builder</code> (Rapid Discovery Mode):</strong> Translates rough business requirements into quick interactive screens during early client workshops to uncover hidden business rules before contracts are locked.
                        </li>
                        <li>
                          <strong>Estimation War Rooms → <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">brd-wireframe-builder</code>:</strong> Co-pilots live scoping sessions by converting BA/SME notes directly into low-fidelity, auto-layout Figma wireframes and structured developer estimation tags (<code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">[DATA INPUTS]</code>, <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">[CONDITIONAL LOGIC]</code>, <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">[OPEN QUESTION]</code>) in <strong>60–90 seconds</strong>—cutting scoping wireframe turnaround by <strong>~50–60%</strong> and enabling simultaneous requirement + wireframe handoff for tighter engineering estimates.
                        </li>
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#1E293B] space-y-2.5">
                      <h3 className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                        Track B: Post-Contract Delivery (Design, Build, Test)
                      </h3>
                      <ul className="list-disc pl-5 space-y-2.5">
                        <li>
                          <strong>DBT Design → <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">design-peer-reviewer</code>:</strong> With six designers across contracted streams, a single complex flow could easily consume an entire daily critique block on routine spacing, accessibility, or component-library fixes—delaying teammates by a full day. This Skill runs an automated first-pass audit against our multi-brand Design System libraries, WCAG 2.2 AA standards, NN/g heuristics, and Laws of UX, separating obvious <strong><code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">[SELF-FIX]</code></strong> hygiene items from nuanced <strong><code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">[DISCUSS WITH TEAM]</code></strong> UX trade-offs. <strong>Impact:</strong> <strong>2–3x more designs reviewed per session</strong> with zero spillover delays.
                        </li>
                        <li>
                          <strong>DBT Validate (Proven) → <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">rapid-prototype-builder</code> (E2E Validation Mode):</strong> Converts full end-to-end happy paths (onboarding through submission) plus key edge cases into a self-hosted interactive web app with pinned client commenting—running <strong>~70–80% faster than manual conditional Figma wiring</strong>.
                        </li>
                        <li>
                          <strong>DBT Test → <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">design-qa</code>:</strong> Pairs Figma MCP with Playwright to run a 1:1 diff between live staging builds and Figma specs, catching subtle CSS, token, and microinteraction drift and outputting an issue-tracker-ready visual bug list—cutting Design QA cycles by <strong>~60%</strong>.
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      Step 3: Pair Every Skill With Governance (Ways of Working)
                    </h2>
                    <p>
                      <strong>Tools alone don’t scale a design team—clear operating rules do.</strong> Without guardrails, AI workflows quickly blur source-of-truth files or introduce scope creep during client sign-offs. Every Skill ships with a mandatory <strong>Ways of Working (WoW) Charter</strong> tailored to its delivery phase:
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-white dark:bg-[#111827]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                        <thead>
                          <tr className="bg-amber-50/80 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-800/70 font-mono-jb text-[11px] uppercase text-[#0F172A] dark:text-[#F8FAFC]">
                            <th className="py-3 px-4 font-bold w-1/3">Skill &amp; Phase</th>
                            <th className="py-3 px-4 font-bold">Core Governance Rule</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                          <tr>
                            <td className="py-3 px-4 align-top">
                              <code className="font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">brd-wireframe-builder</code>
                              <div className="text-xs italic text-slate-600 dark:text-slate-400 mt-1">(Solution Planning)</div>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Governs rapid low-fidelity wireframing strictly for pre-contract sizing, enforcing standardised estimation tags and mandatory BA/PO sign-off before engineering handoff.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              <code className="font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">design-peer-reviewer</code>
                              <div className="text-xs italic text-slate-600 dark:text-slate-400 mt-1">(DBT Design)</div>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Enforces a mandatory self-audit gate before booking team review time: designers resolve all <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">[SELF-FIX]</code> items independently and escalate only <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">[DISCUSS WITH TEAM]</code> trade-offs.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              <code className="font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">rapid-prototype-builder</code>
                              <div className="text-xs italic text-slate-600 dark:text-slate-400 mt-1">(Discovery &amp; DBT Validate)</div>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Enforces <strong>End-to-End Scope Discipline</strong> during DBT—building the complete happy path plus 1–2 critical edge cases for client sign-off—while keeping <strong>Figma (not coded prototypes)</strong> as the single source of truth for developer handoff.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              <code className="font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">design-qa</code>
                              <div className="text-xs italic text-slate-600 dark:text-slate-400 mt-1">(DBT Test)</div>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Scopes the dedicated QA designer strictly to visual, token, and microinteraction fidelity (separate from functional requirements QA) with clear bug-severity thresholds.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      Step 4: Roll Out Without Disrupting Active Sprints
                    </h2>
                    <p>
                      The quickest way to kill an internal innovation initiative is to force unvetted tools onto a team mid-deadline. Instead, I structured an <strong>opportunity-driven, 3-phase rollout</strong>:
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Phase 1 — Build &amp; Govern (~90–120 mins per Skill):</strong> Package all four Skills, design system rules, and WoW charters inside our shared LLM workspace using existing enterprise licenses—<strong>$0 in incremental software spend</strong>.
                      </li>
                      <li>
                        <strong>Phase 2 — Internal Designer Sandbox (1–2 Weeks):</strong> Stress-test all four Skills and governance rules across all six designers on sample screens, refine edge cases, and host an internal team demo.
                      </li>
                      <li>
                        <strong>Phase 3 — Opportunity-Driven Live Deployment:</strong> Roll out critique, prototyping, and visual QA immediately into active DBT streams, while keeping discovery and scoping co-pilots on standby for upcoming client workshops and war rooms.
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                      KEY TAKEAWAY FOR DESIGNERS
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                      Closing an AI innovation gap doesn’t require chasing every new model release or buying another seat-based SaaS tool. When you treat <strong className="text-white">AI workflows like design system components</strong>—aligned to commercial milestones, governed by clear rules, and tied to measurable delivery bottlenecks—adoption stops being a mandate from leadership and becomes the fastest way for designers to do their best work.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">CONTINUE EXPLORING</span>
                      <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Browse more field notes on the Blog or view all selected work.</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="/case-studies/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        View All Selected Work
                      </a>
                      <a
                        href="/blog/"
                        onClick={(e) => handleRouteClick(e, '/blog/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Back to Writing &amp; Notes
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* ARTICLE 2: HARBOURVIEW COMPANION ARTICLE */}
              {activeArticle === 'harbourview' && (
              <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold mb-3">
                    <span>BLOG · COMPANION ARTICLE</span>
                    <a
                      href={HARBOURVIEW_PROTOTYPE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`min-h-[44px] px-3 py-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900/60 border border-teal-200 dark:border-teal-800 text-[#0F4C5C] dark:text-[#2DD4BF] transition inline-flex items-center ${SHELL_FOCUS}`}
                    >
                      Launch Harbourview v3.4 Prototype ↗
                    </a>
                  </div>

                  <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                    How I Designed an Enterprise Healthcare Portal Under NDA—Using "Coffee-Break Sprints" and a Custom AI Clinical SME
                  </h1>
                </div>

                <p>
                  Every senior product designer eventually hits the same portfolio paradox: <strong>the best systems work you've ever done is locked behind an NDA.</strong>
                </p>

                <p>
                  In my day job, I solve complex, high-compliance enterprise workflows in finance. When it came time to refresh my portfolio, I couldn't show proprietary screens or internal data models. Creating a pretty "redesign" of a consumer app felt hollow—it wouldn't prove I could untangle multi-stakeholder rules, regulatory edge cases, and legacy database constraints.
                </p>

                <p>
                  So I set myself a challenge: <strong>pick a completely different high-stakes domain, build a custom AI Subject Matter Expert (SME) to simulate real-world regulatory pressure, and ship an end-to-end, engineering-ready system in 15-minute "coffee-break" sprints.</strong>
                </p>

                <p>
                  Here is how I designed the <strong>Harbourview Digital Pre-Admission &amp; Triage Portal</strong> for Australian private day surgery—and what building with an AI domain partner taught me about systems thinking, visual QA, and catching my own blind spots.
                </p>

                <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                  <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                    Step 1: Turning AI Into a Domain Critic, Not a Yes-Man
                  </h2>
                  <p>
                    Before sketching a single wireframe, I built a reusable <strong>Australian Clinical Nurse &amp; Practice Operations SME</strong> prompt persona grounded in real local standards: <strong>NSQHS Safety Standards, Medicare/DVA billing rules, ECLIPSE Online Eligibility Checking, Australian Privacy Principles (APP), and the 1 July 2026 Medicare Assignment of Benefit (AoB) electronic rules</strong>.
                  </p>
                  <p>
                    Instead of asking <em>"Is this form good?"</em>, I forced the AI SME to audit my drafts for <strong>how a real clinic would break them</strong>. Within two coffee breaks, it surfaced four critical operational traps:
                  </p>
                  <ul className="list-disc pl-5 space-y-2.5">
                    <li>
                      <strong>Never silently overwrite master Practice Management Software (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Gentu/Genie</code>) records:</strong> If a patient types a new allergy or address on their phone, an Intake RN must approve it in a <strong>side-by-side diff queue</strong> before it writes back to the clinical database.
                    </li>
                    <li>
                      <strong>Split surgical consent in two:</strong> Surgeons must lock <strong>Part A (Procedure &amp; Laterality)</strong> at booking (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">T-14 Days</code>) so a patient or admin can never accidentally alter <em>Left Knee</em> to <em>Right Knee</em>. Meanwhile, if a family <strong>Carer</strong> (without legal guardianship) fills out the form, <strong>Part B Surgical Consent</strong> must automatically lock for on-site patient signature on admission day.
                    </li>
                    <li>
                      <strong>Separate clinical clearance (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">T-3 Days</code>) from fasting (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">T-1 Day</code>):</strong> Adding a <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">T-1 Day (2:00 PM)</code> <strong>1-tap 24-hour micro-check</strong> catches last-minute antibiotics or infections before admission morning.
                    </li>
                    <li>
                      <strong>Respect real role boundaries:</strong> Australian clinics don't build two separate portals for nurses and surgeons—they use <strong>one unified internal workspace</strong> with strict Role-Based Access Control (RBAC).
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-3">
                  <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                    Step 2: Testing Weird Real-World Edge Cases (Like Getting Married Two Weeks Before Surgery)
                  </h2>
                  <p>
                    What happens when the clinic's database auto-fills a patient's <strong>maiden name</strong> (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800/70 text-[#0F172A] dark:text-[#F8FAFC]">Sarah Jenkins</code>), but she got married two weeks ago and updated her <strong>Medicare card</strong> (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800/70 text-[#0F172A] dark:text-[#F8FAFC]">Sarah Mitchell</code>)?
                  </p>
                  <p>
                    If you simply overwrite <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800/70 text-[#0F172A] dark:text-[#F8FAFC]">Jenkins</code> with <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800/70 text-[#0F172A] dark:text-[#F8FAFC]">Mitchell</code>, you break the link to the GP referral written three months earlier; if you leave <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800/70 text-[#0F172A] dark:text-[#F8FAFC]">Jenkins</code>, Services Australia rejects the Medicare claim on theatre day. The UX solution: automatically retain the old surname in a <strong><code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800/70 text-[#0F172A] dark:text-[#F8FAFC]">Previous / Maiden Name (AKA)</code></strong> field to satisfy <strong>NSQHS 3-point patient identification</strong>, while triggering a Medicare card verification prompt before billing.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                  <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                    Step 3: Why Visual QA Still Needs Human Eyes
                  </h2>
                  <p>
                    Spinning up a live, interactive React prototype across three surfaces—<strong>Patient Mobile Magic-Link (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">390px</code>)</strong>, <strong>Chloe's RN Triage Workspace</strong>, and <strong>Dr. Marcus Thorne's Daily Theatre List</strong>—exposed UI flaws you only catch when clicking through on a tablet:
                  </p>
                  <ol className="list-decimal pl-5 space-y-2.5">
                    <li>
                      <strong>Cognitive Overload:</strong> Tucking demo controls into a collapsible floating drawer and converting sections into <strong>progressive accordions</strong>—paired with a <strong>44px Interactive Readiness Jump-Bar</strong>—gave the clinical workspace room to breathe.
                    </li>
                    <li>
                      <strong>An Accidental RBAC Leak:</strong> Removing a leaked <em>"Switch to RN Triage Workspace"</em> button from Dr. Thorne's header restored clean AHPRA/NSQHS audit boundaries.
                    </li>
                    <li>
                      <strong>Tablet Badge Wrapping:</strong> Capping status taxonomy at 13 characters (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">THEATRE READY</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">WARD SIGN-OFF</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">TRIAGE HOLD</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">LATE CHANGE</code>) with strict single-line <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">whitespace-nowrap</code> rules kept every row scannable on iPad viewports without touch-hostile hover tooltips.
                    </li>
                  </ol>
                </div>

                <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                  <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Step 4: Shifting Accessibility Left
                  </h2>
                  <p>
                    Right as I was outlining the engineering handoff, I realised I had placed <strong>WCAG 2.2 AA accessibility</strong> inside Phase 4 instead of <strong>BRD v1.0</strong>. In Australian day surgery, patients are routinely elderly, visually impaired, or filling out intake forms one-handed after an injury. I immediately amended the BRD (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/70 text-[#0F172A] dark:text-[#F8FAFC]">FR-13</code>) and ran a full accessibility retrofit (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/70 text-[#0F172A] dark:text-[#F8FAFC]">v3.4</code>): hardening contrast ratios to <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/70 text-[#0F172A] dark:text-[#F8FAFC]">&gt;= 4.5:1</code>, enforcing <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/70 text-[#0F172A] dark:text-[#F8FAFC]">&gt;= 44x44px</code> touch targets, and wiring up <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/70 text-[#0F172A] dark:text-[#F8FAFC]">aria-expanded</code> accordions and <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/70 text-[#0F172A] dark:text-[#F8FAFC]">aria-live</code> screen-reader alerts.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                  <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                    Step 5: Where AI Accelerates—and Where Real People Must Take Over
                  </h2>
                  <p>
                    With how fast AI tooling is advancing, I could realistically use AI to accelerate several of the next technical steps on my roadmap—drafting API integration specs for Services Australia PRODA/ECLIPSE, stress-testing edge-case state matrices, or scaffolding tokenised WCAG 2.2 AA design system components.
                  </p>
                  <p>
                    <strong>What AI cannot do is replace real people with real pain points.</strong>
                  </p>
                  <p>
                    Simulated SME personas are phenomenal for catching compliance rules and structural blind spots early, but they cannot tell you how an anxious 74-year-old patient feels filling out a pre-admission link on their phone the night before knee surgery, or whether an intake nurse juggling back-to-back calls actually trusts a side-by-side PMS diff queue under real clinic pressure. In a real-world setting, the very next step isn't shipping code—it's sitting beside real patients, carers, nurses, and surgeons to test whether this workflow genuinely makes their lives easier.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                  <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                    KEY TAKEAWAY FOR DESIGN LEADERS &amp; PRODUCT BUILDERS
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                    Breaking through an NDA portfolio block—or de-risking a complex enterprise domain—doesn't require waiting for permission or fabricating surface-level redesigns. When you treat <strong className="text-white">AI domain personas as structured sparring partners</strong>—grounded in real regulatory constraints, stress-tested through visual QA, and paired with <strong className="text-white">honest human field validation</strong>—you shift design from decorative screens to resilient systems thinking.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">EXPLORE THE COMPLETE SYSTEM</span>
                    <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Read the full Harbourview Case Study or test the v3.4 WCAG 2.2 AA prototype.</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="/case-studies/harbourview/"
                      onClick={(e) => handleRouteClick(e, '/case-studies/harbourview/')}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                    >
                      Full Case Study
                    </a>
                    <a
                      href={HARBOURVIEW_PROTOTYPE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                    >
                      Launch Harbourview Prototype ↗
                    </a>
                  </div>
                </div>
              </article>
              )}

              {/* ARTICLE 3: CAT CHAOS ARCADE (WEEKEND AI LAB BLOG POST) */}
              {activeArticle === 'cat-chaos-arcade' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold">
                      <span>BLOG · WEEKEND AI LAB</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      How I Built and Shipped a 6-Game 3D Claymorphic Web Arcade With My 9-Year-Old (Using AI-Assisted Workflows)
                    </h1>

                    <div className="space-y-1 font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1">
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Role:</strong> Lead Product Designer &amp; Art Director</span>
                        <span className="hidden sm:inline" aria-hidden="true">·</span>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Co-Creator &amp; Designated QA Partner:</strong> My 9-Year-Old Daughter</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Chief Muse &amp; Default Hero Cat:</strong> Ringo (Our Siamese Cat)</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">AI Engineering Stack:</strong> Gemini (Prompt &amp; UX Architecture) + Antigravity (Code &amp; Git Deployment)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">6 Mini-Games</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 uppercase">Shipped in One Sprint</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F4C5C] dark:text-[#2DD4BF]">10 3D Clay Cats</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Zero Heavy WebGL</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-emerald-800 dark:text-emerald-300">100% iPad-First</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Real-Time Kid QA</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-amber-900 dark:text-[#FBBF24]">2 Deploy Modes</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Self-Hosted + Portal</div>
                      </div>
                    </div>
                  </div>

                  <p>
                    This weekend’s AI Lab started with a simple goal: build something fun, tactile, and cat-obsessed for my 9-year-old daughter to play on her iPad—and pay tribute to the true chaos agent of our household, <strong>Ringo, our Siamese cat</strong>, who serves as the arcade's default Hero Cat.
                  </p>

                  <p>
                    What surprised me wasn't just how fast the prototype came together—it was the <strong>Eureka moment</strong> watching her test the early builds. Seeing her genuinely laugh and squeal at the screen sparked a bigger product question: <em>If a 9-year-old is having this much fun with it, what if other kids her age would love playing it too—and could I package it for kid-safe web game portals to earn passive revenue?</em>
                  </p>

                  <p>
                    As a designer, writing production React code and configuring deployment pipelines aren't things I can do solo. By pairing <strong>Gemini</strong> (for UX architecture, art direction, and prompt structuring) with <strong>Antigravity</strong> (for writing the code and pushing updates), I learned how to spin up a GitHub repository, connect it to automated hosting, and turn AI into a seamless engineering partner. Once that setup was in place, I was freed up to stay squarely in my zone of genius: art direction, design systems, and volleying ideas back and forth with my designated 9-year-old QA and business partner.
                  </p>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Step 1: Ideate From Real Cat Behaviour &amp; Refine Through Kid Playtesting
                    </h2>
                    <p>
                      Instead of starting with generic arcade templates, we tapped directly into lived experience as cat owners—brainstorming the funniest, most recognizable things Ringo actually does around the house, exaggerating each quirk into a playable mechanic, and fine-tuning them on an iPad touchscreen:
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Alley Cat Screamer (Territorial Puff-Ups → Button-Mashing Tug-of-War):</strong> Inspired by dramatic hallway standoffs, players mash to puff up their cat past 80% before triggering randomised comic finishing moves (<em>Swat, Claw, Hiss, Bite</em>).
                      </li>
                      <li>
                        <strong>Cat Play Date (Feline Chemistry → Two-Stage State Flow):</strong> Inspired by unpredictable multi-cat introductions. Originally built as a cramped split-screen layout, iPad testing showed the 10-cat roster felt squished—so I redesigned it into a two-stage full-screen flow: picking a trio in <em>The Cat Cafe</em>, followed by a theatrical velvet curtain-opening reveal on <em>The Play Rug</em>.
                      </li>
                      <li>
                        <strong>3:00 AM Zoomies (Midnight Sprints → Paced Endless Runner):</strong> Gamifying the universal 3:00 AM hallway sprint. We tuned difficulty pacing by giving young players a 12-second low-obstacle warm-up (<em>Roomba, slippers, sleeping puppy</em>) before introducing tall double-jump obstacles (<em>Cactus Cat Tree</em>) paired with a contextual <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">"TAP TWICE!"</code> prompt.
                      </li>
                      <li>
                        <strong>The Forbidden Belly Rub (The Trap → Risk/Reward Timing):</strong> Every cat owner knows two belly rubs are heaven and the third is a trap. We tuned warning telegraphs (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">"TAIL TWITCHING... LET GO!"</code>) and added full keyboard (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Spacebar</code>) parity alongside touch controls.
                      </li>
                      <li>
                        <strong>Gravity Tester (Pushing Things Off Counters → Camera Framing &amp; "Cat Logic"):</strong> Based on a cat's pure compulsion to bat items off high surfaces just to watch them fall. Screen-recording reviews caught a floating cat avatar and an awkward mid-air catch arm—so we zoomed the camera in 40%, grounded Ringo right on the counter edge, randomised the target bar every round, and replaced the floating arm with a classic off-screen cartoon human hand swooping in from the viewport edge.
                      </li>
                      <li>
                        <strong>Laser Dot Lunatic (Obsessive Pouncing → Bounded Win/Loss Loop):</strong> Replaced an endless timer with 3 Yarn Ball Lives, teleport fake-outs, and a clear 12-catch victory condition.
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      Step 2: Enforce Design System Tokens &amp; Dual-Mode Governance
                    </h2>
                    <p>
                      Once all six games were playable, rapid AI generation had introduced visual drift—buttons had mismatched padding, inputs picked up harsh default borders, and onboarding screens diverged. Before polishing the art style, I locked down strict design tokens and build governance:
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-white dark:bg-[#111827]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                        <thead>
                          <tr className="bg-amber-50/80 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-800/70 font-mono-jb text-[11px] uppercase text-[#0F172A] dark:text-[#F8FAFC]">
                            <th className="py-3 px-4 font-bold w-1/3">System Layer</th>
                            <th className="py-3 px-4 font-bold">Governance &amp; Implementation</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                          <tr>
                            <td className="py-3 px-4 align-top">
                              <strong className="text-[#0F172A] dark:text-[#F8FAFC]">Component Tokens</strong>
                              <div className="mt-1">
                                <code className="font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">.clay-*</code>
                              </div>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Enforced uniform spacing, border radii, and touch targets across all screens using <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">.clay-card-lg</code> (<code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">32px</code> radius), <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">.clay-card-md</code> (<code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">24px</code>), <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">.clay-btn-primary</code> (<code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">52px</code> min-height), and <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">.clay-pill</code> HUD badges.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              <strong className="text-[#0F172A] dark:text-[#F8FAFC]">Standardised Onboarding</strong>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Created a reusable <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">&lt;GameOnboarding/&gt;</code> overlay across all 6 games with 3-step visual instructions, a global <em>"Skip All Intros"</em> toggle, and a persistent <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">?</code> Help trigger.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              <strong className="text-[#0F172A] dark:text-[#F8FAFC]">Portal Compliance Flag</strong>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Built a <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">VITE_PORTAL_MODE</code> switch that strips external links and bundles fonts locally so the exact same Git repository deploys to both our standalone site and strict third-party game portals.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              <strong className="text-[#0F172A] dark:text-[#F8FAFC]">Living Build Log</strong>
                              <div className="mt-1">
                                <code className="font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] bg-slate-50 dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">BUILD_LOG.md</code>
                              </div>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Configured Antigravity to automatically append commit summaries to a living Markdown changelog, synced directly into a Google Notebook for continuous documentation.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Step 3: Solve the "3D Clay" Performance Bottleneck Without Heavy Engines
                    </h2>
                    <p>
                      With the mechanics and system tokens standardised, we tackled the signature aesthetic. Looking closely at early builds of Ringo on the iPad helped us define what true "3D clay" needed to feel like—without relying on heavy WebGL libraries (like Three.js) or <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">.gltf</code> model files that bloat bundle sizes and lag on mobile Safari.
                    </p>
                    <p>
                      To keep load times instant while achieving a squishy, Nintendo-style <strong>Claymorphic</strong> look, we engineered a pure <strong>2D-to-3D SVG Shading System</strong>:
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Layered Lighting &amp; Volume:</strong> Instead of flat vector fills, Ringo and all 9 other playable breeds (from <em>Biscuit the Tabby</em> to <em>Marshmallow the Ragdoll</em>) share a unified SVG <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">&lt;defs&gt;</code> lighting rig combining top-left radial highlights, inner <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">feDropShadow</code> volume glows, glossy eye glints, and grounded floor shadows.
                      </li>
                      <li>
                        <strong>Selective Realism:</strong> Playtesting also taught us when <em>not</em> to apply claymorphism—excluding the laser pointer in <em>Laser Dot Lunatic</em> from 3D shading so it renders as pure, glowing optical light rather than a solid red ball.
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      Step 4: Ship Continuous Updates via Git-Connected Deployment
                    </h2>
                    <p>
                      Because the entire codebase lives in GitHub with automated builds connected to Cloudflare Pages, every UX polish pass—from proofreading UI copy across all files to tuning touch hitboxes on iPad—goes live in seconds with zero manual deployment overhead.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Next Steps: Moving From Weekend Prototype to Public Launch &amp; Monetisation
                    </h2>
                    <p>
                      With the core 6-game arcade built and kid-tested, the next phase is turning that early <strong>Eureka moment</strong> into a real-world launch:
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Dual-Track Distribution (Game Portals + Standalone Site):</strong> Investigate the exact technical and submission requirements to publish <em>Cat Chaos Arcade</em> on kid-friendly web game portals (such as Poki and CrazyGames), while also maintaining our own standalone hosted destination.
                      </li>
                      <li>
                        <strong>AI-Assisted Launch Readiness &amp; QA:</strong> Partner with Gemini and Antigravity to pin down each platform's compliance checklists—covering bundle size limits, offline/local asset bundling, ad-SDK or zero-external-link rules, and mobile/tablet viewport sign-off—so the build is cleanly packaged and ready for formal portal review and deployment.
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                      KEY TAKEAWAY FOR DESIGNERS
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                      You don't need to be a software engineer to ship real software anymore—you need <strong className="text-white">art direction, systems thinking, and fast user feedback</strong>. Once AI handles the heavy lifting of code and deployment, designers can focus 100% of their energy on craft, design tokens, and testing ideas with real users (even if your toughest QA lead is 9 years old—and your creative director is a gigantic Siamese cat named Ringo).
                    </p>
                  </div>

                  <aside
                    aria-label="P.S. Meet the Muse"
                    className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-200/90 dark:border-[#1E293B] flex flex-col sm:flex-row items-start sm:items-center gap-4"
                  >
                    <div className="w-[88px] h-[88px] sm:w-24 sm:h-24 rounded-xl shrink-0 overflow-hidden bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-[#1E293B] flex items-center justify-center">
                      {!ringoImgError ? (
                        <img
                          src="/images/ringo-real.jpg"
                          alt="Ringo, our Siamese cat and Chief Muse"
                          onError={() => setRingoImgError(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-amber-50/70 dark:bg-amber-950/40 text-amber-900/80 dark:text-[#FBBF24] p-2 text-center">
                          <svg className="w-7 h-7 mb-1 text-amber-700/80 dark:text-[#FBBF24]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 10V5l3.5 2.5A7.5 7.5 0 0 1 12 7a7.5 7.5 0 0 1 3.5.5L19 5v5a6.5 6.5 0 0 1-14 0Z" />
                            <path d="M9.5 11.5h.01M14.5 11.5h.01" />
                            <path d="M10.5 14.5c.45.35 1 .5 1.5.5s1.05-.15 1.5-.5" />
                          </svg>
                          <span className="font-mono-jb text-[9px] font-semibold uppercase tracking-wider leading-tight">Ringo Photo</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="font-mono-jb text-[10px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                        P.S. MEET THE MUSE
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                        Ringo came into our lives right in the middle of the pandemic and immediately made life brighter for both me and my daughter. He is the ultimate snuggle buddy—and like any self-respecting cat, he insists on sleeping on your lap even though he is legitimately gigantic (not my words—his vet’s!). Full of mischief, anything he knocks over or breaks around the house is instantly "fixed" the second he looks up, blinks slowly, and starts purring—meaning he is forgiven on the spot.
                      </p>
                    </div>
                  </aside>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">PLAY THE LIVE ARCADE</span>
                      <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Try all 6 mini-games in Cat Chaos Arcade or browse more case studies.</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="https://klaklaaa.github.io/cat-chaos-arcade/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Play Cat Chaos Arcade Live ↗
                      </a>
                      <a
                        href="/case-studies/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        View All Case Studies
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* ARTICLE 4: WHY "JUST ADD WIREFRAMES TO THE BRD" FAILED */}
              {activeArticle === 'brd-wireframes-workshop' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold">
                      <span>WRITING &amp; NOTES / DESIGN OPS · CASE STUDY</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      Why "Just Add Wireframes to the BRD" Failed—And the 3-Part Workshop That Fixed Our Handoff
                    </h1>

                    <div className="space-y-1 font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1">
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Role:</strong> Product Designer &amp; Workshop Facilitator</span>
                        <span className="hidden sm:inline" aria-hidden="true">·</span>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Status:</strong> Workflow Ratified · Pilot Pending</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Collaborators:</strong> Engineering, QA, DevOps, Business Analysts &amp; Product Design</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">3-Part</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 uppercase">Cross-Functional Workshop</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F4C5C] dark:text-[#2DD4BF]">3 Tiers</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Wireframe Fidelity Scale</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-emerald-800 dark:text-emerald-300">4 Disciplines</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Eng, QA, DevOps &amp; BA Aligned</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-amber-900 dark:text-[#FBBF24]">100%</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">UX Ownership Clarity</div>
                      </div>
                    </div>
                  </div>

                  <p>
                    For a long time, our handoff into the solution planning phase relied on a single artefact: a text-heavy <strong>Business Requirements Document (BRD)</strong> written on Confluence. Engineering, QA, DevOps, and Design were all expected to read the same wall of written requirements and produce accurate delivery estimates—which predictably led to wide estimation gaps, hidden assumptions, and late surprises once build began.
                  </p>

                  <p>
                    The real turning point came when an engineer spoke up candidly about the root problem: <em>they simply didn&apos;t have enough imagination to estimate accurately from a Confluence page alone</em>—they needed wireframes paired alongside the BRD to see how screens, states, and interactions actually connected.
                  </p>

                  <p>
                    It sounded like an easy fix. We added &ldquo;include wireframes in the BRD&rdquo; straight into our workflow—and almost immediately, the handoff fell into shambles. Nobody agreed on what a wireframe should look like, how polished it needed to be, or who was even supposed to make it. That breakdown sparked the <strong>Eureka moment</strong>: we hadn&apos;t failed at wireframing—we had failed at shared definition and aligned expectations. To fix it properly, I designed and facilitated a <strong>3-part cross-functional workshop</strong> across Engineering, QA, DevOps, Business Analysts, and Product Design.
                  </p>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Shift 1: The Blind Fidelity Experiment (Uncovering the Vocabulary Gap)
                    </h2>
                    <p>
                      Before debating process diagrams, we needed to prove why everyone was talking past each other. In Session 1, I ran a blind voting experiment showing three unlabeled screen examples and asked every participant—engineers, QA, DevOps, BAs, and designers alike—to vote on what they pictured when someone said <em>&ldquo;BRD wireframe.&rdquo;</em>
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#111827]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-[#090D16] border-b border-slate-200 dark:border-[#1E293B] font-mono-jb text-[11px] uppercase text-[#0F172A] dark:text-[#F8FAFC]">
                            <th className="py-3 px-4 font-bold w-1/5">Option</th>
                            <th className="py-3 px-4 font-bold w-1/4">Fidelity Level</th>
                            <th className="py-3 px-4 font-bold">Visual Treatment &amp; Content</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                          <tr>
                            <td className="py-3 px-4 align-top font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                              Option 1
                            </td>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              Low-Fidelity
                            </td>
                            <td className="py-3 px-4 align-top">
                              Grayscale structural boxes, lines, and squiggles focused purely on rough layout and flow.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                              Option 2
                            </td>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              Mid-Fidelity
                            </td>
                            <td className="py-3 px-4 align-top">
                              Grayscale layout with clearly defined UI elements (buttons, inputs, tables) and <em>Lorem ipsum</em> placeholder text.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-mono-jb text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                              Option 3
                            </td>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              High-Fidelity
                            </td>
                            <td className="py-3 px-4 align-top">
                              Full brand colours, polished styling, and realistic stand-in microcopy.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p>
                      <strong>The Eye-Opening Result:</strong> Votes scattered across the board—and most tellingly, <strong>even the designers voted differently</strong> on what a &ldquo;BRD wireframe&rdquo; meant. If the design team itself didn&apos;t share one definition, it was no wonder our cross-functional handoff had broken down.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      Shift 2: Replacing Rigid Rules With a &ldquo;Depends On&rdquo; Fidelity Model
                    </h2>
                    <p>
                      Rather than forcing one rigid artefact for every project size, Session 2 focused on reaching a pragmatic consensus that balanced estimation clarity against real delivery timelines:
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Default Standard (Option 2 — Mid-Fidelity Grayscale):</strong> Used whenever time and resources allow, giving Engineering and QA unmistakable component structure and interaction cues without burning days on visual polish.
                      </li>
                      <li>
                        <strong>Time-Constrained Fallback (Option 1 — Low-Fidelity Boxes):</strong> Explicitly agreed upon as acceptable when BRD and estimation turnarounds are tight or when the functional scope is straightforward.
                      </li>
                      <li>
                        <strong>Out of Scope for BRD (Option 3 — High-Fidelity):</strong> Formally decoupled from early BRD estimation so teams stop mistaking early scoping visuals for final UI sign-off.
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Shift 3: Fixing Broken Ownership (From Default BA Assumption to War-Room UX)
                    </h2>
                    <p>
                      When &ldquo;wireframes in the BRD&rdquo; was first introduced, ownership silently defaulted to the Business Analyst simply because the BA wrote the BRD. Yet during our very first estimation cycle under that rule, UX ended up stepping in mid-way to take ownership anyway—partly because UX already had existing ideation on hand, and partly because UX actually had Figma.
                    </p>
                    <p>
                      When we put ownership on the table in the workshop, the BA candidly validated what everyone had just experienced: <em>&ldquo;I actually don&apos;t have the skills for this.&rdquo;</em>
                    </p>
                    <p>
                      That single moment of honesty unlocked our ratified ownership model: <strong>UX formally owns BRD wireframes</strong>, joins initial discovery and &ldquo;war-room&rdquo; discussions directly alongside the BA to gather context first-hand, and pairs those wireframes with the BRD as one unified estimation package for the solution planning phase.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      What&apos;s Next: Putting the Process Flow to the Test
                    </h2>
                    <p>
                      Our culminating workshop activity was walking stakeholders through a custom end-to-end process flow tailored to our company&apos;s needs, goals, and real resource constraints—and gathering final feedback before ratifying it.
                    </p>
                    <p>
                      The workflow is now ratified and awaiting its first live pilot project. Check back for future updates once a project runs all the way through this new handoff so we can measure whether our solution planning estimates tighten in practice.
                    </p>
                    <p>
                      To see how we plan to accelerate this exact war-room wireframing step with AI without adding tool spend, read{' '}
                      <a
                        href="/blog/ai-design-operating-model/"
                        onClick={(e) => handleRouteClick(e, '/blog/ai-design-operating-model/')}
                        className={`font-semibold text-[#0F4C5C] dark:text-[#2DD4BF] underline underline-offset-4 hover:text-[#0B3945] dark:hover:text-teal-300 cursor-pointer transition rounded ${SHELL_FOCUS}`}
                      >
                        How I Architected a Dual-Stage AI Operating Model for a 6-Person Product Design Team (With Zero New Spend)
                      </a>
                      .
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                      KEY TAKEAWAY FOR CROSS-FUNCTIONAL TEAMS
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                      We should never shy away from calling out pain points, challenging the norm, and raising our hands to improve broken processes. But anyone can say &lsquo;adding this will help us&rsquo;—true operational maturity comes from covering all your bases before rolling it out. Before introducing a new step or artefact into a workflow, align on four things so it succeeds from day one: <strong className="text-white">how it actually helps the decision at hand, the minimum fidelity required for it to be useful, where it sits in the sequence, and who is genuinely equipped to own it.</strong>
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">CONTINUE EXPLORING</span>
                      <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Browse more field notes on the Blog or view all selected work.</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="/case-studies/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        View All Selected Work
                      </a>
                      <a
                        href="/blog/"
                        onClick={(e) => handleRouteClick(e, '/blog/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Back to All Blog Posts
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* ARTICLE 5: CO-DESIGNING A 3D SYDNEY TRAIN SIMULATOR (WEEKEND AI LAB) */}
              {activeArticle === 'sydney-rail-shift' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold">
                      <span>BLOG / WEEKEND AI LAB · INTERACTIVE PROTOTYPE</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      Co-Designing a 3D Sydney Train Simulator With a 9-Year-Old Rail Expert
                    </h1>

                    <div className="space-y-1 font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Role:</strong> Product &amp; Systems Designer (Product Vision, UX Architecture &amp; User Testing)</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Domain Expert &amp; QA Lead:</strong> My 9-Year-Old Sydney Rail Enthusiast</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Build Partners:</strong> Gemini (Product Strategy &amp; Prompting) · Google Antigravity (Prototyping &amp; Deployment)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">5 Real Lines</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 uppercase">T4, T8, L1, BMT &amp; M1</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F4C5C] dark:text-[#2DD4BF]">5 UX Pivots</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Driven by User Testing</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-emerald-800 dark:text-emerald-300">Tactile 3D Cab</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Zero Flat Web Forms</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-amber-900 dark:text-[#FBBF24]">1 Weekend</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Idea to Playable</div>
                      </div>
                    </div>
                  </div>

                  <p>
                    This weekend experiment started with a simple brief: design a playable 3D Sydney train simulator for my 9-year-old daughter, who knows the city&apos;s rail network better than most daily commuters. Within an afternoon, AI-assisted prototyping had a working 3D train rolling down the tracks.
                  </p>

                  <p>
                    Then came our <strong>Eureka moment</strong> during the very first playtest. The second she loaded the <strong>M1 Sydney Metro</strong> shift, she immediately flagged two real-world accuracy gaps: that the Metro is driverless and shouldn&apos;t have a driver&apos;s desk, and that the line now runs all the way to <strong>Bankstown</strong> past Sydenham. That feedback pivoted the M1 experience into a remote control-room supervision mode across the full corridor—and served as an instant reminder that while AI can assemble a prototype in minutes, real domain testing is what makes a product believable.
                  </p>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Pillar 1: Grounding the Experience in Real-World Mental Models
                    </h2>
                    <p>
                      A generic train game wouldn&apos;t pass muster with a young Sydney rail enthusiast. Every route, fleet pairing, and control had to match what commuters actually see and feel across the network:
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Authentic Sydney Rail Pairings:</strong> Matched real rolling stock to their true corridors—<strong>Tangara</strong> and <strong>OSCAR</strong> sets on the <strong>T4 Eastern Suburbs &amp; Illawarra Line</strong>, <strong>Waratah</strong> trains on the <strong>T8 Airport &amp; South Line</strong>, <strong>Urbos</strong> light rail trams across all 23 stops of the <strong>L1 Dulwich Hill Line</strong>, <strong>Mariyung</strong> intercity trains on the <strong>Blue Mountains Line (BMT)</strong>, and driverless <strong>Metropolis</strong> trains running all 31 stops of <strong>M1</strong> from Tallawong to Bankstown.
                      </li>
                      <li>
                        <strong>Rotatable 3D Train Showcase:</strong> Before starting a shift, players can inspect and spin each train in 3D on the shift selection screen—turning route selection into a tactile moment of discovery rather than a dry dropdown menu.
                      </li>
                      <li>
                        <strong>Tactile 3D Cab Controls:</strong> Replaced flat web buttons with physical, responsive controls directly inside the driver&apos;s cab—a sliding power/brake handle, dedicated <strong>Left and Right platform door switches</strong>, a <strong>Guard Two-Bell</strong> departure signal, and a <strong>Vigilance Reset</strong> button.
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      Pillar 2: Five UX Pivots Driven by Real Playtesting
                    </h2>
                    <p>
                      Watching a 9-year-old domain expert test each build surfaced five sharp usability and authenticity gaps that I never would have caught in isolation:
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-white dark:bg-[#111827]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                        <thead>
                          <tr className="bg-amber-50/80 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-800/70 font-mono-jb text-[11px] uppercase text-[#0F172A] dark:text-[#F8FAFC]">
                            <th className="py-3 px-4 font-bold w-2/5">Playtest Catch</th>
                            <th className="py-3 px-4 font-bold">Product &amp; UX Redesign</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              <em>&ldquo;The Metro is driverless!&rdquo;</em>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Redesigned the M1 Metro into a <strong>Remote Control Centre Supervision Mode</strong> with a panoramic front window—removing the manual steering desk and letting players oversee automated departures and platform doors instead.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              <em>&ldquo;M1 runs all the way to Bankstown!&rdquo;</em>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Extended the M1 route past Sydenham across the full <strong>Southwest Metro extension to Bankstown</strong>—connecting all 31 stops from Tallawong to Bankstown, including the <strong>Dulwich Hill L1 interchange</strong>.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              <em>&ldquo;Why is the menu so dark?&rdquo;</em>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Introduced a cohesive <strong>Light/Dark UI Theme</strong> across shift menus and briefings so selection screens feel crisp and welcoming, while keeping underground rail tunnels authentically dark and atmospheric.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              <em>&ldquo;I always look at the carriage map!&rdquo;</em>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Designed an <strong>Interactive Sydney Rail Network Map</strong> inspired by the diagrams above carriage doors, complete with one-click shift launch directly from any line.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              <em>&ldquo;What is a vigilance check?&rdquo;</em>
                            </td>
                            <td className="py-3 px-4 align-top">
                              Added a concise, skippable <strong>4-Step Driver&apos;s Briefing</strong> that explains cab controls, door sides, and vigilance safety prompts in plain language before a player&apos;s first departure.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      Pillar 3: Multi-Sensory Feedback &amp; Iterative Delivery
                    </h2>
                    <p>
                      Sight alone doesn&apos;t sell the feeling of pulling into Central or accelerating out of a suburban platform. We layered responsive rail audio cues directly onto player actions—the recognisable <strong>Tangara acceleration hum</strong>, speed-matched track clacks, crisp air-brake releases on approach, and the metallic <strong>Guard Two-Bell</strong> signal clearing the train to depart.
                    </p>
                    <p>
                      Just as importantly, we kept a disciplined playtest iteration log between builds. Rather than making sprawling, unverified changes, every round focused on one observable user friction point—shipping a clean improvement, handing back the screen, and watching how she responded.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                      KEY TAKEAWAY FOR DESIGNERS
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                      AI tools can now generate a working interactive prototype in minutes—which means speed alone is no longer the differentiator. <strong className="text-white">Domain empathy, careful user observation, and the willingness to pivot when a real person challenges your assumptions</strong> are what turn a weekend novelty into a genuinely memorable product.
                    </p>
                  </div>

                  <aside
                    aria-label="Postscript to Senior Rail Consultant"
                    className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-200/90 dark:border-[#1E293B] space-y-1"
                  >
                    <div className="font-mono-jb text-[10px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      P.S. A NOTE TO MY SENIOR RAIL CONSULTANT
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                      A huge thank you to my 9-year-old Senior Rail Consultant for holding the quality bar high all weekend—for insisting on accurate Left and Right platform door sides, catching the Sydenham-to-Bankstown Metro extension, vetoing redundant navigation badges on sight, and firmly refusing to let a driverless Sydney Metro train have a steering console.
                    </p>
                  </aside>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">TAKE THE DRIVER&apos;S SEAT</span>
                      <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Try the playable 3D Sydney Rail Simulator or explore more selected work.</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={SYDNEY_RAIL_SHIFT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Launch Live 3D Simulator ↗
                      </a>
                      <a
                        href="/case-studies/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        View All Selected Work
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* ARTICLE 6: DUSTING OFF A YEAR-OLD FIGMA FILE TO SOLVE "SHARED OPERATIONAL TRAUMA": DESIGNING NEXUS RLM */}
              {activeArticle === 'nexus-rlm' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold">
                      <span>BLOG / ENTERPRISE SYSTEMS · CASE STUDY</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      Dusting Off a Year-Old Figma File to Solve &ldquo;Shared Operational Trauma&rdquo;: Designing Nexus RLM
                    </h1>

                    <div className="space-y-1 font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Role:</strong> Lead Product Designer (UX Architecture, Systems Thinking &amp; Prototyping)</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Collaborators:</strong> My Sister &amp; Operations Manager (Live Usability Testing), AI Engineering Partners (Gemini &amp; Antigravity)</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Build &amp; Stack:</strong> Interactive React Prototype, Tailwind CSS, WCAG 2.2 AA Accessible Primitives</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">35 Properties / 300 Beds</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 uppercase">Sydney &amp; Brisbane Accommodation Provider</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F4C5C] dark:text-[#2DD4BF]">7 → 1–3 Tabs</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Validated Tab Reduction in Live Testing</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-emerald-800 dark:text-emerald-300">12 Months of Growth</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Rebuilt from 2025 Figma to Dec 2026</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-amber-900 dark:text-[#FBBF24]">Zero Missed Handoffs</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Tracked Emails &amp; Additive Status Pills</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      The Hook: Why This File Never Stayed Archived
                    </h2>
                    <p>
                      Five years ago, I worked as the Operations Manager for a student accommodation provider spanning 35 properties and 300 beds across Sydney and Brisbane—and when I moved on, I passed the baton to someone very near and dear to me: my sister. Over the years, our bond grew even tighter over what I half-jokingly call shared operational trauma: surviving the exact same tedious, manual, fragmented workflow where every arrival, flight delay, passport check, and lease extension lived across five disconnected spreadsheets, a legacy portal with zero real-time edit attribution, and seven open browser tabs.
                    </p>
                    <p>
                      That fragmentation didn&apos;t just waste admin hours—it triggered real weekend emergencies. Without mandatory pre-arrival passport checks, staff had to guess gender from names on incomplete agency bookings, leading to 7:00 AM Saturday airport scrambles when a Japanese female student arrived instead of a male student booked into a boys&apos; twin-share room—leaving an onsite manager driving around with a student in the back seat while sending 50 frustrated messages to wake up the team. Meanwhile, missed emails meant students arrived not knowing house rules, left without sending bank details for their bond refund, or moved out assuming an approved lease extension had been rejected.
                    </p>
                    <p>
                      During one particularly chaotic turnover week—and a long breather session as she vented about the administrative load she still navigates to this very day—I said, <em>&ldquo;You know what? Maybe I can solve this for you.&rdquo;</em> At the time, the goal was to give it a real shot at being built internally. A year later, life took a different turn, and that initial design system sat tucked in the corners of my Figma workspace.
                    </p>
                    <p>
                      The <strong>Eureka moment</strong> happened in December 2026 when I opened that old file to add it to my portfolio—and realised I had completely outgrown my own work from a year earlier. My sister had already seen those flat 2025 screens, heard my pitch, and loved them, yet looking at them with 12 months of additional craft growth made me say: <em>&ldquo;No—this isn&apos;t good enough anymore.&rdquo;</em> Rebuilding Nexus RLM as a living, interactive React prototype let me stress-test my assumptions with the person still doing the job every morning.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      Designing for Handoffs, Not Just Tables
                    </h2>
                    <p>
                      When 300 beds are split across twin-share and single rooms in two cities, small data slip-ups turn into arrival-day emergencies. Instead of building another passive database, I structured Nexus RLM around clear operational guardrails across three roles (<strong>Operations Manager</strong>, <strong>Resident Relations Manager</strong>, and <strong>General Manager</strong>):
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Isolating Exceptions from Settled Residents:</strong> Roughly 63% of residents are settled (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">In Residence</code>) at any given time. Surfacing only active queues (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Urgent</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Move-Outs</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Extensions</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Arrivals</code>) in the <strong>Command Centre</strong> keeps daily triage calm while keeping live occupancy accurate across all 35 properties.
                      </li>
                      <li>
                        <strong>Strict Dual-Key Agent Portal Import Gate:</strong> Importing an agency booking requires an exact <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Booking ID</code> + <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Surname</code> match and a mandatory side-by-side Passport Bio-Page verification check before a bed can be assigned—eliminating name-based gender guesswork and twin-share mismatches before a flight lands.
                      </li>
                      <li>
                        <strong>Flagged, Tracked &amp; Labelled Student Emails:</strong> Critical touchpoints—welcome packs, house rules, extension confirmations, and bond-return move-out instructions—are surfaced in dedicated queues and explicitly labelled (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Email Sent</code>) so nothing slips through the cracks during peak turnover weeks.
                      </li>
                      <li>
                        <strong>Retail-Style Property &amp; Scarcity Filtering:</strong> Collapsed building cards pair with a centred multi-filter modal (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Occupancy</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Suburbs</code>, and <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Single Rooms &lt;10% Scarce Stock</code>) so a General Manager can spot unexpected vacancies and trigger marketing pushes in seconds.
                      </li>
                    </ul>
                    <div className="overflow-x-auto rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-white dark:bg-[#111827]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
                        <thead>
                          <tr className="bg-amber-50/80 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-800/70 font-mono-jb text-[11px] uppercase text-[#0F172A] dark:text-[#F8FAFC]">
                            <th className="py-3 px-4 font-bold w-1/3">Legacy Workflow Friction</th>
                            <th className="py-3 px-4 font-bold w-1/3">Nexus RLM Design Solution</th>
                            <th className="py-3 px-4 font-bold w-1/3">Operational Impact</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                          <tr>
                            <td className="py-3 px-4 align-top">
                              Cross-referencing 5 spreadsheets and 7 browser tabs
                            </td>
                            <td className="py-3 px-4 align-top">
                              Unified 300-bed workspace with plain-English AI search &amp; live triage queues
                            </td>
                            <td className="py-3 px-4 align-top">
                              Cuts daily tab clutter from 7 tabs down to 1–3 tabs
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              Name-based gender guesswork causing 7:00 AM weekend airport scrambles
                            </td>
                            <td className="py-3 px-4 align-top">
                              Dual-key (<code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Booking ID</code> + <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Surname</code>) lookup + mandatory Passport Verification Gate
                            </td>
                            <td className="py-3 px-4 align-top">
                              Catches twin-share room/gender mismatches before arrival day
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              Missed student emails causing bond complaints &amp; accidental move-outs
                            </td>
                            <td className="py-3 px-4 align-top">
                              Tracked communication queues with explicit <code className="font-mono-jb text-xs bg-slate-50 dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Email Sent</code> status labels
                            </td>
                            <td className="py-3 px-4 align-top">
                              Protects student experience and prevents avoidable empty beds
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top">
                              Zero real-time way to see who edited what in spreadsheets or the legacy portal
                            </td>
                            <td className="py-3 px-4 align-top">
                              Role-aware accounts, stamped audit trails &amp; additive multi-tag pills
                            </td>
                            <td className="py-3 px-4 align-top">
                              Gives Operations and Resident Relations instant visibility into teammate actions
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      What Testing with My Sister Actually Changed
                    </h2>
                    <p>
                      Putting a working prototype in front of a practising Operations Manager—who happened to know every edge case in the business—immediately exposed five UX blind spots I never would have caught from static Figma frames:
                    </p>
                    <ol className="list-decimal pl-5 space-y-2.5">
                      <li>
                        <strong>Scrapping the Wordy Onboarding Modal:</strong> She barely read the multi-card role welcome modal because it felt abstract, only grasping the tool once walked through live screen elements. I replaced the modal with a <strong>4-stop interactive spotlight tour</strong> anchored directly to the Command Centre and Properties views.
                      </li>
                      <li>
                        <strong>Fixing Drawer Context Loss on <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Urgent</code> Items:</strong> The moment she clicked an <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Urgent</code> row, the slide-over drawer covered the table and she forgot <em>why</em> it was urgent. I pinned a high-contrast alert summary card at the very top of the drawer paired with a single, context-matched resolution CTA (such as <em>Assign Late-Night Lockbox</em> or <em>Verify Passport Bio-Page</em>).
                      </li>
                      <li>
                        <strong>Tab-Scoped Bulk <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Actions (N)</code> Menus:</strong> Seeing <em>Confirm Extension</em> inside the <em>Move-Outs</em> dropdown invited accidental clicks. Every queue now exposes only its valid bulk actions—including a tailored 4-action menu for <strong>Extensions</strong> (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Email Extension Confirmation</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Update Extension Date</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Push to Trello</code>, and <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Mark as Done</code> reserved strictly for <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Urgent</code>).
                      </li>
                      <li>
                        <strong>Ending Multi-Manager &ldquo;Hot Potato&rdquo; with Additive Pills:</strong> A single <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">&quot;Done&quot;</code> tag was too vague when Resident Relations emailed a student and Operations logged the Trello card—causing managers to overwrite each other&apos;s status. Status pills now accumulate side-by-side (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Email Sent</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Date Updated</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">In Trello</code>) without contradictory <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">To Do</code> badges, automatically graduating property bed cards to <strong><code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">In Residence</code></strong> once all open steps are complete.
                      </li>
                      <li>
                        <strong>Stripping Visual Noise &amp; Hardening Tablet Ergonomics:</strong> We removed a redundant <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">OPERATIONS FOCUS</code> banner and <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">9/10 Beds Occupied</code> text, adjusted the split-panel breakpoint to <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">1280px</code> so iPad landscape calendar cells never collide, and built WCAG 2.2 AA dialog focus traps across every modal and drawer.
                      </li>
                    </ol>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                      KEY TAKEAWAY FOR DESIGNERS
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                      <strong className="text-white">The best benchmark in your portfolio isn&apos;t a trend—it&apos;s outgrowing your own work from a year ago.</strong> Dusting off a forgotten Figma file and turning it into a tested, interactive product taught me two things: first, that enterprise UX is won in the handoffs (preserving context in drawers, scoping actions to the active queue, and letting multi-user status pills coexist); and second, that revisiting old work with sharper standards is one of the most rewarding ways to measure how far you&apos;ve grown as a designer.
                    </p>
                  </div>

                  <aside
                    aria-label="Postscript"
                    className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-200/90 dark:border-[#1E293B] space-y-1"
                  >
                    <div className="font-mono-jb text-[10px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      P.S.
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                      Special shoutout to my sister—my predecessor-in-reverse, chief breather-session co-conspirator, and brutally honest usability tester—who still wrestles with those spreadsheets every week and gave me the best validation a designer could ask for: <em>&ldquo;This will definitely make sure I only have 1 to 3 tabs open instead of 7.&rdquo;</em>
                    </p>
                  </aside>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">EXPLORE NEXUS RLM</span>
                      <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Inspect the full case study, test the live interactive prototype, or browse all work.</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="/case-studies/nexus-rlm/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/nexus-rlm/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        View Full Case Study
                      </a>
                      <a
                        href={NEXUS_RLM_PROTOTYPE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-400 text-white text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        View Live Interactive Prototype ↗
                      </a>
                      <a
                        href="/case-studies/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        View All Selected Work
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* ARTICLE 7: SCISSORS, PAPER TABS, AND PIXELS (STICKER POP STUDIO — WEEKEND AI LAB) */}
              {activeArticle === 'sticker-pop-studio' && (
                <article className="bento-card relative p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  {/* STICKER 1: Cheerful yellow 5-point smiley star tilted near top-right of article header */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-5 -right-2 sm:-top-7 sm:-right-6 w-14 h-14 sm:w-20 sm:h-20 rotate-[14deg] drop-shadow-[0_6px_12px_rgba(38,30,53,0.18)] z-10"
                  >
                    <svg viewBox="0 0 120 120" fill="none" className="w-full h-full overflow-visible">
                      <path
                        d="M60 12L73.5 40.5L105 44.5L81.8 66.2L87.8 97.5L60 82.2L32.2 97.5L38.2 66.2L15 44.5L46.5 40.5L60 12Z"
                        fill="#FFFFFF"
                        stroke="#FFFFFF"
                        strokeWidth="16"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M60 12L73.5 40.5L105 44.5L81.8 66.2L87.8 97.5L60 82.2L32.2 97.5L38.2 66.2L15 44.5L46.5 40.5L60 12Z"
                        fill="#FFE066"
                        stroke="#261E35"
                        strokeWidth="3.8"
                        strokeLinejoin="round"
                      />
                      <circle cx="48" cy="57" r="3.4" fill="#261E35" />
                      <circle cx="72" cy="57" r="3.4" fill="#261E35" />
                      <ellipse cx="42.5" cy="64" rx="4.5" ry="2.6" fill="#FF9EB5" />
                      <ellipse cx="77.5" cy="64" rx="4.5" ry="2.6" fill="#FF9EB5" />
                      <path d="M52.5 64.5C54.5 69.5 65.5 69.5 67.5 64.5" stroke="#261E35" strokeWidth="3.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold pr-12 sm:pr-14">
                      <span>BLOG / WEEKEND AI LAB · CASE STUDY</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight pr-6 sm:pr-8">
                      Scissors, Paper Tabs, and Pixels: Building a Toca Boca-Inspired Dress-Up Game for My 9-Year-Old Without Writing a Single Line of Code
                    </h1>

                    <div className="space-y-1 font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Role:</strong> Product Designer, Chief Nostalgia Officer &amp; Mum</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Co-Creator &amp; Head of Product:</strong> My 9-Year-Old Daughter (After-School Consultant)</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Build Stack:</strong> Gemini Canvas, Stubborn Art Direction &amp; Zero Coding Experience</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">0</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 uppercase">Lines of Code Written</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F4C5C] dark:text-[#2DD4BF]">12</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Full-Body Pet Stickers</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-emerald-800 dark:text-emerald-300">14</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Crown-Covering Hairstyles</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-amber-900 dark:text-[#FBBF24]">2</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Childhood Eras Bridged</div>
                      </div>
                    </div>
                  </div>

                  {/* Introductory Narrative with margin craft-scissors + paper-doll tab sticker */}
                  <div className="relative space-y-4">
                    {/* STICKER 2: Pastel pink & mint craft scissors / paper-doll dress tab sticker in outer left margin */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none hidden lg:block absolute -left-20 top-2 w-20 h-20 -rotate-[13deg] drop-shadow-[0_6px_12px_rgba(38,30,53,0.16)] z-10"
                    >
                      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full overflow-visible">
                        {/* Thick white die-cut outer sticker border */}
                        <g stroke="#FFFFFF" strokeWidth="15" strokeLinejoin="round" strokeLinecap="round" fill="#FFFFFF">
                          <rect x="50" y="18" width="11" height="8" rx="1.5" />
                          <rect x="91" y="18" width="11" height="8" rx="1.5" />
                          <rect x="48" y="45" width="11" height="8" rx="1.5" />
                          <rect x="93" y="45" width="11" height="8" rx="1.5" />
                          <path d="M62 20C67 25 85 25 90 20L98 32L90 40L99 88H53L62 40L54 32L62 20Z" />
                          <path d="M53 86L40 66L21 31C20 29 22 28 24 30L47 62L58 82Z" />
                          <path d="M26 80L41 63L67 40C69 39 70 41 68 43L46 69L31 85Z" />
                          <circle cx="22" cy="91" r="11" />
                          <circle cx="59" cy="95" r="11" />
                        </g>

                        {/* Pastel pink paper-doll dress with crisp solid white folding tabs */}
                        <rect x="50" y="18" width="11" height="8" rx="1.5" fill="#FFFFFF" stroke="#261E35" strokeWidth="2.5" strokeLinejoin="round" />
                        <rect x="91" y="18" width="11" height="8" rx="1.5" fill="#FFFFFF" stroke="#261E35" strokeWidth="2.5" strokeLinejoin="round" />
                        <rect x="48" y="45" width="11" height="8" rx="1.5" fill="#FFFFFF" stroke="#261E35" strokeWidth="2.5" strokeLinejoin="round" />
                        <rect x="93" y="45" width="11" height="8" rx="1.5" fill="#FFFFFF" stroke="#261E35" strokeWidth="2.5" strokeLinejoin="round" />
                        <path d="M62 20C67 25 85 25 90 20L98 32L90 40L99 88H53L62 40L54 32L62 20Z" fill="#F9A8D4" stroke="#261E35" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M62 47H90" stroke="#261E35" strokeWidth="2.4" strokeLinecap="round" />
                        {/* Tiny kawaii smiley face near the bottom hem */}
                        <circle cx="71" cy="73" r="2.2" fill="#261E35" />
                        <circle cx="83" cy="73" r="2.2" fill="#261E35" />
                        <path d="M74 77.5C75.6 79.8 78.4 79.8 80 77.5" stroke="#261E35" strokeWidth="2.2" strokeLinecap="round" />

                        {/* Open craft scissors: two crossed tapered silver-grey blades */}
                        <path d="M53 86L40 66L21 31C20 29 22 28 24 30L47 62L58 82Z" fill="#CBD5E1" stroke="#261E35" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M26 80L41 63L67 40C69 39 70 41 68 43L46 69L31 85Z" fill="#E2E8F0" stroke="#261E35" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                        {/* Pastel mint finger-loop handles seamlessly attached to crossed shafts */}
                        <circle cx="22" cy="91" r="11" fill="#A7F3D0" stroke="#261E35" strokeWidth="2.5" strokeLinejoin="round" />
                        <circle cx="22" cy="91" r="5" fill="#FFFFFF" stroke="#261E35" strokeWidth="2.5" />
                        <circle cx="59" cy="95" r="11" fill="#A7F3D0" stroke="#261E35" strokeWidth="2.5" strokeLinejoin="round" />
                        <circle cx="59" cy="95" r="5" fill="#FFFFFF" stroke="#261E35" strokeWidth="2.5" />

                        {/* Gold circular pivot screw centered on exact X-intersection */}
                        <circle cx="44" cy="66" r="3.8" fill="#FDE047" stroke="#261E35" strokeWidth="2.2" />
                      </svg>
                    </div>

                    <p>
                      Watching my nine-year-old daughter lose hours to Toca Boca hits me with an immediate wave of 1990s flashbacks. Strip away the glowing touchscreen and upbeat sound effects, and her digital obsession is the exact spiritual successor to the paper dolls I spent my childhood carefully snipping out of glossy books—praying I wouldn&apos;t accidentally slice off the tiny white folding tabs that kept a denim jacket attached to cardboard shoulders.
                    </p>

                    <p>
                      Naturally, I wanted to build a version we could call our own. I couldn&apos;t recreate an entire open-world universe solo, and I don&apos;t have a coding background to fall back on. That sparked the Eureka moment: what if we zoomed in on the single part kids love most—styling characters and decorating little scenes—and wrapped the whole thing in the thick, white-bordered aesthetic of 90s vinyl stickers? With Gemini translating my plain-English creative direction into a working game, someone who can&apos;t write a line of code could finally turn a nostalgic daydream into something real for her kid.
                    </p>
                  </div>

                  {/* CARD 1: PILLAR 1 + Strawberry Boba Sticker */}
                  <div className="relative p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    {/* STICKER 3: Pastel strawberry boba tea cup perched on top-right corner of Card 1 */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none hidden sm:block absolute -top-7 -right-5 w-[74px] h-[74px] rotate-[11deg] drop-shadow-[0_6px_12px_rgba(38,30,53,0.16)] z-10"
                    >
                      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full overflow-visible">
                        <g fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="15" strokeLinejoin="round" strokeLinecap="round">
                          <rect x="54" y="10" width="12" height="30" rx="4" />
                          <path d="M32 42H88L82 100C81.5 104 78 107 74 107H46C42 107 38.5 104 38 100L32 42Z" />
                          <path d="M28 42C28 33 42 28 60 28C78 28 92 33 92 42H28Z" />
                        </g>
                        <rect x="54" y="10" width="12" height="26" rx="4" fill="#9AE6C8" stroke="#261E35" strokeWidth="3.5" />
                        <path d="M30 42C30 33 43 29 60 29C77 29 90 33 90 42H30Z" fill="#FFF7FA" stroke="#261E35" strokeWidth="3.5" strokeLinejoin="round" />
                        <path d="M33 42H87L81.5 99C81 103 78 106 74 106H46C42 106 39 103 38.5 99L33 42Z" fill="#FFB5C8" stroke="#261E35" strokeWidth="3.5" strokeLinejoin="round" />
                        <path d="M34.5 54C44 59 52 50 60 54C68 58 76 50 85.5 54" stroke="#FFF7FA" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="48" cy="95" r="4.5" fill="#261E35" />
                        <circle cx="60" cy="97" r="4.5" fill="#261E35" />
                        <circle cx="72" cy="94" r="4.5" fill="#261E35" />
                        <circle cx="54" cy="86" r="4" fill="#261E35" />
                        <circle cx="67" cy="85" r="4" fill="#261E35" />
                        <circle cx="50" cy="68" r="2.8" fill="#261E35" />
                        <circle cx="70" cy="68" r="2.8" fill="#261E35" />
                        <path d="M55 72C57 75.5 63 75.5 65 72" stroke="#261E35" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    </div>

                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF] sm:pr-12">
                      Pillar 1: Art Direction — Chasing That Glossy 90s Sticker Sheet Feel
                    </h2>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Thick White Die-Cut Borders:</strong> Flat digital clip art wasn&apos;t going to cut it. Every character, outfit, hairstyle, and prop had to look like a chunky vinyl sticker peeled fresh off a sheet, complete with crisp white outlines and a soft pop off the page.
                      </li>
                      <li>
                        <strong>Banishing Every Last Emoji:</strong> Early on, default system emojis snuck onto the buttons and completely broke the spell. I had Gemini evict every single emoji from the interface and replace them with custom-drawn kawaii sticker icons so the whole studio felt like one cohesive toy box.
                      </li>
                      <li>
                        <strong>Four Scenes &amp; a Polaroid Keeper:</strong> Because half the fun of paper dolls was inventing dramatic storylines on the living-room carpet, we built four preset stages—Pastel Bedroom, Boba Café, Sunset Skatepark, and Y2K Photo Booth—plus a Polaroid snapshot feature so she can caption and save her favourite outfits.
                      </li>
                    </ul>
                  </div>

                  {/* CARD 2: PILLAR 2 */}
                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      Pillar 2: Visual QA — The Giant Smiley Star &amp; The Great Hairline Crisis
                    </h2>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Debugging by Eye, Not Code:</strong> You don&apos;t need to read code to know when your interface is staging a coup. In one early build, a sizing hiccup caused the tiny smiley star icon from the header to balloon to the size of the entire iPad screen, grinning back at me like a benevolent sun god.
                      </li>
                      <li>
                        <strong>The Unintentional Bald Era:</strong> In the very next version, every hairstyle sat a fraction too low on the forehead—leaving our poor paper doll sporting a dramatic, shiny bald crown across every single look. Describing the disaster in plain English was all it took for Gemini to pull the hairlines up over the crown (while keeping the bald look around as an intentional Sleek Buzz style for good measure).
                      </li>
                      <li>
                        <strong>Surviving Blank-Screen Plot Twists:</strong> Even playful side projects have their dramatic moments, including a couple of hiccups where overzealous updates wiped the entire sticker stage blank before we untangled the studio and brought everyone back.
                      </li>
                    </ul>
                  </div>

                  {/* CARD 3: PILLAR 3 + Sulphur-Crested Cockatoo Sticker */}
                  <div className="relative p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-4">
                    {/* STICKER 4: Cute white sulphur-crested cockatoo perched on top-right corner of Card 3 */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none hidden sm:block absolute -top-7 -right-5 w-[78px] h-[78px] -rotate-[10deg] drop-shadow-[0_6px_12px_rgba(38,30,53,0.16)] z-10"
                    >
                      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full overflow-visible">
                        <g fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="15" strokeLinejoin="round" strokeLinecap="round">
                          <path d="M54 32C44 16 28 16 24 24C34 24 41 29 44 37C35 28 24 31 22 39C32 37 40 41 44 47" />
                          <path d="M40 52C40 36 53 28 67 30C80 32 88 43 87 58C86 73 79 90 66 96C52 102 38 96 36 82C34 71 40 62 40 52Z" />
                          <path d="M84 48C94 49 97 57 90 64C86 67 82 65 81 61" />
                        </g>
                        {/* Sulphur-yellow crest */}
                        <path d="M55 33C45 16 28 15 24 24C35 23 43 29 46 37Z" fill="#FFE066" stroke="#261E35" strokeWidth="3.4" strokeLinejoin="round" />
                        <path d="M48 39C37 28 25 30 22 38C32 37 40 41 44 47Z" fill="#FFE066" stroke="#261E35" strokeWidth="3.4" strokeLinejoin="round" />
                        {/* Cockatoo body */}
                        <path d="M40 52C40 36 53 28 67 30C80 32 88 43 87 58C86 73 79 90 66 96C52 102 38 96 36 82C34 71 40 62 40 52Z" fill="#FFFDF9" stroke="#261E35" strokeWidth="3.6" strokeLinejoin="round" />
                        {/* Wing detail */}
                        <path d="M46 66C55 62 68 68 67 82C59 86 48 83 45 75" fill="#F1EEF9" stroke="#261E35" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        {/* Beak */}
                        <path d="M83 48C93 48 96 57 89 63C85 66 81 64 80 59Z" fill="#261E35" stroke="#261E35" strokeWidth="2.5" strokeLinejoin="round" />
                        {/* Eye & cheek blush */}
                        <circle cx="70" cy="48" r="3.6" fill="#261E35" />
                        <circle cx="71.2" cy="46.8" r="1.2" fill="#FFFFFF" />
                        <ellipse cx="64" cy="56" rx="5" ry="3" fill="#FFB5C8" />
                        {/* Little feet */}
                        <path d="M51 98V106M63 97V105" stroke="#261E35" strokeWidth="3.4" strokeLinecap="round" />
                      </svg>
                    </div>

                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 sm:pr-12">
                      Pillar 3: The 9-Year-Old Playtest &amp; Expanding the Closet Like The Sims
                    </h2>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Bigger Stage, Sleeker Wardrobe:</strong> Once my nine-year-old business partner clocked off from school and tested the prototype, her first UX critique was spot-on: give the paper doll a much bigger canvas to shine on, and slim down the wardrobe menu so the character stays the star of the show.
                      </li>
                      <li>
                        <strong>Giving Shoes (and Floating-Head Pets) Full Bodies:</strong> Taking a page straight out of The Sims, we split shoes, accessories, outfits, hairstyles, and pets into their own dedicated containers with Boy and Girl body options where every single piece stays mix-and-matchable. She also immediately called out why the fluffy cow and a few other animals only had floating heads—prompting a full redraw so all 12 pets (including a gecko, alpaca, snake, crocodile, otter, cockatoo, bunny, guinea pig, chicken, and fluffy cow) now have complete bodies, hooves, paws, and tails.
                      </li>
                    </ul>
                    <div className="overflow-x-auto rounded-xl border border-emerald-200/90 dark:border-emerald-800/70 bg-white dark:bg-[#111827]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[480px]">
                        <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC] w-2/5">
                              No Open-World Game Engine
                            </td>
                            <td className="py-3 px-4 align-top">
                              Focused 100% on character styling, draggable sticker props, and 4 preset stages.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC] w-2/5">
                              Zero Coding Background
                            </td>
                            <td className="py-3 px-4 align-top">
                              Used plain-English art direction and screenshot callouts to fix visual quirks.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC] w-2/5">
                              Clashing System Emojis
                            </td>
                            <td className="py-3 px-4 align-top">
                              Replaced every default icon with a matching custom-illustrated sticker set.
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC] w-2/5">
                              Tough 9-Year-Old QA
                            </td>
                            <td className="py-3 px-4 align-top">
                              Expanded the stage canvas, slimmed the wardrobe sidebar, and gave every pet a full body.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* DARK KEY TAKEAWAY CARD + Retro Polaroid Camera Sticker */}
                  <div className="relative p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                    {/* STICKER 5: Retro pastel Polaroid camera tucked near top-right corner of Dark Key Takeaway card */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none hidden sm:block absolute -top-7 -right-4 w-[76px] h-[76px] rotate-[13deg] drop-shadow-[0_6px_14px_rgba(15,23,42,0.35)] z-10"
                    >
                      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full overflow-visible">
                        <rect x="16" y="26" width="88" height="68" rx="14" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="15" strokeLinejoin="round" />
                        <rect x="16" y="26" width="88" height="68" rx="14" fill="#F7F1FF" stroke="#261E35" strokeWidth="3.6" />
                        <path d="M18 70H102" stroke="#261E35" strokeWidth="3" />
                        <rect x="18" y="70" width="84" height="22" rx="10" fill="#E9DFF8" />
                        {/* Rainbow retro stripe */}
                        <rect x="55" y="70" width="3.5" height="22" fill="#FF9EB5" />
                        <rect x="58.5" y="70" width="3.5" height="22" fill="#FFE066" />
                        <rect x="62" y="70" width="3.5" height="22" fill="#9AE6C8" />
                        {/* Flash & viewfinder */}
                        <rect x="27" y="36" width="16" height="10" rx="3" fill="#FFE066" stroke="#261E35" strokeWidth="2.8" />
                        <circle cx="88" cy="41" r="5" fill="#FF9EB5" stroke="#261E35" strokeWidth="2.8" />
                        {/* Camera lens */}
                        <circle cx="60" cy="54" r="16" fill="#FFFFFF" stroke="#261E35" strokeWidth="3.5" />
                        <circle cx="60" cy="54" r="10.5" fill="#261E35" />
                        <circle cx="64" cy="50" r="3" fill="#9AE6C8" />
                        {/* Photo slot */}
                        <rect x="36" y="80" width="48" height="5" rx="2.5" fill="#261E35" />
                      </svg>
                    </div>

                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24] sm:pr-12">
                      KEY TAKEAWAY FOR DESIGNERS
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100 sm:pr-10">
                      AI&apos;s real breakthrough for designers isn&apos;t raw speed—it&apos;s creative permission. For years, non-coding designers had to leave personal, whimsical ideas trapped in static mockups because turning them into playable software required an engineering team. When AI removes that technical barrier, our taste, nostalgia, and empathy for the people we&apos;re designing for become the only limits that matter.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">PLAY &amp; EXPLORE</span>
                      <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Try Sticker Pop Studio or browse more selected work.</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="/games/sticker_pop_studio.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Launch Sticker Pop Studio
                      </a>
                      <a
                        href="/case-studies/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/')}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        View All Selected Work
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* ARTICLE 8: FROM POST-LAUNCH TSUNAMIS TO SYNTHETIC FOCUS GROUPS */}
              {activeArticle === 'synthetic-focus-groups' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold">
                      <span>BLOG / RESEARCH OPS &amp; AI WORKFLOWS · ESSAY</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      From Post-Launch Tsunamis to Synthetic Focus Groups: Designing Human-in-the-Loop Research
                    </h1>

                    <div className="space-y-1 font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Role:</strong> AI Skill Maker &amp; One Amazed Colleague</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Focus:</strong> Research Ops, AI Prototyping &amp; Human-in-the-Loop Governance</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Inspiration &amp; Stack:</strong> Gemini Custom Skills, Enterprise LLMs, Facilitated Multi-Agent UX</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">0 → 1</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 uppercase">Pre-Ship Validation</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-[#0F4C5C] dark:text-[#2DD4BF]">3+</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Synthetic Stakeholder Voices</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-emerald-800 dark:text-emerald-300">100%</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Human Fact-Checked</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70">
                        <div className="font-jakarta text-base sm:text-lg font-extrabold text-amber-900 dark:text-[#FBBF24]">0</div>
                        <div className="font-mono-jb text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 uppercase">Client Data Exposed</div>
                      </div>
                    </div>
                  </div>

                  {/* Introductory Narrative */}
                  <div className="space-y-4">
                    <h2 className="font-jakarta text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      The &ldquo;Feedback Tsunami&rdquo; Problem
                    </h2>
                    <p>
                      In a fast-moving, remote product team, traditional user research is often the first casualty of shipping velocity. Without dedicated research ops or easy access to external participants before release, validation tends to follow a painful, predictable rhythm: you lean on internal subject matter experts (SMEs), ship the solution to production, and wait.
                    </p>
                    <p>
                      For a while, nothing happens—just a few quiet ripples of feedback. Then, once real users hit edge cases in live workflows, a tsunami of client feedback crashes into the backlog all at once, followed by another quiet spell. Relying on post-deployment fallout to discover friction isn&apos;t sustainable, and it leaves design decisions reactive rather than intentional.
                    </p>
                    <p>
                      My Eureka moment came when I stopped viewing AI merely as a copywriting or UI-generation shortcut, and started treating it as a pre-flight stress-testing environment—first through my own custom SME skill experiments, and soon after when a colleague blew me away with a prototype that turned synthetic stakeholders into a visual, facilitated focus group.
                    </p>
                  </div>

                  {/* Card 1 — Pillar 1 */}
                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Pillar 1: Solo Stress-Testing with Custom SME Skills
                    </h2>
                    <p>
                      Before tackling multi-agent workflows, I experimented with building a custom SME validation skill inside Gemini to pressure-test complex, regulated workflows. Instead of asking a generic chatbot &ldquo;Is this UX good?&rdquo;, I anchored the skill in strict domain constraints, compliance rules, and real-world operational edge cases.
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Catching invisible friction early:</strong> Acting as a simulated domain specialist, the skill immediately flagged compliance nuances, missing field mappings, and operational bottlenecks that would normally take weeks of back-and-forth with external stakeholders to uncover.
                      </li>
                      <li>
                        <strong>Shifting from guesswork to structured critique:</strong> Having a repeatable validation lens meant I could iterate on user flows before a single line of production code was written, turning vague intuition into concrete design hypotheses.
                      </li>
                    </ul>
                  </div>

                  {/* Card 2 — Pillar 2 */}
                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      Pillar 2: Giving Synthetic Personas a Stage (and Chibi Expressions)
                    </h2>
                    <p>
                      While text-based SME prompts are powerful for solo critique, they still feel like a one-on-one interrogation. Recently, a fellow designer on my team took that core idea to a completely new level—and left me genuinely amazed at what is now possible for small, fast-moving product teams.
                    </p>
                    <p>
                      Inspired by enterprise synthetic-research platforms like Simile—but tailored specifically to our own external stakeholder archetypes using existing enterprise AI tooling—he prototyped an interactive Synthetic Focus Group UI. Rather than burying insights in walls of markdown, the interface gave each stakeholder persona a distinct, animated chibi-style avatar that visually reacted to design proposals in real time.
                    </p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li>
                        <strong>Emotional legibility at a glance:</strong> Seeing a stakeholder avatar visibly shift from curious to confused or frustrated when walking through a flow makes friction impossible to ignore—far more memorable than reading a bulleted critique.
                      </li>
                      <li>
                        <strong>Facilitated group tension:</strong> Instead of evaluating feedback in isolation, the tool places multiple personas into a structured, step-by-step focus group moderated by a human designer. Watching different stakeholder priorities clash and debate trade-offs surfaces second-order consequences no single prompt would catch.
                      </li>
                    </ul>
                  </div>

                  {/* Card 3 — Pillar 3 */}
                  <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-4">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      Pillar 3: Why Humans Still Hold the Steering Wheel
                    </h2>
                    <p>
                      Whenever a team sees AI personas debating product decisions with uncanny accuracy, the inevitable joke follows: &ldquo;Are we about to make ourselves redundant?&rdquo;
                    </p>
                    <p>
                      The answer—immediately obvious the moment you run a session—is a firm no. Synthetic focus groups don&apos;t replace human judgment or real customer conversations; they raise the floor of what we bring to those conversations.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-emerald-200/90 dark:border-emerald-800/70 bg-white dark:bg-[#111827]">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
                        <thead>
                          <tr className="bg-emerald-50/80 dark:bg-emerald-950/50 border-b border-emerald-200 dark:border-emerald-800/70 font-mono-jb text-[11px] uppercase text-[#0F172A] dark:text-[#F8FAFC]">
                            <th className="py-3 px-4 font-bold w-1/4">Capability</th>
                            <th className="py-3 px-4 font-bold w-3/8">Synthetic Focus Group (AI)</th>
                            <th className="py-3 px-4 font-bold w-3/8">Human Designer &amp; SME</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B]">
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              Speed &amp; Availability
                            </td>
                            <td className="py-3 px-4 align-top">
                              Instant pre-flight stress-testing at any stage of wireframing
                            </td>
                            <td className="py-3 px-4 align-top">
                              Scheduled, high-trust validation with real-world context
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              Bias &amp; Hallucination Risk
                            </td>
                            <td className="py-3 px-4 align-top">
                              Can invent plausible-sounding edge cases or over-index on prompt framing
                            </td>
                            <td className="py-3 px-4 align-top">
                              Fact-checks domain accuracy, legalities, and operational reality
                            </td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 align-top font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              Synthesis &amp; Empathy
                            </td>
                            <td className="py-3 px-4 align-top">
                              Surfaces conflicting persona priorities and emotional friction points
                            </td>
                            <td className="py-3 px-4 align-top">
                              Facilitates trade-offs, reads between the lines, and owns final product accountability
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Dark Callout Card */}
                  <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                      KEY TAKEAWAY FOR DESIGNERS
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                      Synthetic users aren&apos;t a substitute for real people—they are a rehearsal space. By moving stakeholder friction upstream into facilitated, human-in-the-loop AI sessions, product designers can catch obvious blind spots before launch, walk into real customer interviews with sharper questions, and turn post-deployment tsunamis into calm, predictable iterations.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <a
                      href="/blog/"
                      onClick={(e) => handleRouteClick(e, '/blog/')}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                    >
                      ← Back to Blog
                    </a>
                    <a
                      href="/case-studies/"
                      onClick={(e) => handleRouteClick(e, '/case-studies/')}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                    >
                      View All Selected Work →
                    </a>
                  </div>
                </article>
              )}

              {/* ARTICLE 9: PURRSYNC SYDNEY — WHY RELENTLESS MANUAL QA MATTERS */}
              {activeArticle === 'purrsync-sydney' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-jb text-[11px] text-[#0F4C5C] dark:text-[#2DD4BF] font-bold">
                      <span>BLOG / WEEKEND AI LAB · CASE STUDY</span>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      Why Relentless Manual QA Matters When a Whim Turns Into a Real Project
                    </h1>

                    <div className="space-y-1 font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Role:</strong> Product Designer &amp; Builder</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Collaborators / Muses:</strong> Built with Gemini, Antigravity, and hands-on edge-case testing</span>
                      </div>
                      <div>
                        <span><strong className="text-[#0F172A] dark:text-[#F8FAFC]">Stack:</strong> Next.js, TypeScript, Supabase, Playwright</span>
                      </div>
                    </div>
                  </div>

                  {/* Intro */}
                  <p>
                    I didn&apos;t start PurrSync Sydney with a BRD or a master plan. It started on a whim—a straightforward idea to gather publicly available rescue cat listings into one place so people didn&apos;t have to bounce between separate sites. Somewhere between fixing bugs and watching the catalogue come together, it stopped feeling like a throwaway experiment and started feeling like something I genuinely want to invest more into.
                  </p>

                  {/* Card 1 */}
                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Collating Public Listings Without Overcomplicating Day One
                    </h2>
                    <p>
                      The heart of the site is simple: gather as much publicly available rescue cat data as possible into one website, show when the last sync happened with a freshness checker, and run one final check on the cat&apos;s availability before leading users to the rescue&apos;s website. The matchmaker and saved shortlist weren&apos;t core problem-solvers, just added features that felt right and were non-negotiable on day one.
                    </p>
                  </div>

                  {/* Card 2 */}
                  <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                      What Happens When You Actually Look Closely
                    </h2>
                    <p>
                      Most subtle bugs don&apos;t announce themselves with a red banner. They hide in plain sight—a <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">rest/v1</code> suffix on a Supabase URL making data seem stale, extra card links that aren&apos;t needed when the whole card clicks, a live check timing out or erroring out, or &ldquo;What this cat needs at home&rdquo; inventing common answers when a listing has no home notes and should say &ldquo;No available data&rdquo;.
                    </p>
                  </div>

                  {/* Card 3 */}
                  <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      Designing Honest Fallbacks and Protecting the Catalogue
                    </h2>
                    <p>
                      When a live availability check can&apos;t confirm status in time or hits a connection error, users don&apos;t need technical details—they just need to know it isn&apos;t working right now. Showing &ldquo;Couldn’t check live status&rdquo;, reassuring them that their saved shortlist stays safe, and giving just two clear options—&ldquo;Back to browsing&rdquo; and &ldquo;Open rescue listing&rdquo;—keeps things calm and honest. Just as importantly, sync errors must never leave users staring at a blank page.
                    </p>
                  </div>

                  {/* Card 4 */}
                  <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      What Comes Next
                    </h2>
                    <p>
                      Now that the project is growing from a whim into a serious passion project, I&apos;m focusing on hardening sync-failure resilience so users always see a populated catalogue rather than a blank page, adding local council shelter adapters (starting with BARC), and continuing hands-on QA as more sources come online.
                    </p>
                  </div>

                  {/* Key Takeaway for Designers */}
                  <div className="p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2.5">
                    <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">
                      Key Takeaway for Designers
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
                      No product will ever be perfect on day one. But this passion project highlighted that processes that are already tried and tested—like making sure we iron out requirements, catch validation errors by really tearing apart the functional requirements, mapping out the user journey, and testing out early-stage designs or prototypes with users (or AI skills if you want to)—can help make sure what is shipped out is as close to flawless as possible.
                    </p>
                  </div>

                  {/* P.S. */}
                  <aside
                    aria-label="Postscript"
                    className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-200/90 dark:border-[#1E293B] space-y-1"
                  >
                    <div className="font-mono-jb text-[10px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      P.S.
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                      Here&apos;s to every rescue cat waiting for a home in Greater Sydney, and every late-night edge case caught before a real adopter ever hits it.
                    </p>
                  </aside>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <a
                      href="/blog/"
                      onClick={(e) => handleRouteClick(e, '/blog/')}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                    >
                      ← Back to Blog
                    </a>
                    <a
                      href="/case-studies/purrsync-sydney/"
                      onClick={(e) => handleRouteClick(e, '/case-studies/purrsync-sydney/')}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                    >
                      View PurrSync Sydney Case Study →
                    </a>
                  </div>
                </article>
              )}

              {/* ARTICLE 10: AI BLOG WORKFLOW SPLIT */}
              {activeArticle === 'ai-blog-workflow-split' && (
                <article className="bento-card p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 space-y-4">
                    <h1 className="font-jakarta text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">How I Fixed Voice Drift and Wasted Credits in My AI Blog Workflow by Splitting Drafting from Packaging</h1>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">Turning a single over-extended prompt into two focused steps—plain-UX drafting in chat first, then locked-copy packaging for Antigravity.</p>
                  </div>

                  <div className="space-y-4">
                    <p>As I started building out my blog and Weekend AI Lab articles, I noticed a frustrating pattern creeping in: the posts were starting to drift. Sometimes the writing sounded overly technical—leaning on engineering terms and code-level details that didn&apos;t match my background or make life easier for consumers and product readers. Other times, the layout and card colours felt inconsistent across posts, and reviewing a draft inside a plain-text build prompt made reading and editing feel like a chore. Even worse, letting Antigravity interpret and reshape copy on the fly risked unwanted rewrites and chewed through credits just trying to keep the words intact.</p>
                    <p>My Eureka moment came when I stopped expecting one giant workflow to write, review, format, and package everything at once—and split the job in two. By separating drafting in plain chat from packaging into a build-ready prompt, I could stay focused on UX clarity, art direction, and honest storytelling first, while letting AI partners handle layout scaffolding and deployment once the copy was locked.</p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl border bg-amber-50/60 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">Where the Drift Started</h2>
                    <p>Looking closely at my posts side by side, three small cracks kept adding up:</p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li><strong>Technical jargon over plain UX:</strong> Several write-ups slipped into low-level technical language—such as accessibility attributes, styling rules, or build tooling terms—instead of explaining what changed for the user in plain, practical product language.</li>
                      <li><strong>Hard-to-review draft output:</strong> Having a draft appear inside a plain-text prompt block made it harder to read casually, spot awkward phrasing, or ask for quick refinements in conversation.</li>
                      <li><strong>Unpredictable edits and card colours:</strong> Without clear rules for card tints or strict guardrails against rewriting copy, layouts and colours felt scattered, and asking the coding tool to back off from changing my words cost extra iterations and credits.</li>
                    </ul>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl border bg-sky-50/70 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/70 space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">Splitting Drafting From Packaging</h2>
                    <p>Instead of one all-in-one prompt, I broke the workflow into two distinct stages so each step has a clear job:</p>
                    <ul className="list-disc pl-5 space-y-2.5">
                      <li><strong>Drafting in plain chat first:</strong> The writer produces a clean, readable draft directly in the conversation—Title, Subscript, Intro, flexible body sections, Key Takeaway, and an optional P.S.—using Australian English and everyday UX/product language so I can read, copy, and edit effortlessly.</li>
                      <li><strong>Packaging into a locked prompt second:</strong> Once I am happy with the draft, a separate packager turns it into a single plain-text prompt for Antigravity with strict instructions not to rewrite or trim my wording.</li>
                      <li><strong>Clear rules for links and buttons:</strong> Any links or buttons to a prototype, case study, or live website are checked up front and only shown when they actually exist for that post.</li>
                    </ul>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl border bg-[#F8FAFC] dark:bg-[#090D16] border-[#CBD5E1] dark:border-[#1E293B] space-y-3">
                    <h2 className="font-mono-jb text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Giving Card Colours and Layout Variety Real Purpose</h2>
                    <p>I still love seeing Antigravity suggest varied layouts—like comparison tables, nested cards, or compact grids—as long as it doesn&apos;t invent unrequested gimmicks (like stickers unless I specifically ask for them on a piece like Sticker Pop Studio). To stop the coloured bento cards from feeling random, we gave each colour a clear role while keeping the dark navy Key Takeaway box consistent at the end:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-4 rounded-xl border bg-[#F8FAFC] dark:bg-[#090D16] border-[#CBD5E1] dark:border-[#1E293B] space-y-1">
                        <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Slate (default):</div>
                        <p className="text-xs sm:text-[13px] leading-relaxed">Standard cards and general structural sections where no special signal is needed.</p>
                      </div>
                      <div className="p-4 rounded-xl border bg-sky-50/70 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/70 space-y-1">
                        <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">Blue:</div>
                        <p className="text-xs sm:text-[13px] leading-relaxed">Systems, architecture, or structured workflows and models.</p>
                      </div>
                      <div className="p-4 rounded-xl border bg-amber-50/60 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70 space-y-1">
                        <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">Yellow:</div>
                        <p className="text-xs sm:text-[13px] leading-relaxed">Friction, edge cases, surprises, or testing catches.</p>
                      </div>
                      <div className="p-4 rounded-xl border bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70 space-y-1">
                        <div className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">Green:</div>
                        <p className="text-xs sm:text-[13px] leading-relaxed">Solutions, decisions, guardrails, or next steps.</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0F172A] dark:bg-[#090D16] dark:border dark:border-[#1E293B] text-slate-100 space-y-2">
                    <h2 className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-amber-300 dark:text-[#FBBF24]">Key Takeaway</h2>
                    <p>Don&apos;t just accept everything AI spits out at face value—and don&apos;t jump straight into building just because you and Gemini can. Just like in real life, skills need constant calibration, shaping, exercise, and monitoring, along with pausing to adjust what needs adjusting and workshop what needs workshopping along the way.</p>
                  </div>

                  <aside aria-label="Postscript" className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-200/90 dark:border-[#1E293B] space-y-1">
                    <div className="font-mono-jb text-[10px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">P.S.</div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">Shout-out to my own late-night habit of over-engineering a workflow before testing it in a real conversations.</p>
                  </aside>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                    <a
                      href="/blog/"
                      onClick={(e) => handleRouteClick(e, '/blog/')}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                    >
                      ← Back to Blog
                    </a>
                  </div>
                </article>
              )}
            </section>
          )}

          {/* ================================================================= */}
          {/* 6. VIEW 5: FULL-PAGE HARBOURVIEW CASE STUDY READER (2 TABS)       */}
          {/* ================================================================= */}
          {activeView === 'case-study-harbourview' && (
            <section className="view-panel max-w-6xl w-full mx-auto px-4 sm:px-8 pb-12 pt-4 sm:pt-6 flex-1 relative z-20 space-y-6" aria-labelledby="hv-page-title">
              {/* Sticky Back to Case Studies & 2-Tab Switcher Bar */}
              <div className="sticky top-[65px] z-30 -mx-4 sm:-mx-8 px-4 sm:px-8 py-3 bg-[#F8FAFC]/92 dark:bg-[#090D16]/92 backdrop-blur-md border-b border-[#CBD5E1]/80 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <a
                    href="/case-studies/"
                    onClick={(e) => handleRouteClick(e, '/case-studies/')}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] font-mono-jb text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 shadow-2xs shrink-0 ${SHELL_FOCUS}`}
                  >
                    <span aria-hidden="true">←</span>
                    <span>Back to Case Studies</span>
                  </a>
                  <h2 id="hv-page-title" className="font-jakarta text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC] truncate hidden lg:block">
                    Harbourview Specialist &amp; Day Surgery Group
                  </h2>
                </div>

                <div className="w-full sm:w-auto flex items-center bg-slate-200/80 dark:bg-[#111827] p-1 rounded-xl border border-[#CBD5E1] dark:border-[#1E293B] overflow-x-auto" role="tablist" aria-label="Harbourview Case Study Sections">
                  <a
                    href="/case-studies/harbourview/"
                    role="tab"
                    aria-selected={hvActiveTab === 'casestudy'}
                    onClick={(e) => handleRouteClick(e, '/case-studies/harbourview/')}
                    className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center justify-center ${SHELL_FOCUS} ${
                      hvActiveTab === 'casestudy'
                        ? 'font-semibold bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] shadow-2xs'
                        : 'font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    Full Case Study
                  </a>
                  <a
                    href="/case-studies/harbourview/brd/"
                    role="tab"
                    aria-selected={hvActiveTab === 'brd'}
                    onClick={(e) => handleRouteClick(e, '/case-studies/harbourview/brd/')}
                    className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center justify-center ${SHELL_FOCUS} ${
                      hvActiveTab === 'brd'
                        ? 'font-semibold bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] shadow-2xs'
                        : 'font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    BRD v2.4 Specs
                  </a>
                </div>
              </div>

              {/* Full-Page Harbourview Body */}
              <div className="relative">
                  {/* TAB 1: FULL CASE STUDY */}
                  {hvActiveTab === 'casestudy' && (
                    <article className="max-w-5xl mx-auto space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                            PORTFOLIO CASE STUDY
                          </span>
                          <a
                            href={HARBOURVIEW_PROTOTYPE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-700 dark:bg-emerald-400 hover:bg-emerald-800 dark:hover:bg-emerald-300 text-white dark:text-[#090D16] text-xs font-semibold transition inline-flex items-center ${SHELL_FOCUS}`}
                          >
                            Launch Harbourview Prototype ↗
                          </a>
                        </div>

                        <h3 className="font-jakarta text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                          Designing a Zero-Cancellation Digital Pre-Admission &amp; Triage Portal for Australian Day Surgery
                        </h3>

                        <ul className="space-y-2 text-xs sm:text-sm bg-[#F8FAFC] dark:bg-[#090D16] p-4 rounded-xl border border-[#CBD5E1] dark:border-[#1E293B]">
                          <li><strong>Role:</strong> Senior Product / UX Designer (End-to-End Discovery, Systems Architecture, Prototyping &amp; Accessibility Audit)</li>
                          <li><strong>Domain:</strong> Australian Private Specialist Healthcare &amp; Day Surgery (<em>Harbourview Specialist &amp; Day Surgery Group</em> — Concept Case Study)</li>
                          <li><strong>Methodology:</strong> Systems Thinking • Dual-Surface Service Blueprinting • AI-Simulated Clinical SME Validation • WCAG 2.2 AA Accessibility Retrofit</li>
                          <li><strong>Interactive Prototype:</strong> Live 3-Surface React Prototype (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">v3.4 — WCAG 2.2 AA</code>) — opens full-screen in a new tab.</li>
                        </ul>
                      </div>

                      {/* Section 1 */}
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                        <h4 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                          1. Executive Summary &amp; The Challenge
                        </h4>
                        <p>
                          Private specialist clinics and day surgeries across Australia lose thousands of dollars per theatre session to <strong>morning-of-surgery cancellations</strong>—driven by fragmented 14-page paper pre-admission packets, buried anticoagulant risks, expired 12-month GP referrals, and last-minute private health fund/Medicare claim mismatches.
                        </p>

                        <div className="p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-2.5">
                          <h5 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                            The Strategic Constraint (Why This Project Exists)
                          </h5>
                          <p>
                            Because my current enterprise finance work is protected under strict NDA, I designed this parallel case study to demonstrate <strong>domain-agnostic systems thinking</strong> in a high-stakes, heavily regulated environment. Rather than designing a generic "form," I engineered an end-to-end clinical intake ecosystem governed by real Australian healthcare regulations—<strong>NSQHS Safety Standards, Medicare/DVA billing rules, ECLIPSE Online Eligibility Checking, Australian Privacy Principles (APP), and the 1 July 2026 Medicare Assignment of Benefit (AoB) electronic rules</strong>—validated iteratively through a custom-built <strong>AU Healthcare SME &amp; UX Validator</strong> workflow.
                          </p>
                          <p className="text-xs sm:text-sm italic text-slate-600 dark:text-slate-400 pt-1">
                            (Transparency Note: Clinical domain validation was conducted using a custom AI-simulated Australian Clinical Intake SME workflow rather than live hospital staff interviews.)
                          </p>
                        </div>
                      </div>

                      {/* Section 2 */}
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                        <h4 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                          2. Discovery &amp; Research: Uncovering Where Paper &amp; Shallow Forms Fail
                        </h4>
                        <p>
                          I paired a competitive teardown of Australian digital front-door tools (<em>HotDoc, HealthEngine, Altura Preadmit, MasterCare+</em>) with structured domain audits using a custom <strong>AU Healthcare SME skill</strong>.
                        </p>

                        <div className="font-jakarta font-bold text-base text-[#0F172A] dark:text-[#F8FAFC] pt-1">
                          Four Systemic Failures Identified:
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                            <p className="text-xs sm:text-sm">
                              <strong>1. The "Data Silo" Trap:</strong> Generic intake forms ask patients to re-type demographics, Medicare details, and medical histories already sitting inside the clinic's Practice Management Software (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Gentu/Genie</code>), creating duplicate records and manual transcription errors for nurses.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                            <p className="text-xs sm:text-sm">
                              <strong>2. Buried Clinical Red Flags:</strong> On paper packets, high-risk blood thinners (<em>Apixaban, Warfarin</em>) and iodine/latex allergies sit on Page 9—often discovered by nurses 24 hours before surgery, too late to execute a safe 5-to-7-day cessation protocol.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                            <p className="text-xs sm:text-sm">
                              <strong>3. Clinical vs. Financial Disconnect:</strong> Patients receive a surgeon's MBS quote without anaesthetist estimates, private health fund excess verification (ECLIPSE), or explicit <strong>Informed Financial Consent (IFC)</strong>—leading to surprise gaps and morning-of cancellations.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B]">
                            <p className="text-xs sm:text-sm">
                              <strong>4. Premature Fasting &amp; The 48-Hour Blind Spot:</strong> Sending fasting instructions 5 days early causes confusion when theatre lists shift, while clearing a patient at <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">T-3 Days</code> misses acute infections or new antibiotics started 24 hours before surgery.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Section 3 */}
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                        <h4 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                          3. Systems Architecture: Dual Surfaces, Not Fragmented Portals
                        </h4>
                        <p>
                          Early architectural validation corrected a common healthcare UX misconception: Australian private clinics do not give nurses and surgeons separate software portals. Instead, the solution splits into <strong>two connected surfaces</strong> backed by a single source of truth (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">FR-00</code>):
                        </p>

                        <div className="space-y-3">
                          <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70">
                            <p className="text-xs sm:text-sm">
                              <strong>Surface 1 — External Patient / Carer SMS Magic-Link Portal (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-teal-200 dark:border-teal-800 text-[#0F172A] dark:text-[#F8FAFC]">390px</code> Mobile-First):</strong> Zero app downloads or passwords. Patients (or authorised carers) review pre-filled PMS records, sign Part B Surgical Consent, execute Informed Financial Consent &amp; 2026 Medicare/DVA AoB, and complete a <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-teal-200 dark:border-teal-800 text-[#0F172A] dark:text-[#F8FAFC]">T-1 Day</code> 24-hour health micro-check.
                            </p>
                          </div>

                          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-2.5">
                            <p className="text-xs sm:text-sm">
                              <strong>Surface 2 — Unified Internal Clinical Portal (Role-Based Views):</strong>
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                              <li>
                                <strong>Chloe Nguyen (Senior Intake RN):</strong> Works inside a progressive 4-section accordion workspace to complete phone-assisted triage, resolve side-by-side <strong>PMS vs. Patient Diff Queues</strong> (human-in-the-loop sync so patient edits never silently overwrite master clinical records), and manage clinical holds.
                              </li>
                              <li>
                                <strong>Dr. Marcus Thorne (Orthopaedic VMO Surgeon):</strong> Logs into the same platform with strict <strong>Role-Based Access Control (RBAC)</strong>—seeing a scannable <strong>Daily Theatre List</strong> for 5-second go/no-go checks and a <strong>Read-Only Pre-Op Governance Drawer</strong> to verify laterality, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">AKA</code> aliases, and anticoagulant clearance between cases.
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Section 4 */}
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                        <h4 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                          4. End-to-End Service Blueprint (<code className="font-mono-jb text-base text-[#0F4C5C] dark:text-[#2DD4BF]">T-14 Days</code> to <code className="font-mono-jb text-base text-[#0F4C5C] dark:text-[#2DD4BF]">Day 0</code>)
                        </h4>

                        <div className="overflow-x-auto -mx-2 px-2">
                        <table className="w-full text-left border-collapse min-w-[700px] text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b-2 border-slate-200 dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#090D16] font-jakarta text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                              <th className="p-3">Stage</th>
                              <th className="p-3">Timeline</th>
                              <th className="p-3">Key System &amp; Human Actions</th>
                              <th className="p-3">Clinical / Regulatory Guardrail</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B] align-top">
                            <tr>
                              <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">1. Booking &amp; Part A Lock</td>
                              <td className="p-3 font-mono-jb text-xs text-[#0F4C5C] dark:text-[#2DD4BF] whitespace-nowrap">T-14 Days</td>
                              <td className="p-3">Surgeon locks exact procedure &amp; laterality (<em>Left Knee</em>); PMS pulls demographics, Medicare/DVA status, GP referral, and MBS codes.</td>
                              <td className="p-3"><strong>FR-03 / FR-06:</strong> Prevents patient/RN edits to surgical site; blocks expired 12-month GP referrals early.</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">2. Identity, Proxy &amp; <code className="font-mono-jb text-xs">AKA</code> Check</td>
                              <td className="p-3 font-mono-jb text-xs text-[#0F4C5C] dark:text-[#2DD4BF] whitespace-nowrap">T-12 Days</td>
                              <td className="p-3">Patient/Carer completes unbundled APP/My Health Record privacy toggles; surname changes (e.g., maiden to married name) trigger <code className="font-mono-jb text-xs">AKA</code> alias retention.</td>
                              <td className="p-3"><strong>FR-02 / FR-11:</strong> Non-guardian <code className="font-mono-jb text-xs">Carer</code> locks Part B signature for Day-0 ward sign-off; retains maiden name as <code className="font-mono-jb text-xs">AKA</code> for NSQHS 3-point ID &amp; Medicare matching.</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">3. Clinical Triage &amp; Safety Gates</td>
                              <td className="p-3 font-mono-jb text-xs text-[#0F4C5C] dark:text-[#2DD4BF] whitespace-nowrap">T-10 Days</td>
                              <td className="p-3">Branched anaesthetic/sleep-apnoea screen + mandatory day-surgery escort entry; Chloe completes missing fields via phone triage.</td>
                              <td className="p-3"><strong>FR-05 / FR-10:</strong> Anticoagulants (<em>Apixaban</em>) or contrast allergies lock booking into <strong>RN Triage Hold</strong> 9 days early.</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">4. Unified Billing, ECLIPSE &amp; 2026 AoB</td>
                              <td className="p-3 font-mono-jb text-xs text-[#0F4C5C] dark:text-[#2DD4BF] whitespace-nowrap">T-7 Days</td>
                              <td className="p-3">Combines Surgeon + Anaesthetist MBS fees, live ECLIPSE eligibility (<code className="font-mono-jb text-xs">Verified</code> vs. <code className="font-mono-jb text-xs">Pending</code>), DVA Gold zero-gap logic, IFC (<code className="font-mono-jb text-xs">&gt;$0</code>), and 2026 AoB.</td>
                              <td className="p-3"><strong>FR-01 / FR-07:</strong> Auto-saves partial drafts; prevents false <code className="font-mono-jb text-xs">$0</code> gap quotes if ECLIPSE check is pending.</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">5. Human-in-the-Loop PMS Sync</td>
                              <td className="p-3 font-mono-jb text-xs text-[#0F4C5C] dark:text-[#2DD4BF] whitespace-nowrap">T-3 Days</td>
                              <td className="p-3">Chloe reviews side-by-side diffs (<code className="font-mono-jb text-xs">PMS</code> vs. <code className="font-mono-jb text-xs">Patient</code>), commits verified updates to master PMS, and clears the 4-pillar readiness bar.</td>
                              <td className="p-3"><strong>FR-04 / FR-09:</strong> Protects master PMS integrity; 44px Readiness Jump-Bar navigates directly to flagged accordions.</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">6. Fasting &amp; 24h Micro-Check</td>
                              <td className="p-3 font-mono-jb text-xs text-[#0F4C5C] dark:text-[#2DD4BF] whitespace-nowrap">T-1 Day (2pm)</td>
                              <td className="p-3">SMS delivers exact Nil-By-Mouth window once theatre order locks + 1-tap <em>"Any health/medication changes?"</em> check.</td>
                              <td className="p-3"><strong>FR-08:</strong> <em>"Yes"</em> reply auto-downgrades status to <code className="font-mono-jb text-xs">LATE CHANGE</code> and alerts Chloe &amp; Dr. Thorne immediately.</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">7. Day of Admission</td>
                              <td className="p-3 font-mono-jb text-xs text-emerald-700 dark:text-emerald-300 font-bold whitespace-nowrap">Day 0</td>
                              <td className="p-3">Final 3-point ID, fasting, and adult escort check on arrival; ward tablet capture if Carer completed remote intake.</td>
                              <td className="p-3"><strong>Outcome:</strong> Zero manual transcription and zero morning-of administrative cancellations.</td>
                            </tr>
                          </tbody>
                        </table>
                        </div>
                      </div>

                      {/* Section 5 */}
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                        <h4 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                          5. Iterative Design Evolution &amp; Visual QA Highlights
                        </h4>
                        <p>
                          Across four rapid prototyping iterations (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v1</code> → <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v3.4</code>), user-driven critiques and SME QA reshaped the interface:
                        </p>
                        <ul className="list-disc pl-5 space-y-2.5 text-xs sm:text-sm">
                          <li>
                            <strong>Slashing Cognitive Load (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v1</code> → <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v2</code>):</strong> Early prototypes exposed all 4 form sections and a sticky demo switcher simultaneously. Hiding prototype controls inside a collapsible floating drawer (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Prototype Controls</code>) and collapsing completed sections into <strong>progressive accordions</strong> cut initial visual noise dramatically.
                          </li>
                          <li>
                            <strong>Reclaiming Viewport Height (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v2</code> → <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v3</code>):</strong> Replaced tall, passive overview cards with a <strong>44px Interactive Readiness Jump-Bar</strong>—clicking any pill scrolls to and opens that exact accordion section.
                          </li>
                          <li>
                            <strong>Tablet Ergonomics &amp; RBAC Hardening (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v3.1</code> → <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v3.2</code>):</strong> Visual QA on an iPad viewport caught two critical issues: a leaked role-switch button in the Surgeon's header (removed to preserve AHPRA/NSQHS audit boundaries) and multi-line badge wrapping on the Theatre List (solved by capping status taxonomy at 13 characters with strict <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">whitespace-nowrap</code> rules rather than touch-hostile hover tooltips).
                          </li>
                          <li>
                            <strong>Real-Time Cross-Surface Sync &amp; DVA Support (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">v3.3</code>):</strong> Connected shared state across the Patient Mobile bezel, RN Workspace, and Surgeon Theatre List so mobile submissions, maiden-name <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">AKA</code> updates, and <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">T-1d</code> alerts propagate live—alongside <strong>DVA Gold Card</strong> zero-gap billing routing.
                          </li>
                        </ul>
                      </div>

                      {/* Section 6 */}
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 shadow-2xs space-y-4">
                        <h4 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                          6. Retroactive Spotlight: Shifting Accessibility Left (<code className="font-mono-jb text-base text-emerald-700 dark:text-emerald-300">v3.4</code>)
                        </h4>
                        <p>
                          During pre-build planning, I caught a critical process blind spot: I had placed <strong>WCAG 2.2 AA</strong> compliance inside the Phase 4 Design System handoff rather than embedding it into BRD v1.0. In Australian day surgery—where patients are routinely elderly, visually impaired, or filling out forms one-handed post-injury—accessibility is a clinical safety requirement under the <strong>Australian Disability Discrimination Act (DDA)</strong>, not late-stage polish.
                        </p>
                        <p>
                          I immediately amended the BRD (<strong><code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">FR-13</code></strong>) and executed a full accessibility retrofit (<code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">v3.4</code>):
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                          <li>
                            <strong>Contrast Hardening:</strong> Upgraded all clinical pills, provenance badges, and action buttons to <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">&gt;= 4.5:1</code> WCAG AA contrast.
                          </li>
                          <li>
                            <strong>Touch Target Enforcement:</strong> Standardised <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">&gt;= 44x44px</code> minimum hit areas across mobile toggles, accordion headers, jump-bar pills, and tablet table rows.
                          </li>
                          <li>
                            <strong>Screen-Reader &amp; Keyboard Semantics:</strong> Added a skip-to-content link, <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">aria-expanded</code> / <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">aria-controls</code> accordion regions, <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">aria-live="polite"</code> status announcements for dynamic clinical holds, explicit <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">&lt;label&gt;</code> bindings, and <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">Escape</code> key modal dismissal.
                          </li>
                        </ul>
                      </div>

                      {/* Section 7 */}
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                        <h4 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                          7. What's Next: Proposed Real-World Validation &amp; Pre-Build Roadmap
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          Because this concept was validated through simulated clinical SME audits and heuristic QA, the immediate priority in a real-world setting is testing with real people experiencing these exact pain points before writing production code. If deployed into a live Australian day-surgery group, I propose a 6-step validation-to-build roadmap:
                        </p>
                        <ol className="list-decimal pl-5 space-y-2.5 text-xs sm:text-sm">
                          <li>
                            <strong>Real-World Usability &amp; Clinical Field Testing (First Gate):</strong> Conduct moderated task-based usability sessions with real surgical patients (including older adults, carers, and non-native English speakers), intake RNs, and VMO surgeons. The goal is to validate whether progressive accordions, the 44px Readiness Jump-Bar, and two-part consent actually reduce cognitive friction and phone-triage time—and uncover edge cases only real human workflows expose.
                          </li>
                          <li>
                            <strong>Edge-Case Stress Testing &amp; Human-Error Recovery Safeguards:</strong> Run a systematic audit of real-world operational edge cases across both patient and staff workflows—covering incomplete or interrupted sessions, concurrent edits between patients and nurses, and reversible audit-logged safeguards (such as versioned snapshots and undo windows) so inevitable human data-entry errors can be caught and corrected safely without corrupting master clinical records.
                          </li>
                          <li>
                            <strong>API &amp; Technical Feasibility Spike (Card Validity &amp; Benefit Limits):</strong> Partner with backend and integration engineers to verify what is technically feasible via Services Australia PRODA, Online Patient/Veteran Verification (OPV/OVV), and ECLIPSE Online Eligibility Checking (OEC)—specifically testing whether real-time card validity, private health waiting periods, remaining hospital excess, and exhausted annual benefit caps can be reliably surfaced before an intake nurse begins manual triage.
                          </li>
                          <li>
                            <strong>Performance &amp; Data-Residency Architecture Review:</strong> Evaluate event-driven PMS webhooks, scheduled batch verification jobs, encrypted Australian-region (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">ap-southeast-2</code>) data residency, and lazy-loaded mobile form modules so the portal remains fast on low-bandwidth mobile connections while respecting API rate limits.
                          </li>
                          <li>
                            <strong>Harbourview Clinical Design System:</strong> Tokenise semantic clinical states (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Verified</code>, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Warning</code>, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Clinical Hold</code>, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">PMS Provenance</code>) built on WCAG 2.2 AA primitives so engineering scales consistently across future specialty modules.
                          </li>
                          <li>
                            <strong>Final SME Gate &amp; 2-Week Shadow Pilot:</strong> Run a pre-sprint clinical acceptance walkthrough followed by a 2-week shadow pilot in Theatre #2 (15–20 cases/week) to benchmark real-world RN triage minutes saved and morning-of-theatre cancellation rates before clinic-wide rollout.
                          </li>
                        </ol>

                        <div className="pt-4 border-t border-slate-100 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                          <a
                            href="/blog/harbourview/"
                            onClick={(e) => handleRouteClick(e, '/blog/harbourview/')}
                            className={`min-h-[44px] text-xs font-semibold text-[#0F4C5C] dark:text-[#2DD4BF] hover:underline cursor-pointer rounded-lg px-2 -ml-2 inline-flex items-center ${SHELL_FOCUS}`}
                          >
                            Read Companion Blog Post →
                          </a>
                          <a
                            href={HARBOURVIEW_PROTOTYPE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                          >
                            Launch Harbourview Prototype ↗
                          </a>
                        </div>
                      </div>
                    </article>
                  )}

                  {/* TAB 2: BRD v2.4 SPECIFICATIONS (FR-00 TO FR-13) */}
                  {hvActiveTab === 'brd' && (
                    <div className="max-w-5xl mx-auto space-y-5">
                      <div className="bg-white dark:bg-[#111827] p-5 sm:p-6 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <span className="font-mono-jb text-[11px] font-bold text-[#0F4C5C] dark:text-[#2DD4BF] uppercase">FUNCTIONAL SPECIFICATION · BRD v2.4</span>
                          <h3 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                            Final Functional Specification Summary (BRD v2.4)
                          </h3>
                        </div>
                        <input
                          type="text"
                          value={brdSearch}
                          onChange={(e) => setBrdSearch(e.target.value)}
                          aria-label="Filter BRD specifications"
                          placeholder="Filter FR-00 to FR-13..."
                          className={`min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#334155] text-xs text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-slate-500 dark:placeholder:text-slate-400 w-full sm:w-64 ${SHELL_FOCUS}`}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredBrd.map((s) => (
                          <div key={s.id} className="bg-white dark:bg-[#111827] p-5 rounded-xl border border-[#CBD5E1] dark:border-[#1E293B]">
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="px-2 py-0.5 rounded bg-[#0F4C5C] dark:bg-[#2DD4BF] text-white dark:text-[#090D16] font-mono-jb text-[11px] font-bold">{s.id}</span>
                              <h4 className="font-jakarta text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">({s.title})</h4>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </section>
          )}

          {/* ================================================================= */}
          {/* 6B. VIEW 5B: FULL-PAGE NEXUS RLM CASE STUDY READER                */}
          {/* ================================================================= */}
          {activeView === 'case-study-nexus-rlm' && (
            <section className="view-panel max-w-6xl w-full mx-auto px-4 sm:px-8 pb-12 pt-4 sm:pt-6 flex-1 relative z-20 space-y-6" aria-labelledby="nexus-page-title">
              {/* Sticky Back to Case Studies Bar */}
              <div className="sticky top-[65px] z-30 -mx-4 sm:-mx-8 px-4 sm:px-8 py-3 bg-[#F8FAFC]/92 dark:bg-[#090D16]/92 backdrop-blur-md border-b border-[#CBD5E1]/80 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <a
                    href="/case-studies/"
                    onClick={(e) => handleRouteClick(e, '/case-studies/')}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] font-mono-jb text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 shadow-2xs shrink-0 ${SHELL_FOCUS}`}
                  >
                    <span aria-hidden="true">←</span>
                    <span>Back to Case Studies</span>
                  </a>
                  <h2 id="nexus-page-title" className="font-jakarta text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC] truncate hidden lg:block">
                    Nexus RLM
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#0F4C5C] text-white dark:border dark:border-teal-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                  Case Study
                </span>
              </div>

              {/* Full-Page Nexus RLM Case Study Body */}
              <div className="relative">
                <article className="max-w-5xl mx-auto space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  {/* Header Bento Card */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                        PORTFOLIO CASE STUDY
                      </span>
                      <a
                        href={NEXUS_RLM_PROTOTYPE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-700 dark:bg-emerald-400 hover:bg-emerald-800 dark:hover:bg-emerald-300 text-white dark:text-[#090D16] text-xs font-semibold transition inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Launch Nexus RLM Prototype ↗
                      </a>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      Replacing 7 Browser Tabs and 5 Spreadsheets with One Live Operations Cockpit: Designing Nexus RLM
                    </h1>

                    <ul className="space-y-2 text-xs sm:text-sm bg-[#F8FAFC] dark:bg-[#090D16] p-4 rounded-xl border border-[#CBD5E1] dark:border-[#1E293B]">
                      <li><strong>Role:</strong> Senior Product/UX Designer (End-to-End Discovery, Systems Architecture, Rapid Prototyping &amp; Usability Testing)</li>
                      <li><strong>Domain:</strong> Purpose-Built Student Accommodation (PBSA) &amp; Multi-Site Residential Operations (35 Properties, 300 Beds across Sydney &amp; Brisbane)</li>
                      <li><strong>Methodology:</strong> Lived Operational Discovery · Multi-Role Workflow Mapping · Live Usability Testing · Interactive React Prototyping</li>
                      <li><strong>Interactive Prototype:</strong> Live Role-Aware React Prototype — opens full-screen in a new tab.</li>
                    </ul>
                  </div>

                  {/* Section 1 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                    <h3 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      1. The Origin Story &amp; Operational Context
                    </h3>
                    <p>
                      Five years ago, I worked as the Operations Manager for a student accommodation provider managing 35 properties and 300 beds across Sydney and Brisbane. When I moved on from the role, I passed the baton to someone very close to me—my sister. Over the years, our bond grew tighter over what I half-jokingly call shared operational trauma: surviving the exact same tedious, manual workflow where daily operations meant juggling seven open browser tabs and five disconnected Excel spreadsheets just to keep arrivals, flight delays, passport checks, and lease extensions moving.
                    </p>
                    <p>
                      During a particularly hectic turnover week—and a long breather session as she vented about the administrative load she still navigates to this very day—I decided to take a real shot at solving it for her. While the original intention a year ago was to pitch and build it internally, life took a different turn. Rather than letting the project gather dust in the corners of my Figma workspace, I revisited and rebuilt Nexus RLM from the ground up in December 2026 as a deeply personal, user-validated case study—testing an interactive React prototype directly with her in live task-based sessions.
                    </p>
                    <p className="text-xs sm:text-sm italic text-slate-600 dark:text-slate-400 pt-1">
                      (Transparency Note: Property names, resident records, and booking IDs in the prototype are anonymised synthetic datasets to protect resident privacy; workflow rules, edge cases, and iterative UI refinements were validated directly through live usability testing with the practising Operations Manager.)
                    </p>
                  </div>

                  {/* Section 2 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                    <h3 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      2. The Operational Reality: Where Spreadsheets &amp; Legacy Tools Break Down
                    </h3>
                    <p>
                      Drawing on both my first-hand operational background and workflow mapping across three core accommodation roles—<strong>Operations Manager</strong>, <strong>Resident Relations Manager</strong>, and <strong>General Manager</strong>—the fragmented spreadsheet-and-portal workflow caused heavy rework for both the admin team and onsite managers, driven by four systemic bottlenecks:
                    </p>
                    <ul className="list-disc pl-5 space-y-3 text-xs sm:text-sm">
                      <li>
                        <strong>The &ldquo;7-Tab &amp; 5-Spreadsheet&rdquo; Fragmentation Trap:</strong> Arrivals, move-outs, lease extensions, passport verifications, and vacancy tallies lived across five separate spreadsheets and multiple browser tabs. Answering a basic question—like how many single rooms were vacant in Brisbane or which Saturday arrivals had delayed flights—required manual cross-referencing and constant rework across teams.
                      </li>
                      <li>
                        <strong>Arrival-Day Airport Scrambles &amp; Name-Based Gender Assumptions:</strong> Third-party agency bookings frequently arrived with incomplete data, and without mandatory pre-arrival passport bio-page verification, staff often had to guess a student&apos;s gender based solely on their name. When those assumptions were wrong—such as a Japanese female student arriving at 7:00 AM on a weekend instead of a male student booked into a boys&apos; twin-share room—drama unfolded on the spot: an onsite manager stuck driving around with a student in the back seat scrambling for a vacant bed while waiting for the rest of the team to wake up to 50 frustrated messages.
                      </li>
                      <li>
                        <strong>Missed Student Emails &amp; Costly Turnover Drop-Offs:</strong> With high student turnover, tracking communication manually meant critical emails routinely slipped through the cracks. That led directly to student complaints (<em>&ldquo;I didn&apos;t know I had to send you my bank details so I can get my bond back&rdquo;</em> or <em>&ldquo;I didn&apos;t know the house rules—no one told me anything!&rdquo;</em>) and, worse, students suddenly moving out assuming their lease extension had been rejected when it had actually been approved—leaving an unexpected empty bed for the General Manager to scramble and fill ASAP.
                      </li>
                      <li>
                        <strong>Zero Real-Time Edit Attribution:</strong> Across both shared spreadsheets and the company&apos;s legacy portal, there was no real-time way to see who edited what or when. When move-out dates, room allocations, or student follow-ups changed mid-shift, staff had no visibility into whether a teammate had already actioned the update—resulting in duplicated student emails, silent overwrites, and avoidable rework.
                      </li>
                    </ul>
                  </div>

                  {/* Section 3 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                    <h3 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      3. Designing the Operations Cockpit: Architecture &amp; Core Workflows
                    </h3>
                    <p>
                      Rather than splitting teams across separate tools, Nexus RLM unifies all 35 properties (15 in Sydney, 20 in Brisbane) and 300 beds into a single live workspace with role-aware account authentication (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Operations Manager</code>, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Resident Relations Manager</code>, and <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">General Manager</code>).
                    </p>

                    <div className="space-y-3">
                      <div className="p-4 sm:p-5 rounded-xl bg-teal-50/60 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/70 space-y-2.5">
                        <h4 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Command Centre (Exception-Driven Triage &amp; Workload Planning)
                        </h4>
                        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                          <li>
                            <strong>Plain-English AI Command Bar:</strong> Lets any manager query the 300-bed dataset conversationally (such as isolating urgent passport checks or peak Saturday turnovers) without building spreadsheet filters.
                          </li>
                          <li>
                            <strong>Exception-Only Triage Queues &amp; Tracked Email Handoffs:</strong> Separates active daily work (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-teal-200 dark:border-teal-800 text-[#0F172A] dark:text-[#F8FAFC]">Urgent</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-teal-200 dark:border-teal-800 text-[#0F172A] dark:text-[#F8FAFC]">Move-Outs</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-teal-200 dark:border-teal-800 text-[#0F172A] dark:text-[#F8FAFC]">Extensions</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-teal-200 dark:border-teal-800 text-[#0F172A] dark:text-[#F8FAFC]">Arrivals</code>) from settled residents (~63% of the portfolio), pairing a 7-day <strong>Workload Planner</strong> calendar with tab-scoped bulk <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-teal-200 dark:border-teal-800 text-[#0F172A] dark:text-[#F8FAFC]">Actions (N)</code> menus. Critical student touchpoints—welcome packs, house rules, extension confirmations, and bond-return move-out instructions—are flagged, tracked, and explicitly labelled (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-teal-200 dark:border-teal-800 text-[#0F172A] dark:text-[#F8FAFC]">Email Sent</code>) so nothing is missed and students experience a seamless stay from arrival to departure.
                          </li>
                          <li>
                            <strong>Context-Preserving Resident Inspector Drawer:</strong> Surfaces full resident, room, and twin-share neighbour context while keeping active resolution steps front and centre.
                          </li>
                        </ul>
                      </div>

                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-2.5">
                        <h4 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Portfolio Properties &amp; Retail-Style Vacancy Explorer
                        </h4>
                        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                          <li>
                            <strong>Collapsed Building Accordions &amp; Bed Matrix:</strong> Keeps all 35 properties scannable at a glance with clean vacancy pills (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">1 Vacant</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Full</code>), expanding into room-level twin-share and single bed cards (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">In Residence</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Vacant</code>, or active handoff pills) and direct <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">+ Import via Booking ID</code> slots.
                          </li>
                          <li>
                            <strong>Centred Multi-Filter Modal:</strong> Adapts retail e-commerce filtering (<code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Occupancy Status</code>, <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Room Type — Single Rooms &lt;10% Scarce Stock</code>, and <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Suburbs</code>) so a General Manager can isolate open inventory in seconds and trigger targeted marketing pushes.
                          </li>
                          <li>
                            <strong>Strict Dual-Key Agent Portal Import Gate:</strong> Requires an exact <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Booking ID</code> + <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Surname</code> match and a mandatory side-by-side Passport Bio-Page verification step (complete with resilient <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">504</code> timeout retry states) before a resident can be committed to a bed—eliminating name-based gender guesswork long before a flight lands.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Section 4 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                    <h3 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      4. Putting It to the Test: Live Usability Testing &amp; Iterative Refinement
                    </h3>
                    <p>
                      Testing the working prototype directly with my sister—the practising Operations Manager—validated that consolidating these workflows cuts daily browser clutter from <strong>7 tabs down to 1–3 tabs</strong>, while surfacing five critical interaction flaws that shaped the final build:
                    </p>

                    <div className="overflow-x-auto -mx-2 px-2">
                      <table className="w-full text-left border-collapse min-w-[700px] text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b-2 border-slate-200 dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#090D16] font-jakarta text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                            <th className="p-3 w-[24%]">What Surfaced in Testing &amp; QA</th>
                            <th className="p-3 w-[34%]">How It Impacted the User</th>
                            <th className="p-3">Design Pivot Implemented</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-[#1E293B] align-top">
                          <tr>
                            <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">Wordy Role-Selection Onboarding Modal</td>
                            <td className="p-3">She skipped reading the multi-card welcome modal because it felt abstract, grasping the system only once walked through live UI elements.</td>
                            <td className="p-3">Replaced the welcome modal with a direct <strong>4-stop interactive spotlight tour</strong> anchored to the Command Centre and Properties tools.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">Drawer Context Loss on <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded">Urgent</code> Rows</td>
                            <td className="p-3">Opening an <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Urgent</code> item covered the table, causing her to immediately forget <em>why</em> it was flagged and close the drawer to re-read the row.</td>
                            <td className="p-3">Pinned a high-contrast <strong><code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1.5 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Why This Item Was Flagged</code></strong> card at the top of the drawer carrying over the exact alert text and a single resolution button.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">Cross-Queue Bulk Action Confusion</td>
                            <td className="p-3">Exposing <em>Confirm Extension</em> inside the <em>Move-Outs</em> bulk dropdown invited costly cross-workflow mistakes.</td>
                            <td className="p-3">Scoped every <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Actions (N)</code> dropdown strictly to its tab—including a tailored 4-action menu for <strong>Extensions</strong> (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Email Extension Confirmation</code>, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Update Extension Date</code>, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Push to Trello</code>, and <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Mark as Done</code> reserved strictly for <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Urgent</code>).</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">Multi-Manager &ldquo;Hot Potato&rdquo; Status Overwrites</td>
                            <td className="p-3">A single <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">&quot;Done&quot;</code> status forced managers to overwrite each other when Resident Relations emailed a student and Operations logged the Trello card.</td>
                            <td className="p-3">Built <strong>additive multi-tag pills</strong> (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Email Sent</code>, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">Date Updated</code>, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">In Trello</code>) that accumulate side-by-side without contradictory <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">To Do</code> badges, graduating bed cards to <strong><code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">In Residence</code></strong> once complete.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-[#0F172A] dark:text-[#F8FAFC]">Redundant Banners &amp; Tablet Calendar Collisions</td>
                            <td className="p-3">The top <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">OPERATIONS FOCUS</code> banner duplicated informal GM updates, <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">9/10 Beds</code> duplicated <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">1 Vacant</code> pills, and iPad landscape squeezed calendar badges.</td>
                            <td className="p-3">Removed the focus banner and redundant occupancy text, moved the split-panel breakpoint to <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">1280px</code> (<code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">xl:grid-cols-12</code>), and enforced <code className="font-mono-jb text-xs bg-slate-100 dark:bg-[#1E293B] px-1 py-0.5 rounded text-[#0F172A] dark:text-[#F8FAFC]">whitespace-nowrap</code> calendar cells and WCAG 2.2 AA dialog focus traps.</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Section 5 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 shadow-2xs space-y-4">
                    <h3 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      5. Retrospective: Outgrowing My Own 2025 Figma File
                    </h3>
                    <p>
                      When I first designed Nexus RLM around 12 months ago, I built a complete design system, initial flows, flat screens, and interaction patterns in Figma. At the time, I walked my sister through those static screens and pitched the concept—and she genuinely loved it, commending how much cleaner it looked than the spreadsheets she wrestled with every day.
                    </p>
                    <p>
                      Twelve months later, in December 2026, I opened that original Figma file again—and immediately felt friction. That first pass didn&apos;t just feel visually dated; it fell short of the UX principles and design language I now hold myself to as a more mature product designer. Looking at my own year-old work, my honest reaction was: <em>&ldquo;No—this isn&apos;t good enough anymore.&rdquo;</em> What felt like a solid concept a year earlier had relied too heavily on passive tables, generic statuses, and static assumptions that hadn&apos;t been stress-tested against real cognitive load.
                    </p>
                    <p>
                      Taking advantage of 12 months of growth in my craft—paired with AI-assisted rapid prototyping—allowed me to push Nexus RLM far beyond flat screens into a responsive, WCAG 2.2 AA-compliant interactive React application that December 2026 Klarisse is genuinely proud to stand behind.
                    </p>

                    <div className="pt-4 border-t border-slate-100 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                      <a
                        href="/blog/nexus-rlm/"
                        onClick={(e) => handleRouteClick(e, '/blog/nexus-rlm/')}
                        className={`min-h-[44px] text-xs font-semibold text-[#0F4C5C] dark:text-[#2DD4BF] hover:underline cursor-pointer rounded-lg px-2 -ml-2 inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Read Companion Blog Post →
                      </a>
                      <a
                        href={NEXUS_RLM_PROTOTYPE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Launch Nexus RLM Prototype ↗
                      </a>
                    </div>
                  </div>

                  {/* Interactive Before & After Prototype Comparison Slider (2025 v1 vs Dec 2026 v3.15) */}
                  <BeforeAfterSlider />
                </article>
              </div>
            </section>
          )}

          {/* ================================================================= */}
          {/* 6C. VIEW 5C: FULL-PAGE PURRSYNC SYDNEY CASE STUDY READER          */}
          {/* ================================================================= */}
          {activeView === 'case-study-purrsync-sydney' && (
            <section className="view-panel max-w-6xl w-full mx-auto px-4 sm:px-8 pb-12 pt-4 sm:pt-6 flex-1 relative z-20 space-y-6" aria-labelledby="purrsync-page-title">
              {/* Sticky Back to Case Studies Bar */}
              <div className="sticky top-[65px] z-30 -mx-4 sm:-mx-8 px-4 sm:px-8 py-3 bg-[#F8FAFC]/92 dark:bg-[#090D16]/92 backdrop-blur-md border-b border-[#CBD5E1]/80 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <a
                    href="/case-studies/"
                    onClick={(e) => handleRouteClick(e, '/case-studies/')}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] font-mono-jb text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1.5 shadow-2xs shrink-0 ${SHELL_FOCUS}`}
                  >
                    <span aria-hidden="true">←</span>
                    <span>Back to Case Studies</span>
                  </a>
                  <h2 id="purrsync-page-title" className="font-jakarta text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC] truncate hidden lg:block">
                    PurrSync Sydney
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#0F4C5C] text-white dark:border dark:border-teal-400/30 font-mono-jb text-[10px] font-semibold tracking-wide">
                  Case Study
                </span>
              </div>

              {/* Full-Page PurrSync Sydney Case Study Body */}
              <div className="relative">
                <article className="max-w-5xl mx-auto space-y-6 text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed">
                  {/* Header Bento Card */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-jb text-[11px] font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                        PORTFOLIO CASE STUDY
                      </span>
                      <a
                        href="https://purrsync-sydney.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-700 dark:bg-emerald-400 hover:bg-emerald-800 dark:hover:bg-emerald-300 text-white dark:text-[#090D16] text-xs font-semibold transition inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Visit Live App ↗
                      </a>
                    </div>

                    <h1 className="font-jakarta text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                      PurrSync Sydney: Product Case Study
                    </h1>

                    <ul className="space-y-2 text-xs sm:text-sm bg-[#F8FAFC] dark:bg-[#090D16] p-4 rounded-xl border border-[#CBD5E1] dark:border-[#1E293B]">
                      <li><strong>Project:</strong> PurrSync Sydney — Greater Sydney Rescue Cat Finder &amp; Live Availability Aggregator</li>
                      <li><strong>Role:</strong> Solo Product Builder, Designer &amp; QA</li>
                      <li><strong>Status:</strong> Active Passion Project (Growing from a Weekend Project into a Reliable Community Tool)</li>
                      <li><strong>Locale:</strong> Greater Sydney, NSW (Australian English)</li>
                    </ul>
                  </div>

                  {/* Section 1 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                    <h2 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      1. Context &amp; Origin: Building Without a BRD
                    </h2>
                    <p>
                      PurrSync Sydney did not start with a Business Requirements Document (BRD), a roadmap, or a formal discovery sprint. It started purely on a whim—a passion project sparked by wanting a calmer, more trustworthy way to browse adoptable rescue cats across Greater Sydney without hopping between scattered portals or hitting dead-end listings.
                    </p>
                    <p>
                      Because there was no upfront specification, requirements emerged organically through building, using the live product as an adopter would, and relentlessly testing every detail by hand. What began as a quick weekend experiment has steadily evolved into something worth investing real engineering and product rigour into.
                    </p>
                  </div>

                  {/* Section 2 & 3 — Problem & Core Solution 2-Column Bento */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                      <h2 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                        2. The Core Problem
                      </h2>
                      <p>
                        People looking to adopt a rescue cat in Greater Sydney often run into a messy, frustrating experience: <strong>Scattered shelter websites:</strong> Major rescue organizations (such as RSPCA NSW, Cat Protection Society of NSW, and Animal Welfare League NSW) and local council shelters all have separate websites with different search tools, layouts, and update schedules.
                      </p>
                    </div>

                    <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-teal-200 dark:border-teal-800/70 shadow-2xs space-y-4">
                      <h2 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                        3. How the Product Solves Those Core Problems
                      </h2>
                      <p>
                        Rather than adding unnecessary complexity, the core architecture tackles data fragmentation directly through <strong>Unified Public Rescue Aggregation</strong>. Modular, polite ingestion adapters gather as much publicly available adoptable cat data as possible across Greater Sydney shelters and local council rehoming facilities—collating scattered listings into a single, calm, searchable directory.
                      </p>
                    </div>
                  </div>

                  {/* Section 4 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-4">
                    <h2 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      4. Day-One Non-Negotiables: Added Features That Felt Right
                    </h2>
                    <p>
                      Even though they weren&apos;t strictly necessary for combining data, four simple extra features felt essential from day one to create a welcoming, stress-free experience for adopters:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] text-xs sm:text-sm">
                        <strong>45-Second Lifestyle Matchmaker:</strong> A quick, low-pressure quiz that helps adopters find cats that fit their home and daily routine—without feeling like a strict application form.
                      </div>
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] text-xs sm:text-sm">
                        <strong>Local Saved Favorites:</strong> A fast shortlist saved directly in your web browser with no sign-up required, letting adopters bookmark favorite cats and check back whenever they like.
                      </div>
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] text-xs sm:text-sm">
                        <strong>Clear Update Status:</strong> A simple note at the top of the page shows exactly when the directory was last refreshed (such as Updated &lt; 1 hr ago or Updated 12 hrs ago), so adopters always know how current the information is.
                      </div>
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] text-xs sm:text-sm">
                        <strong>Final Availability Check Before Leaving the Site:</strong> Before sending adopters to a rescue group&apos;s original page, PurrSync double-checks if the cat is still available—and if a quick check isn&apos;t possible, offers a friendly link directly to the shelter&apos;s site.
                      </div>
                    </div>
                  </div>

                  {/* Section 5 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] shadow-2xs space-y-5">
                    <div className="space-y-3">
                      <h2 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                        5. What Relentless Manual Testing &amp; Edge-Case Audits Caught
                      </h2>
                      <p>
                        Without a separate testing team, quality came from reviewing every screen by hand, comparing the site against real shelter listings, and constantly asking, <em>&ldquo;What happens if something goes wrong here?&rdquo;</em>
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Case 1 */}
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-2.5">
                        <h3 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Case 1: The &ldquo;Stuck at 12 Hours&rdquo; Outdated Data Issue
                        </h3>
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                          <li>
                            <strong>What testing revealed:</strong> Even after an automatic update ran successfully, the page status stayed stuck on <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">12 hrs ago</code> and individual cat cards showed outdated timestamps like <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Synced 5946m ago</code>.
                          </li>
                          <li>
                            <strong>Why it happened:</strong> A small mistake in the database web address prevented new updates from saving properly, causing the site to display old timestamps.
                          </li>
                          <li>
                            <strong>The fix:</strong> Fixed the database address, pointed the update checker to the right completion log, and verified that live updates appear correctly on the site.
                          </li>
                        </ul>
                      </div>

                      {/* Case 2 */}
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-2.5">
                        <h3 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Case 2: Cleaning Up Cluttered Cat Cards
                        </h3>
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                          <li>
                            <strong>What testing revealed:</strong> Every cat card repeatedly showed detailed update notes like <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Synced ... ago</code> and unnecessary <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">View profile →</code> links, cluttering the view even though the whole card was already clickable. At the same time, the top header banner wrapped awkwardly onto two lines.
                          </li>
                          <li>
                            <strong>The fix:</strong> Removed repetitive timestamps and link text from individual cards, simplifying the header into a clean, single-line note (such as <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Updated &lt; 1 hr ago</code> or <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Updated 2 hrs ago</code>).
                          </li>
                        </ul>
                      </div>

                      {/* Case 3 */}
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-2.5">
                        <h3 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Case 3: Fixing Unproven Home Requirement Details
                        </h3>
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                          <li>
                            <strong>What testing revealed:</strong> Checking a cat named Pearl against her original shelter profile uncovered inaccurate info. Her official description only mentioned that she needed to be an indoor cat—yet PurrSync listed four specific extra rules (such as preferring to be the only cat or needing a dog-free home).
                          </li>
                          <li>
                            <strong>Why it happened:</strong> The smart text summarizer was automatically filling in common default household rules whenever a shelter bio didn&apos;t mention them explicitly.
                          </li>
                          <li>
                            <strong>The fix:</strong> Updated the rules so details only appear if clearly written in the original profile, replacing guessed assumptions with an honest <strong>&ldquo;No available data&rdquo;</strong> note.
                          </li>
                        </ul>
                      </div>

                      {/* Case 4 */}
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-2.5">
                        <h3 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Case 4: Friendly Messages During Status Check Timeouts
                        </h3>
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                          <li>
                            <strong>What testing revealed:</strong> Clicking on a cat triggers a quick check against the shelter&apos;s website. If that check stalled or failed, visitors were left staring at a spinning loading icon or confusing error messages with technical details.
                          </li>
                          <li>
                            <strong>The fix:</strong> Replaced error screens with a friendly, clear message (<strong>&ldquo;Couldn&apos;t check live status&rdquo;</strong>), reassuring adopters that their saved favorites are secure and giving them two simple options: <strong>Open rescue listing ↗</strong> or <strong>Back to browsing</strong>.
                          </li>
                        </ul>
                      </div>

                      {/* Case 5 */}
                      <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#1E293B] space-y-2.5">
                        <h3 className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          Case 5: Keeping Listings Available When Updates Fail
                        </h3>
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                          <li>
                            <strong>What edge-case planning caught:</strong> Shelter websites sometimes change or temporarily go down. An update glitch should never clear out saved cats or leave visitors looking at a blank screen.
                          </li>
                          <li>
                            <strong>The fix:</strong> Separated update logs from stored cat profiles, ensuring previously saved cats stay viewable with a <code className="font-mono-jb text-xs bg-white dark:bg-[#1E293B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-[#F8FAFC]">Last check unavailable</code> note if a scheduled update fails.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Section 6 */}
                  <div className="bg-white dark:bg-[#111827] p-5 sm:p-8 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 shadow-2xs space-y-4">
                    <h2 className="font-jakarta text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      6. Outcomes &amp; What&apos;s Next
                    </h2>
                    <ul className="list-disc pl-5 space-y-2.5 text-xs sm:text-sm">
                      <li>
                        <strong>Reliable twice-daily updates:</strong> Information updates automatically twice a day in the background without needing manual work.
                      </li>
                      <li>
                        <strong>Higher adopter trust:</strong> Every note on the site—from <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">Updated &lt; 1 hr ago</code> to <code className="font-mono-jb text-xs bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 text-[#0F172A] dark:text-[#F8FAFC]">No available data</code>—focuses on clear, verified facts rather than guesses.
                      </li>
                      <li>
                        <strong>Next steps:</strong> Adding more council shelters across Greater Sydney, cleaning up remaining legacy notes, and continuing to refine the search experience as the project grows.
                      </li>
                    </ul>

                    <div className="pt-4 border-t border-slate-100 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                      <a
                        href="/case-studies/"
                        onClick={(e) => handleRouteClick(e, '/case-studies/')}
                        className={`min-h-[44px] text-xs font-semibold text-[#0F4C5C] dark:text-[#2DD4BF] hover:underline cursor-pointer rounded-lg px-2 -ml-2 inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        ← Back to All Case Studies
                      </a>
                      <a
                        href="https://purrsync-sydney.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs inline-flex items-center ${SHELL_FOCUS}`}
                      >
                        Visit Live App ↗
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </section>
          )}

          {/* ================================================================= */}
          {/* 7. VIEW 6: STANDALONE ABOUT PAGE (REPLACES SLIDE-OVER DRAWER)     */}
          {/* ================================================================= */}
          {activeView === 'about' && (
            <section className="view-panel max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 flex-1 relative z-20 space-y-6" aria-labelledby="about-heading">
              {/* 1. Hero Rows — Two Symmetrical Full-Width Bento Rows (Bio + Compact Contact & Location Strip) */}
              <div className="grid grid-cols-1 gap-6">
                {/* Row 1: Full-Width Bio Bento Card */}
                <div className="bento-card p-6 sm:p-8 space-y-2">
                  <div className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                    ABOUT // KLARISSE
                  </div>
                  <h1 id="about-heading" className="font-jakarta text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    Klarisse
                  </h1>
                  <p className="font-jakarta text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200">
                    Product &amp; UX Design
                  </p>
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 pt-2 leading-relaxed">
                    I’m a product designer based in Sydney with 5+ years of experience across wealth management, fintech, and recruitment. Whether I’m facilitating discovery workshops with product and engineering or helping fellow designers grow and clear roadblocks, I’m happiest turning complicated user problems into calm, intuitive interfaces—lately with a big boost from AI prototyping tools.
                  </p>
                </div>

                {/* Card B: Full-Width Compact Contact & Location Bento Strip */}
                <aside className="bento-card px-6 py-5 sm:px-8 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" aria-labelledby="about-contact-heading">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 id="about-contact-heading" className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                        Contact &amp; Location
                      </h2>
                      <span className="inline-flex px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-mono-jb text-xs font-bold">
                        Sydney, NSW, Australia
                      </span>
                    </div>
                    <p className="font-mono-jb text-[11px] text-slate-600 dark:text-slate-400">
                      Full CV available on request via LinkedIn
                    </p>
                  </div>

                  <a
                    href="https://www.linkedin.com/in/kdtalacay/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#090D16] hover:bg-slate-100 dark:hover:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] transition flex flex-col justify-center shrink-0 ${SHELL_FOCUS}`}
                  >
                    <span className="font-mono-jb text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span></span>
                    <span className="font-mono-jb text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] break-all">linkedin.com/in/kdtalacay</span>
                  </a>
                </aside>
              </div>

              {/* 2. Row 2 — 3-Column Career & Craft Snapshot Bento */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {/* Card 1 — Current Role */}
                <article className="bento-card p-6 sm:p-7 h-full flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <h2 className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      01 // CURRENT ROLE
                    </h2>
                    <h3 className="font-jakarta text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      Head of Design · Elemnta
                    </h3>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-mono-jb text-[11px] font-semibold">
                      July 2026 – Present · Australia HQ
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Leading design operations, mentoring product designers, and championing AI-augmented delivery across regulated enterprise products.
                  </p>
                </article>

                {/* Card 2 — Track Record */}
                <article className="bento-card p-6 sm:p-7 h-full flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h2 className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      02 // TRACK RECORD
                    </h2>
                    <h3 className="font-jakarta text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      5+ Years in Product &amp; UX
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="text-[#0F4C5C] dark:text-[#2DD4BF] font-mono-jb font-bold select-none" aria-hidden="true">·</span>
                      <span><strong className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">Elemnta</strong> — Lead &amp; Senior UI/UX Designer (Australian wealth management)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#0F4C5C] dark:text-[#2DD4BF] font-mono-jb font-bold select-none" aria-hidden="true">·</span>
                      <span><strong className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">FastCo</strong> — UI/UX Designer (APAC mobile &amp; web recruitment platforms)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#0F4C5C] dark:text-[#2DD4BF] font-mono-jb font-bold select-none" aria-hidden="true">·</span>
                      <span><strong className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">Background</strong> — Mass Communications &amp; client creative strategy</span>
                    </li>
                  </ul>
                </article>

                {/* Card 3 — Craft & Toolkit */}
                <article className="bento-card p-6 sm:p-7 h-full flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h2 className="font-mono-jb text-xs font-bold uppercase tracking-wider text-[#0F4C5C] dark:text-[#2DD4BF]">
                      03 // CRAFT &amp; TOOLKIT
                    </h2>
                    <h3 className="font-jakarta text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      How I Work
                    </h3>
                  </div>
                  <ul className="flex flex-wrap gap-2" aria-label="Core craft and toolkit tags">
                    {[
                      'Product Discovery',
                      'Design Systems',
                      'WCAG 2.2 AA',
                      'Figma',
                      'Gemini',
                      'Claude',
                      'Antigravity',
                    ].map((tag) => (
                      <li
                        key={tag}
                        className="min-h-[32px] inline-flex items-center px-3 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#090D16] border border-[#CBD5E1] dark:border-[#334155] font-mono-jb text-[11px] font-medium text-[#0F172A] dark:text-[#F8FAFC]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              {/* Bottom CTA Card */}
              <div className="bento-card p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono-jb text-xs text-slate-600 dark:text-slate-400 block">EXPLORE THE PORTFOLIO</span>
                  <span className="font-jakarta text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Dive into full Case Studies or read field notes on the Blog.</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="/case-studies/"
                    onClick={(e) => handleRouteClick(e, '/case-studies/')}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F4C5C] dark:bg-[#2DD4BF] hover:bg-[#0B3945] dark:hover:bg-teal-300 text-white dark:text-[#090D16] text-xs font-semibold transition shadow-2xs cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                  >
                    Explore Case Studies →
                  </a>
                  <a
                    href="/blog/"
                    onClick={(e) => handleRouteClick(e, '/blog/')}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#090D16] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold transition cursor-pointer inline-flex items-center ${SHELL_FOCUS}`}
                  >
                    Read the Blog
                  </a>
                </div>
              </div>
            </section>
          )}
          </main>

          {/* ================================================================= */}
          {/* MINIMAL FOOTER                                                    */}
          {/* ================================================================= */}
          <footer className="border-t border-[#CBD5E1] dark:border-[#1E293B] bg-white/85 dark:bg-[#111827]/90 backdrop-blur-xs py-4 px-4 sm:px-8 relative z-20 transition-colors">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                Shipped with AI helpers, approved by a 9-year-old train SME, business partner, QA tester, and cheerleader-in-chief.
              </p>
              <nav className="flex items-center shrink-0" aria-label="Footer Navigation">
                <a href="https://www.linkedin.com/in/kdtalacay/" target="_blank" rel="noopener noreferrer" className={`min-h-[44px] min-w-[44px] px-2.5 rounded-lg hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition inline-flex items-center justify-center ${SHELL_FOCUS}`}>LinkedIn ↗</a>
              </nav>
            </div>
          </footer>
        </div>
      );
    }

    class PortfolioErrorBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { error: null };
      }
      static getDerivedStateFromError(error) {
        return { error };
      }
      render() {
        if (this.state.error) {
          return (
            <div style={{ padding: '2rem', fontFamily: 'monospace', color: '#b91c1c' }}>
              <h2>Render Error</h2>
              <pre>{String(this.state.error && (this.state.error.stack || this.state.error.message || this.state.error))}</pre>
            </div>
          );
        }
        return this.props.children;
      }
    }

    try {
      const root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(
        <PortfolioErrorBoundary>
          <PortfolioApp />
        </PortfolioErrorBoundary>
      );
    } catch (err) {
      const el = document.getElementById('root');
      if (el) {
        el.innerHTML = '<pre style="padding:2rem;color:#b91c1c;">' + String(err && (err.stack || err.message || err)) + '</pre>';
      }
    }
