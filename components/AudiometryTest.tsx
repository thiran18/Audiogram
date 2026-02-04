
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Frequency, TestResult, AudiogramData, Ear, Masking } from '../types';
import { Volume2, ChevronRight, X, Info, CheckCircle2, VolumeX, Ghost, Zap, ArrowRight, Activity } from 'lucide-react';

interface AudiometryTestProps {
  onComplete: (data: AudiogramData) => void;
  onCancel: () => void;
}

const FREQUENCIES: Frequency[] = [250, 500, 1000, 2000, 4000, 8000];
{/*const INITIAL_DB = 40;
const DB_STEP = 5;
*/}

const MIN_DB = -10;
const MAX_DB = 95;   // Represents 90+ dB
const DB_STEP = 5;

// Define the standard test sequence
const TEST_STEPS: { ear: Ear; masking: Masking }[] = [
  { ear: 'right', masking: 'unmasked' },
  { ear: 'left', masking: 'unmasked' },
  { ear: 'right', masking: 'masked' },
  { ear: 'left', masking: 'masked' }
];

export const AudiometryTest: React.FC<AudiometryTestProps> = ({ onComplete, onCancel }) => {
  const [patientName, setPatientName] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentFreqIndex, setCurrentFreqIndex] = useState(0);
  const [currentDb, setCurrentDb] = useState(MIN_DB);
  const [results, setResults] = useState<TestResult[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTransition, setShowTransition] = useState(false);

  const currentStep = TEST_STEPS[currentStepIndex];

  // Audio Context Ref
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const pannerRef = useRef<StereoPannerNode | null>(null);

  const initAudio = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  }, []);

  const playTone = (freq: number, db: number) => {
    initAudio();
    if (!audioCtxRef.current) return;

    stopTone();

    const gainValue = Math.pow(10, (db - 90) / 20);
    const osc = audioCtxRef.current.createOscillator();
    const gain = audioCtxRef.current.createGain();
    const panner = audioCtxRef.current.createStereoPanner();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);
    
    // Set Pan based on current ear in sequence
    panner.pan.setValueAtTime(currentStep.ear === 'left' ? -1 : 1, audioCtxRef.current.currentTime);

    gain.gain.setValueAtTime(0, audioCtxRef.current.currentTime);
    gain.gain.linearRampToValueAtTime(gainValue, audioCtxRef.current.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(panner);
    panner.connect(audioCtxRef.current.destination);

    osc.start();
    
    oscillatorRef.current = osc;
    gainNodeRef.current = gain;
    pannerRef.current = panner;
    setIsPlaying(true);
  };

  const stopTone = () => {
    if (oscillatorRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      gainNodeRef.current?.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      oscillatorRef.current.stop(now + 0.1);
      oscillatorRef.current = null;
      gainNodeRef.current = null;
      pannerRef.current = null;
    }
    setIsPlaying(false);
  };

  const nextPart = () => {
    if (currentStepIndex < TEST_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      setCurrentFreqIndex(0);
      setCurrentDb(MIN_DB);
      setShowTransition(false);
    } else {
      handleFinalize();
    }
  };

  const handleHeard = () => {
    stopTone();
    const newResult: TestResult = { 
      frequency: FREQUENCIES[currentFreqIndex], 
      decibel: currentDb,
      ear: currentStep.ear,
      masking: currentStep.masking
    };
    
    setResults(prev => {
      const filtered = prev.filter(r => 
        !(r.frequency === newResult.frequency && r.ear === newResult.ear && r.masking === newResult.masking)
      );
      return [...filtered, newResult];
    });

    if (currentFreqIndex < FREQUENCIES.length - 1) {
      // Move to next frequency in same ear/masking
      setCurrentFreqIndex(currentFreqIndex + 1);
      setCurrentDb(MIN_DB);
    } else {
      // Finished all frequencies for this combo
      if (currentStepIndex < TEST_STEPS.length - 1) {
        setShowTransition(true);
      } else {
        // Entire sequence complete
        handleFinalize();
      }
    }
  };

  const handleNotHeard = () => {
    stopTone();
    {/*}
    if (currentDb < 110) {
      setCurrentDb(currentDb + DB_STEP);
    }*/}
    if (currentDb < MAX_DB) {
      setCurrentDb(prev => Math.min(prev + DB_STEP, MAX_DB));
    }

  };

  const startTesting = () => {
    if (patientName.trim()) {
      setHasStarted(true);
      initAudio();
    } else {
      alert("Please enter patient name");
    }
  };

  const handleFinalize = () => {
    onComplete({
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      patientName: patientName || 'Anonymous Patient',
      results: results
    });
  };

  useEffect(() => {
    return () => stopTone();
  }, []);

  if (!hasStarted) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-blue-600 p-8 text-white text-center">
            <h2 className="text-2xl font-bold">Automated Clinical Audiometry</h2>
            <p className="opacity-90 mt-2">Structured Right/Left & Masking Sequence</p>
          </div>
          <div className="p-8 space-y-6">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700 ml-1">Patient Identification</label>
              <input
                type="text"
                placeholder="Full Name / ID"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
              />
            </div>
            
            <div className="bg-blue-50 p-5 rounded-2xl flex items-start space-x-3 text-sm text-blue-800 border border-blue-100">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div className="space-y-2">
                <p className="font-bold">Automated Sequence Plan:</p>
                <ol className="list-decimal list-inside space-y-1 opacity-80 font-medium">
                  <li>Right Ear (Unmasked)</li>
                  <li>Left Ear (Unmasked)</li>
                  <li>Right Ear (Masked)</li>
                  <li>Left Ear (Masked)</li>
                </ol>
              </div>
            </div>

            <button
              onClick={startTesting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 flex items-center justify-center space-x-2 transition-all"
            >
              <span>Begin Structured Test</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={onCancel} className="w-full py-2 text-slate-400 hover:text-slate-600 text-sm font-medium">Cancel and return</button>
          </div>
        </div>
      </div>
    );
  }

  // Transition between test phases
  if (showTransition) {
    const nextPhase = TEST_STEPS[currentStepIndex + 1];
    return (
      <div className="max-w-xl mx-auto py-12">
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 text-center space-y-8 border border-slate-100">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900">Phase Complete</h2>
            <p className="text-slate-500 font-medium italic">"{currentStep.ear.toUpperCase()} Ear ({currentStep.masking})" results recorded.</p>
          </div>
          
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-left">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Up Next</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-black text-slate-900 capitalize">{nextPhase.ear} Ear</p>
                <p className="text-sm font-bold text-blue-600 uppercase tracking-tighter">{nextPhase.masking} Testing</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <Activity className="w-6 h-6 text-slate-400" />
              </div>
            </div>
          </div>

          <button
            onClick={nextPart}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center space-x-2"
          >
            <span>Start Next Phase</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4 px-4">
      {/* Test Progress Bar */}
      <div className="flex items-center space-x-1 px-1">
        {TEST_STEPS.map((step, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${idx === currentStepIndex ? 'bg-blue-600' : idx < currentStepIndex ? 'bg-emerald-400' : 'bg-slate-200'}`} 
          />
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl p-8 sm:p-12 text-center relative border border-slate-50">
        <div className="flex justify-between items-center mb-10">
          {/*<button onClick={onCancel} className="p-2 text-slate-300 hover:text-red-500 transition-colors"><X className="w-6 h-6" /></button>*/}
          <button onClick={onCancel} aria-label="Cancel audiometry test" title="Cancel test" className="p-2 text-slate-300 hover:text-red-500 transition-colors"><X className="w-6 h-6" /></button>

          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Testing Phase</span>
            <div className="flex items-center space-x-2">
                <span className={`text-xs font-black px-3 py-1 rounded-full ${currentStep.ear === 'right' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'} uppercase`}>
                  {currentStep.ear} Ear
                </span>
                <span className="text-xs font-black px-3 py-1 rounded-full bg-slate-900 text-white uppercase tracking-tighter">
                  {currentStep.masking}
                </span>
            </div>
          </div>
          <button onClick={handleFinalize} className="bg-slate-100 text-slate-500 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors">
            Early Finish
          </button>
        </div>

        <div className="mb-10">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Target Frequency</h2>
          <div className="text-6xl font-black text-slate-900 tracking-tighter">
            {FREQUENCIES[currentFreqIndex]} <span className="text-2xl font-normal text-slate-300 -ml-2">Hz</span>
          </div>
          <div className="flex justify-center mt-6 space-x-2 overflow-x-auto no-scrollbar">
            {FREQUENCIES.map((f, i) => (
              <div 
                key={f}
                className={`h-2 w-10 rounded-full transition-all duration-300 ${i === currentFreqIndex ? 'bg-slate-900' : i < currentFreqIndex ? 'bg-emerald-400' : 'bg-slate-100'}`}
              />
            ))}
          </div>
        </div>

        <div className="py-8 flex flex-col items-center relative">
          <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${isPlaying ? (currentStep.ear === 'right' ? 'bg-red-500' : 'bg-blue-500') + ' scale-110 shadow-2xl' : 'bg-slate-50'}`}>
            {isPlaying ? (
              <Volume2 className="w-14 h-14 text-white animate-pulse" />
            ) : (
              <VolumeX className="w-14 h-14 text-slate-200" />
            )}
          </div>
          
          <button
            onMouseDown={() => playTone(FREQUENCIES[currentFreqIndex], currentDb)}
            onMouseUp={stopTone}
            onMouseLeave={stopTone}
            onTouchStart={() => playTone(FREQUENCIES[currentFreqIndex], currentDb)}
            onTouchEnd={stopTone}
            className={`mt-12 px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs transition-all shadow-xl active:scale-95 select-none ${isPlaying ? 'bg-red-50 text-red-600' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
          >
            {isPlaying ? 'Releasing TONE' : 'Hold to PLAY TONE'}
          </button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6">
          <button
            onClick={handleNotHeard}
            className="group p-6 border-2 border-slate-100 rounded-3xl hover:bg-red-50 hover:border-red-100 transition-all flex flex-col items-center"
          >
            <Ghost className="w-8 h-8 mb-3 text-slate-200 group-hover:text-red-400 transition-colors" />
            <span className="font-black text-slate-800 uppercase tracking-tighter">Not Detected</span>
            {/*<span className="text-[10px] font-bold text-slate-400 mt-1">Increases to {currentDb + DB_STEP}dB</span>*/}
            <span className="text-[10px] font-bold text-slate-400 mt-1">Increases to {Math.min(currentDb + DB_STEP, MAX_DB)} dB</span>

          </button>
          <button
            onClick={handleHeard}
            className={`group p-6 border-2 border-slate-100 rounded-3xl hover:bg-emerald-50 hover:border-emerald-100 transition-all flex flex-col items-center`}
          >
            <Zap className={`w-8 h-8 mb-3 text-slate-200 group-hover:text-emerald-500 transition-colors`} />
            <span className="font-black text-slate-800 uppercase tracking-tighter">Threshold Confirmed</span>
            <span className="text-[10px] font-bold text-slate-400 mt-1">Recorded at {currentDb}dB</span>
          </button>
        </div>

        <div className="mt-10 flex items-center justify-center space-x-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">
          <span>{results.length} PLOTS RECORDED</span>
          <span className="w-1 h-1 bg-slate-200 rounded-full" />
          <span>{currentStepIndex + 1} OF 4 PHASES</span>
        </div>
      </div>
    </div>
  );
};
