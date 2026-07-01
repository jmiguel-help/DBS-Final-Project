import React, { useState, useEffect, useRef } from 'react';
import { ScreenType, TelemetryLog, ScanMetrics } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Sliders, ShieldCheck, Zap, RefreshCw, Eye, ArrowRight, Play, Server, Layers } from 'lucide-react';

interface ScannerScreenProps {
  setScreen: (screen: ScreenType) => void;
  setUserHasScanned: (scanned: boolean) => void;
}

export default function ScannerScreen({ setScreen, setUserHasScanned }: ScannerScreenProps) {
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<TelemetryLog[]>([]);
  const [metrics, setMetrics] = useState<ScanMetrics>({
    shoulderWidth: 'Calculating...',
    waistRatio: 'Calculating...',
    hipRatio: 'Calculating...',
    heightMetric: 'Calculating...',
    confidence: '0%'
  });

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Sound or Haptic simulation logs helper
  const addLog = (message: string, type: 'info' | 'success' | 'warn' = 'info') => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false, fractionSecondDigits: 2 } as any);
    const newLog: TelemetryLog = {
      id: Math.random().toString(),
      timestamp,
      message,
      type
    };
    setLogs((prev) => [...prev, newLog]);
  };

  // Scroll terminal logs to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Start the scanner simulation
  const handleBeginScan = () => {
    setScanState('scanning');
    setProgress(0);
    setLogs([]);
    
    addLog('OPTICAL SYSTEM: Accessing capture device matrix.', 'info');
    addLog('CALIBRATION: Standing calibration sequence initiated.', 'info');
  };

  // Active scanning timer
  useEffect(() => {
    let interval: any;
    if (scanState === 'scanning') {
      const logsSequence = [
        { time: 500, msg: 'GRID: Mapping spatial environment boundaries.', type: 'info' as const },
        { time: 1000, msg: 'CALIB: Human vertical silhouette detected in grid center.', type: 'success' as const },
        { time: 1500, msg: 'LANDMARK: Biacromial shoulder vertices localized (Width: 42.5cm).', type: 'info' as const },
        { time: 2000, msg: 'LANDMARK: Pelvic hip boundaries locked (Hip: 38.2cm).', type: 'info' as const },
        { time: 2500, msg: 'COMPUTE: Calculating waist indentation coordinates.', type: 'info' as const },
        { time: 3000, msg: 'ALGORITHM: Processing proportions (Shoulder-to-Hip Ratio: 1.11).', type: 'success' as const },
        { time: 3500, msg: 'FINAL: Standardizing posture and skeletal drape variables.', type: 'info' as const },
        { time: 3800, msg: 'SYSTEM: Anatomical index generated as Silhouette Vector A-7.', type: 'success' as const },
      ];

      logsSequence.forEach((item) => {
        setTimeout(() => {
          if (scanState === 'scanning') {
            addLog(item.msg, item.type);
          }
        }, item.time);
      });

      // Rapid metric flicker
      const metricInterval = setInterval(() => {
        setMetrics({
          shoulderWidth: `${(40 + Math.random() * 5).toFixed(1)} cm`,
          waistRatio: `0.${(68 + Math.floor(Math.random() * 8))}`,
          hipRatio: `${(36 + Math.random() * 4).toFixed(1)} cm`,
          heightMetric: `1.${(72 + Math.floor(Math.random() * 12))} m`,
          confidence: `${(85 + Math.random() * 14).toFixed(0)}%`
        });
      }, 150);

      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            clearInterval(metricInterval);
            setScanState('completed');
            setUserHasScanned(true);
            setMetrics({
              shoulderWidth: '42.5 cm',
              waistRatio: '0.72',
              hipRatio: '38.2 cm',
              heightMetric: '1.78 m',
              confidence: '99.4%'
            });
            return 100;
          }
          return prev + 2.5; // Complete in ~4 seconds
        });
      }, 100);
    }

    return () => {
      clearInterval(interval);
    };
  }, [scanState]);

  return (
    <div id="scanner-view-root" className="min-h-screen bg-transparent text-stone-900">
      
      {/* Page Header */}
      <div className="border-b border-stone-200 py-8 bg-white/80">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[9px] tracking-[0.25em] text-stone-500 uppercase">
              Module 02 — Anatomical Digitization
            </span>
            <h1 className="font-serif text-3xl font-light text-stone-950 mt-1">
              Body Proportions Analysis
            </h1>
          </div>
          <div className="flex items-center space-x-3 text-xs font-mono text-stone-600">
            <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Local Compute Enabled</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT COLUMN: Camera/Silhouette Viewport */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            <div id="scanner-viewport" className="relative aspect-[4/5] w-full border border-stone-200 bg-stone-950 overflow-hidden flex items-center justify-center select-none shadow-xl">
              
              {/* Silhouette Alignment Underlay */}
              <img 
                id="silhouette-img"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGjXBCQTDF34tfnqAasDaB2w_UjwOAkLTeiq20nA7braJkgF5FzqS8cmJASl710XP_bo9cfAryRa_MFl1Qis3tWVphdP2jCboVpOz-h_myCYhYPdxUVvqFTzx2Kzp1yto2X2opK_gG0b2fMZYph1o-bImRh5jnfbXiIqWT387Gc3UrGdIjqBKop6HTD-c9aAoflCyAcRjuCtSzPy7OYsNwgLHqK-XEUQrDZJaqId5DqxhAsSQHQTzmVmDmDA5O8KtbwR1jaAfpvpFS" 
                alt="Calibration Silhouette" 
                className={`h-[85%] object-contain transition-all duration-[1000ms] select-none ${
                  scanState === 'scanning' ? 'opacity-90 scale-[1.01] brightness-125 saturate-150' : 
                  scanState === 'completed' ? 'opacity-40 filter grayscale' : 'opacity-60 grayscale brightness-75'
                }`}
                referrerPolicy="no-referrer"
              />

              {/* RETICULES & GRIDS */}
              <div className="absolute inset-0 border border-stone-900/40 pointer-events-none" />
              
              {/* Corner guide brackets */}
              <div className="absolute top-6 left-6 h-4 w-4 border-t border-l border-stone-800" />
              <div className="absolute top-6 right-6 h-4 w-4 border-t border-r border-stone-800" />
              <div className="absolute bottom-6 left-6 h-4 w-4 border-b border-l border-stone-800" />
              <div className="absolute bottom-6 right-6 h-4 w-4 border-b border-r border-stone-800" />

              {/* Live telemetry text indicators (Screen 3) */}
              {scanState === 'scanning' && (
                <div className="absolute top-8 left-8 flex items-center space-x-2">
                  <span className="h-2 w-2 rounded-full bg-red-600 animate-ping" />
                  <span className="h-2 w-2 rounded-full bg-red-600 absolute" />
                  <span className="font-mono text-[9px] tracking-widest text-red-500 uppercase font-semibold">
                    Live Viewport Scanning
                  </span>
                </div>
              )}

              {/* Interactive guidelines/boxes over silhouette */}
              {scanState === 'scanning' && (
                <div className="absolute inset-0 pointer-events-none">
                  {/* Shoulder vector line */}
                  <div className="absolute top-[32%] inset-x-[25%] h-[1px] bg-cyan-500/80">
                    <span className="absolute -top-4 left-0 font-mono text-[8px] text-cyan-400">SHOULDER REF</span>
                    <span className="absolute -top-4 right-0 font-mono text-[8px] text-cyan-400">{metrics.shoulderWidth}</span>
                  </div>
                  {/* Waist indentation line */}
                  <div className="absolute top-[48%] inset-x-[32%] h-[1px] bg-cyan-500/60">
                    <span className="absolute -top-4 left-0 font-mono text-[8px] text-cyan-300">WAIST RATIO</span>
                    <span className="absolute -top-4 right-0 font-mono text-[8px] text-cyan-300">{metrics.waistRatio}</span>
                  </div>
                  {/* Hip vector line */}
                  <div className="absolute top-[58%] inset-x-[28%] h-[1px] bg-cyan-500/80">
                    <span className="absolute -top-4 left-0 font-mono text-[8px] text-cyan-400">HIP BOUNDARY</span>
                    <span className="absolute -top-4 right-0 font-mono text-[8px] text-cyan-400">{metrics.hipRatio}</span>
                  </div>
                </div>
              )}

              {/* Scanning laser line */}
              {scanState === 'scanning' && (
                <motion.div 
                  className="absolute left-0 w-full h-[2px] bg-cyan-500 shadow-[0_0_12px_#06b6d4] z-10 pointer-events-none"
                  initial={{ top: '15%' }}
                  animate={{ top: '85%' }}
                  transition={{
                    repeat: Infinity,
                    repeatType: 'reverse',
                    duration: 2.0,
                    ease: 'easeInOut'
                  }}
                />
              )}

              {/* Progress Overlay during Scan */}
              {scanState === 'scanning' && (
                <div className="absolute bottom-8 inset-x-8 bg-black/80 backdrop-blur-md border border-stone-900 px-5 py-4">
                  <div className="flex justify-between items-center text-[10px] font-mono tracking-wider mb-2">
                    <span className="text-stone-400">OPTIMIZING LANDMARKS</span>
                    <span className="text-white font-bold">{Math.floor(progress)}%</span>
                  </div>
                  <div className="w-full bg-stone-900 h-1">
                    <div 
                      className="bg-cyan-500 h-full transition-all duration-100 shadow-[0_0_8px_#06b6d4]" 
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Completed Seal Checkbox */}
              {scanState === 'completed' && (
                <motion.div 
                  className="absolute inset-0 bg-stone-950/80 backdrop-blur-xs flex flex-col items-center justify-center text-center px-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="rounded-full bg-white border border-stone-200 p-5 text-emerald-600 shadow-xl mb-4">
                    <ShieldCheck className="h-10 w-10" />
                  </div>
                  <h3 className="font-serif text-xl font-normal text-white mb-2">Anatomical Scan Completed</h3>
                  <p className="text-stone-300 font-sans text-xs max-w-sm">
                    Your proportions metrics have been compiled locally to secure your private skeletal footprint data index.
                  </p>
                </motion.div>
              )}

            </div>

            {/* Bottom Controls / Viewport description */}
            <div className="flex items-center justify-between bg-white border border-stone-200 p-4 text-xs">
              <div className="flex items-center space-x-3">
                <span className={`h-1.5 w-1.5 rounded-full ${scanState === 'scanning' ? 'bg-red-500 animate-ping' : 'bg-stone-400'}`} />
                <span className="font-mono text-[10px] tracking-wider text-stone-600 uppercase">
                  {scanState === 'scanning' ? 'Active Telemetry Stream' : 'Camera Calibration Feed'}
                </span>
              </div>
              <div className="flex space-x-4 font-mono text-[10px] text-stone-500">
                <span>FPS: 60</span>
                <span>RES: 1080P</span>
                <span>LENS: OPTICAL</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Instructions, Logs or Results Panels */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Main Interactive State Card */}
            <div className="flex-1 border border-stone-200 bg-white p-6 sm:p-8 flex flex-col justify-between gap-8 min-h-[400px] shadow-sm">
              
              <AnimatePresence mode="wait">
                
                {/* IDLE / INSTRUCTIONS STATE (Screen 2) */}
                {scanState === 'idle' && (
                  <motion.div 
                    key="instructions"
                    id="instructions-panel"
                    className="space-y-6 flex-1 flex flex-col justify-between h-full"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="space-y-4">
                      <span className="font-mono text-[9px] tracking-widest text-stone-600 bg-stone-50 border border-stone-200 px-2 py-1 uppercase font-semibold">
                        Skeletal Calibration
                      </span>
                      <h2 className="font-serif text-2xl font-light text-stone-950 leading-snug">
                        Ready to scan your silhouette?
                      </h2>
                      <p className="text-stone-600 font-sans text-xs sm:text-sm leading-relaxed">
                        To compute optimal draping variables, align your posture with the viewport silhouette guide. Ensure:
                      </p>
                      
                      <ul className="space-y-3 pt-2 text-stone-500 text-xs font-sans">
                        <li className="flex items-start space-x-2.5">
                          <span className="text-stone-950 font-mono text-[10px] mt-0.5 font-bold">01/</span>
                          <span className="text-stone-600">Entire frame is visible within the guide boundaries.</span>
                        </li>
                        <li className="flex items-start space-x-2.5">
                          <span className="text-stone-950 font-mono text-[10px] mt-0.5 font-bold">02/</span>
                          <span className="text-stone-600">Positioned approximately 2.5 meters away from lens.</span>
                        </li>
                        <li className="flex items-start space-x-2.5">
                          <span className="text-stone-950 font-mono text-[10px] mt-0.5 font-bold">03/</span>
                          <span className="text-stone-600">Neutral lighting with clean vertical backdrop features.</span>
                        </li>
                      </ul>
                    </div>

                    <button
                      id="btn-start-scan"
                      onClick={handleBeginScan}
                      className="w-full flex items-center justify-center space-x-2.5 bg-stone-950 py-4 text-xs font-semibold tracking-widest text-white uppercase transition-all hover:bg-stone-850 mt-6"
                    >
                      <Play className="h-3 w-3 fill-white text-white" />
                      <span>Begin Capture Analysis</span>
                    </button>
                  </motion.div>
                )}

                {/* SCANNING ACTIVE STATE (Screen 3) */}
                {scanState === 'scanning' && (
                  <motion.div 
                    key="scanning-logs"
                    id="telemetry-panel"
                    className="space-y-5 flex-1 flex flex-col justify-between h-full"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="space-y-4 flex-1 flex flex-col">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-widest text-violet-600 bg-violet-50 border border-violet-150 px-2 py-0.5 uppercase font-semibold">
                          Telemetry Stream
                        </span>
                        <div className="flex items-center space-x-1.5 text-stone-500 font-mono text-[9px] font-semibold">
                          <Server className="h-3 w-3" />
                          <span>Local Core</span>
                        </div>
                      </div>

                      {/* Live flashing telemetry variables */}
                      <div className="grid grid-cols-2 gap-3 bg-stone-50 border border-stone-200 p-3.5 font-mono text-[10px]">
                        <div>
                          <p className="text-stone-500 uppercase text-[8px] font-semibold">Shoulder Width</p>
                          <p className="text-violet-600 font-bold mt-0.5">{metrics.shoulderWidth}</p>
                        </div>
                        <div>
                          <p className="text-stone-500 uppercase text-[8px] font-semibold">Waist Ratio</p>
                          <p className="text-violet-600 font-bold mt-0.5">{metrics.waistRatio}</p>
                        </div>
                        <div>
                          <p className="text-stone-500 uppercase text-[8px] font-semibold">Pelvic Width</p>
                          <p className="text-violet-600 font-bold mt-0.5">{metrics.hipRatio}</p>
                        </div>
                        <div>
                          <p className="text-stone-500 uppercase text-[8px] font-semibold">Capture confidence</p>
                          <p className="text-stone-900 font-bold mt-0.5">{metrics.confidence}</p>
                        </div>
                      </div>

                      {/* Telemetry Console Terminal (Screen 3 logs box) */}
                      <p className="text-stone-600 font-sans text-xs">Live landmark extraction progress logs:</p>
                      <div className="flex-1 bg-stone-950 border border-stone-900 rounded-none p-3 font-mono text-[9px] leading-relaxed text-stone-300 overflow-y-auto max-h-[160px] min-h-[120px] scrollbar-none space-y-1">
                        {logs.map((log) => (
                          <div key={log.id} className="flex items-start space-x-1.5">
                            <span className="text-stone-500 select-none">[{log.timestamp}]</span>
                            <span className={
                              log.type === 'success' ? 'text-emerald-400 font-semibold' :
                              log.type === 'warn' ? 'text-amber-400 font-semibold' : 'text-stone-300'
                            }>
                              {log.message}
                            </span>
                          </div>
                        ))}
                        <div ref={terminalEndRef} />
                      </div>
                    </div>

                    <button
                      id="btn-scanning-disabled"
                      disabled
                      className="w-full flex items-center justify-center space-x-2.5 bg-stone-100 text-stone-400 py-4 text-xs font-semibold tracking-widest uppercase cursor-wait border border-stone-200 mt-4"
                    >
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      <span>Extracting Proportions...</span>
                    </button>
                  </motion.div>
                )}

                {/* COMPLETED RESULTS STATE */}
                {scanState === 'completed' && (
                  <motion.div 
                    key="results"
                    id="results-panel"
                    className="space-y-6 flex-1 flex flex-col justify-between h-full"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 uppercase font-semibold">
                          Landmark Profile Loaded
                        </span>
                        <span className="text-stone-500 font-mono text-[9px] font-semibold">Skeletal Vector A-7</span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-mono text-xs text-stone-500 uppercase tracking-wider font-semibold">Computed Architecture</h3>
                        <h2 className="font-serif text-2xl text-stone-950 font-normal leading-tight">
                          Athletic Inverted Triangle
                        </h2>
                      </div>

                      {/* Precise values */}
                      <div className="border-t border-b border-stone-200 py-3.5 space-y-2.5 font-mono text-xs">
                        <div className="flex justify-between">
                          <span className="text-stone-500 uppercase font-semibold">Sizing Reference</span>
                          <span className="text-stone-950 font-semibold">Silhouette Vector A-7</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-stone-500 uppercase font-semibold">Anatomy Frame Symmetry</span>
                          <span className="text-stone-950 font-semibold">99.4% Balanced</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-stone-500 uppercase font-semibold">Shoulder biacromial</span>
                          <span className="text-stone-950 font-semibold">42.5 cm</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-stone-500 uppercase font-semibold">Waist indentation</span>
                          <span className="text-stone-950 font-semibold">0.72 Index</span>
                        </div>
                      </div>

                      {/* Professional Design Directive */}
                      <div className="bg-violet-50/50 border border-violet-100 p-4 space-y-1">
                        <div className="flex items-center space-x-1.5 text-violet-700 font-mono text-[10px] font-bold uppercase">
                          <Layers className="h-3 w-3" />
                          <span>Drape Directives</span>
                        </div>
                        <p className="text-stone-700 text-xs leading-relaxed font-sans mt-1">
                          Prioritize heavy drapery on shoulders or asymmetrical lines to frame broad architectural biacromials. Balance with tailored trousers or fluid silk Satins in deep rich tones.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 mt-6">
                      <button
                        id="btn-view-collection"
                        onClick={() => setScreen('gallery')}
                        className="w-full flex items-center justify-center space-x-2 bg-stone-950 py-4 text-xs font-semibold tracking-widest text-white uppercase transition-all hover:bg-stone-850"
                      >
                        <span>View Curated Collection</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>

                      <button
                        id="btn-redo-scan"
                        onClick={() => {
                          setScanState('idle');
                          setProgress(0);
                        }}
                        className="w-full flex items-center justify-center space-x-2 border border-stone-200 bg-white py-4 text-xs font-semibold tracking-widest text-stone-700 hover:text-stone-950 transition-all uppercase"
                      >
                        <RefreshCw className="h-3 w-3" />
                        <span>Perform New Scan</span>
                      </button>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </div>

            {/* Security Guardbox */}
            <div className="border border-stone-200 bg-white/80 p-4 flex items-start space-x-3 text-xs shadow-sm">
              <ShieldCheck className="h-5 w-5 text-stone-600 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold text-stone-850 font-mono text-[10px] uppercase tracking-wider">Local Sandbox Compliance</h5>
                <p className="text-stone-500 font-sans mt-1 leading-normal text-[11px]">
                  Computation operates under strict client-side encryption bounds. All biological vertices vector coordinates remain locked locally and are not transmitted.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
