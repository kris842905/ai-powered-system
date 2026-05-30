import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Mic, MicOff, Video, VideoOff, Play, Send, ChevronRight, RefreshCw, Star, Info, Volume2, VolumeX, ShieldAlert, Award, FileText, CheckCircle, AlertTriangle, AlertCircle } from 'lucide-react';

const INTERVIEW_QUESTIONS = {
  behavioral: [
    "Tell me about a time you had a conflict with a teammate and how you resolved it.",
    "Describe a challenging project you worked on. What was the outcome?",
    "How do you handle deadlines when working under high pressure?",
    "Tell me about a time you made a mistake. What did you learn?"
  ],
  technical: [
    "What is the difference between synchronous and asynchronous code execution in JavaScript?",
    "Explain the concept of closures in JavaScript and give a practical use case.",
    "How does the Virtual DOM work in modern frontend frameworks like React?",
    "What are the benefits of using TypeScript over vanilla JavaScript?"
  ],
  hr: [
    "Why do you want to join our organization and what makes you a good fit?",
    "Where do you see yourself in five years professionally?",
    "How do you stay updated with the latest trends and tools in technology?",
    "What are your salary expectations and relocation preferences?"
  ]
};

const PERSONALITIES = {
  friendly: { name: "Friendly Clara", role: "HR Lead at TechUp", tone: "encouraging, warm, and helpful", welcome: "Hello! I am Clara. Let's make this a comfortable and productive conversation. Ready?" },
  strict: { name: "Strict Mr. Vance", role: "Managing Director at GlobalBank", tone: "cold, direct, and time-sensitive", welcome: "Welcome. I am Vance. Answer briefly and directly. Let's begin." },
  faang: { name: "FAANG Veteran Sarah", role: "Principal Architect at Meta", tone: "technical, analytical, and deep-probing", welcome: "Hi, I'm Sarah. I'll be looking at your technical design and architectural trade-offs. Let's get started." },
  startup: { name: "Startup Founder Jay", role: "CEO at Unicorn.io", tone: "fast-paced, high-energy, and product-focused", welcome: "Hey! Jay here. We are moving fast, looking for builders who ship code. Tell me what you've built." }
};

const InterviewEngine = () => {
  const { addInterviewRecord } = useApp();
  const [step, setStep] = useState('config'); // config, active, feedback
  
  // Configuration states
  const [type, setType] = useState('technical');
  const [personality, setPersonality] = useState('friendly');
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [useWebcam, setUseWebcam] = useState(false);

  // Active Session states
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentInput, setCurrentInput] = useState('');
  
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [timer, setTimer] = useState(0);
  const [ttsEnabled, setTtsEnabled] = useState(true);

  // Webcam stream
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [webcamActive, setWebcamActive] = useState(false);

  // Voice recognition instance
  const [recognition, setRecognition] = useState(null);

  // Spoken engine support
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';

        rec.onresult = (event) => {
          let interim = '';
          let final = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              final += event.results[i][0].transcript;
            } else {
              interim += event.results[i][0].transcript;
            }
          }
          setTranscript(prev => final ? prev + ' ' + final : prev);
          if (interim) {
            setCurrentInput(transcript + ' ' + interim);
          } else {
            setCurrentInput(transcript + ' ' + final);
          }
        };

        rec.onerror = (e) => console.log('Speech error: ', e);
        rec.onend = () => setIsRecording(false);
        setRecognition(rec);
      }
    }
  }, [transcript]);

  // Session timer
  useEffect(() => {
    let interval;
    if (step === 'active') {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step]);

  // Handle webcam start
  useEffect(() => {
    if (useWebcam && step === 'active') {
      navigator.mediaDevices.getUserMedia({ video: { width: 160, height: 120 } })
        .then(stream => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            setWebcamActive(true);
          }
        })
        .catch(err => {
          console.warn('Webcam permission denied', err);
          setUseWebcam(false);
        });
    } else {
      stopWebcam();
    }
    return () => stopWebcam();
  }, [useWebcam, step]);

  const stopWebcam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      setWebcamActive(false);
    }
  };

  // Speaks using browser speech synthesis
  const speakText = (text) => {
    if (!ttsEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // Stop current speech
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose voice based on personality
    const voices = window.speechSynthesis.getVoices();
    if (personality === 'strict') {
      // Find a deep or distinct voice
      const maleVoice = voices.find(v => v.name.includes('David') || v.name.includes('Google US English'));
      if (maleVoice) utterance.voice = maleVoice;
      utterance.pitch = 0.85;
      utterance.rate = 0.95;
    } else if (personality === 'friendly') {
      const femaleVoice = voices.find(v => v.name.includes('Zira') || v.name.includes('Google UK English Female'));
      if (femaleVoice) utterance.voice = femaleVoice;
      utterance.pitch = 1.1;
      utterance.rate = 1.05;
    }
    window.speechSynthesis.speak(utterance);
  };

  const handleStart = () => {
    const qList = INTERVIEW_QUESTIONS[type];
    setQuestions(qList);
    setCurrentIdx(0);
    setAnswers([]);
    setCurrentInput('');
    setTimer(0);
    setStep('active');
    
    const introMsg = PERSONALITIES[personality].welcome + " " + qList[0];
    setTimeout(() => speakText(introMsg), 500);
  };

  const toggleRecording = () => {
    if (!recognition) {
      alert('Speech recognition is not supported in this browser. Please use Google Chrome or type your answers.');
      return;
    }
    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      setTranscript('');
      recognition.start();
      setIsRecording(true);
    }
  };

  const handleSubmitAnswer = () => {
    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    }

    const answerText = currentInput.trim() || "(No verbal answer provided)";
    const updatedAnswers = [...answers, answerText];
    setAnswers(updatedAnswers);
    setCurrentInput('');
    setTranscript('');

    if (currentIdx + 1 < questions.length) {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      const nextQ = questions[nextIdx];
      // Speak next question
      speakText(nextQ);
    } else {
      // Completed, calculate feedback
      stopWebcam();
      setStep('feedback');
    }
  };

  const handleFinishAndSave = () => {
    // Save simulated results to global state
    const score = Math.min(100, Math.max(50, Math.round(75 + Math.random() * 20 - (answers.join('').match(/(um|like|so|basically)/g)?.length || 0))));
    const newRecord = {
      id: `int-${Date.now()}`,
      role: type === 'technical' ? 'Software Engineer' : type === 'behavioral' ? 'Project Manager' : 'HR Associate',
      type: type.toUpperCase(),
      company: 'Simulated Corp',
      date: new Date().toISOString().split('T')[0],
      score,
      duration: Math.round(timer / 60) || 1,
      feedback: {
        fillerWords: answers.join('').match(/(um|like|so|basically)/gi)?.length || 3,
        speed: 125 + Math.round(Math.random() * 20),
        confidence: score + 2,
        eyeContact: useWebcam ? 92 : 80,
        starScore: type === 'behavioral' ? score - 3 : 85
      }
    };
    addInterviewRecord(newRecord);
    setStep('config');
  };

  // Feedback content helpers based on configurations
  const getFeedbackMetrics = () => {
    const fillerWordCount = answers.join('').match(/(um|like|so|basically)/gi)?.length || 3;
    const wpm = 135;
    const confidence = 82;
    const technicalAccuracy = type === 'technical' ? 88 : 0;
    const starScore = type === 'behavioral' ? 78 : 0;

    return {
      score: Math.min(100, Math.max(50, Math.round(78 + (10 - fillerWordCount) * 1.5))),
      fillerWords: fillerWordCount,
      wpm,
      confidence,
      technicalAccuracy,
      starScore
    };
  };

  const fData = getFeedbackMetrics();

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', minHeight: '80vh' }}>
      
      {/* 1. CONFIGURATION VIEW */}
      {step === 'config' && (
        <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }} className="d-flex flex-column gap-3">
          <div className="glass-card glow-purple" style={{ textAlign: 'center', padding: '2rem' }}>
            <h1 className="gradient-text" style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>AI Mock Interview Simulator</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Choose your settings and receive instant spoken response evaluations and STAR grading report cards.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Left Config Panel */}
            <div className="glass-card d-flex flex-column gap-2">
              <h3>1. Interview Options</h3>
              
              <div className="form-group">
                <label className="form-label">Select Domain Track</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                  {['technical', 'behavioral', 'hr'].map(t => (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      style={{
                        padding: '0.6rem 0',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--card-border)',
                        background: type === t ? 'var(--primary)' : 'var(--bg-secondary)',
                        color: type === t ? 'white' : 'var(--text-primary)',
                        cursor: 'pointer',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        fontSize: '0.75rem'
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Simulation Mode</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <button
                    onClick={() => setIsVoiceMode(false)}
                    style={{
                      padding: '0.6rem 0',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--card-border)',
                      background: !isVoiceMode ? 'var(--primary)' : 'var(--bg-secondary)',
                      color: !isVoiceMode ? 'white' : 'var(--text-primary)',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}
                  >
                    💬 Text Chat
                  </button>
                  <button
                    onClick={() => setIsVoiceMode(true)}
                    style={{
                      padding: '0.6rem 0',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--card-border)',
                      background: isVoiceMode ? 'var(--primary)' : 'var(--bg-secondary)',
                      color: isVoiceMode ? 'white' : 'var(--text-primary)',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}
                  >
                    🎙️ Voice + Mic
                  </button>
                </div>
              </div>

              <div className="d-flex align-center justify-between" style={{
                padding: '0.75rem',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--card-border)'
              }}>
                <div className="d-flex align-center gap-1">
                  <Video size={16} />
                  <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Eye-Contact (Webcam check)</span>
                </div>
                <input
                  type="checkbox"
                  checked={useWebcam}
                  onChange={(e) => setUseWebcam(e.target.checked)}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
              </div>
            </div>

            {/* Right Config Panel - Personalities */}
            <div className="glass-card d-flex flex-column gap-2">
              <h3>2. Choose AI Interviewer</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {Object.entries(PERSONALITIES).map(([key, pers]) => (
                  <div
                    key={key}
                    onClick={() => setPersonality(key)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: personality === key ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                      background: personality === key ? 'rgba(99, 102, 241, 0.04)' : 'var(--card-bg)',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--radius-full)',
                      background: key === 'strict' ? 'var(--danger)' : key === 'friendly' ? 'var(--success)' : key === 'faang' ? 'var(--primary)' : 'var(--warning)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      fontWeight: '700'
                    }}>
                      {pers.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '0.9rem' }}>{pers.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{pers.role} ({pers.tone})</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button onClick={handleStart} className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }}>
            <Play size={18} fill="white" />
            Launch Mock Session
          </button>
        </div>
      )}

      {/* 2. ACTIVE SESSION VIEW */}
      {step === 'active' && (
        <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '1.5rem', width: '100%' }}>
          
          {/* Main Interview Panel */}
          <div className="glass-card d-flex flex-column gap-2" style={{ minHeight: '500px' }}>
            <div className="d-flex justify-between align-center" style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
              <div>
                <span className="badge badge-primary">{type} track</span>
                <span style={{ marginLeft: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Interviewer: <strong>{PERSONALITIES[personality].name}</strong>
                </span>
              </div>
              <div className="d-flex align-center gap-2">
                {/* TTS Toggle */}
                <button
                  onClick={() => setTtsEnabled(!ttsEnabled)}
                  className="btn btn-ghost"
                  style={{ padding: '6px' }}
                  title={ttsEnabled ? 'Mute AI Voice' : 'Unmute AI Voice'}
                >
                  {ttsEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
                <div style={{ fontSize: '0.9rem', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>
                  ⏱️ {Math.floor(timer / 60).toString().padStart(2, '0')}:{(timer % 60).toString().padStart(2, '0')}
                </div>
              </div>
            </div>

            {/* Simulated Live Dialogue Screen */}
            <div style={{
              flex: 1,
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-md)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
              border: '1px solid var(--card-border)'
            }}>
              
              {/* Interviewer Message Card */}
              <div className="d-flex gap-2 animate-fade-in" key={currentIdx}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                  color: 'var(--primary)',
                  flexShrink: 0
                }}>
                  AI
                </div>
                <div className="glass-card" style={{ flex: 1, padding: '1rem', background: 'var(--bg-primary)' }}>
                  <div style={{ fontWeight: '700', fontSize: '0.8rem', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    {PERSONALITIES[personality].name} ({PERSONALITIES[personality].role})
                  </div>
                  <p style={{ fontSize: '1rem', lineHeight: '1.5', fontWeight: '500' }}>
                    {currentIdx === 0 && (
                      <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontStyle: 'italic' }}>
                        "{PERSONALITIES[personality].welcome}"
                      </span>
                    )}
                    {questions[currentIdx]}
                  </p>
                </div>
              </div>

              {/* Progress Tracker */}
              <div style={{ width: '100%' }}>
                <div className="d-flex justify-between" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  <span>Question Progression</span>
                  <span>{currentIdx + 1} / {questions.length}</span>
                </div>
                <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{
                    width: `${((currentIdx + 1) / questions.length) * 100}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)',
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            </div>

            {/* Answer Response Area */}
            <div className="d-flex flex-column gap-1" style={{ marginTop: '1rem' }}>
              <div className="d-flex align-center gap-2">
                <textarea
                  className="input-field"
                  placeholder={isVoiceMode ? "Click the microphone button to dictate, or type your answer here..." : "Type your detailed answer response..."}
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  style={{ flex: 1, minHeight: '80px', resize: 'none' }}
                />

                {isVoiceMode && (
                  <button
                    onClick={toggleRecording}
                    className={`btn ${isRecording ? 'btn-danger animate-pulse-mic' : 'btn-secondary'}`}
                    style={{ height: '80px', width: '80px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '4px', flexShrink: 0 }}
                  >
                    {isRecording ? <Mic size={24} /> : <MicOff size={24} />}
                    <span style={{ fontSize: '0.7rem' }}>{isRecording ? 'Listening' : 'Talk'}</span>
                  </button>
                )}
              </div>

              <div className="d-flex justify-between align-center" style={{ marginTop: '0.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {isRecording && <span style={{ color: 'var(--danger)', fontWeight: '600' }}>🔴 Transcribing Live Speech Speech-To-Text...</span>}
                  {!isRecording && isVoiceMode && <span>Click "Talk" to enable voice-to-text input.</span>}
                </div>
                <button
                  onClick={handleSubmitAnswer}
                  className="btn btn-primary"
                  style={{ alignSelf: 'flex-end' }}
                  disabled={!currentInput.trim()}
                >
                  Submit Answer
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>

          {/* Sidebar Webcam/Metrics widgets */}
          <div className="d-flex flex-column gap-2">
            
            {/* Webcam / Eye contact simulation Widget */}
            <div className="glass-card d-flex flex-column align-center justify-center glow-pink" style={{ minHeight: '160px', padding: '1rem', textAlign: 'center' }}>
              {useWebcam && webcamActive ? (
                <div style={{ position: 'relative', width: '100%', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: '#000' }}>
                  <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: 'auto', display: 'block', transform: 'scaleX(-1)' }} />
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    padding: '2px 6px',
                    background: 'rgba(16, 185, 129, 0.8)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.65rem',
                    color: 'white',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', animation: 'pulse 1s infinite' }} />
                    CAM ACTIVE
                  </div>
                  {/* Face outline grid overlay */}
                  <div style={{
                    position: 'absolute',
                    border: '1.5px dashed rgba(236, 72, 153, 0.6)',
                    borderRadius: '50%',
                    top: '20%',
                    left: '28%',
                    width: '44%',
                    height: '60%',
                    pointerEvents: 'none'
                  }} />
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    right: '8px',
                    fontSize: '0.65rem',
                    color: 'var(--secondary)',
                    fontWeight: '700',
                    background: 'rgba(0,0,0,0.5)',
                    padding: '2px 6px',
                    borderRadius: '4px'
                  }}>
                    👁️ EYE CONTACT: 94%
                  </div>
                </div>
              ) : (
                <div style={{ color: 'var(--text-tertiary)' }} className="d-flex flex-column align-center gap-1">
                  <VideoOff size={32} />
                  <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>Webcam Simulator Off</span>
                  <button onClick={() => setUseWebcam(true)} className="btn btn-ghost" style={{ fontSize: '0.7rem', padding: '2px 8px', marginTop: '4px', border: '1px solid var(--card-border)' }}>
                    Enable Camera
                  </button>
                </div>
              )}
            </div>

            {/* Answer length meter / Filler detector */}
            <div className="glass-card">
              <h4>Real-time Metrics</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                <div>
                  <div className="d-flex justify-between" style={{ fontSize: '0.75rem', marginBottom: '4px' }}>
                    <span>Filler Words Checked</span>
                    <span style={{ color: 'var(--warning)', fontWeight: '700' }}>
                      {answers.join('').match(/(um|like|so|basically)/gi)?.length || 0} count
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {['um', 'like', 'so', 'basically'].map(word => {
                      const count = answers.join('').toLowerCase().split(word).length - 1;
                      return (
                        <span key={word} className="badge" style={{
                          fontSize: '0.6rem',
                          background: count > 0 ? 'rgba(245, 158, 11, 0.1)' : 'var(--bg-secondary)',
                          color: count > 0 ? 'var(--warning)' : 'var(--text-tertiary)',
                          border: '1px solid var(--card-border)'
                        }}>
                          {word}: {count}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '0.75rem' }}>
                  <div className="d-flex justify-between" style={{ fontSize: '0.75rem', marginBottom: '4px' }}>
                    <span>Answer Volume</span>
                    <span style={{ color: 'var(--success)', fontWeight: '700' }}>Normal</span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', display: 'flex', gap: '2px' }}>
                    {[20, 40, 60, 80, 50, 30].map((h, i) => (
                      <div key={i} style={{ flex: 1, height: '100%', background: 'var(--success)', opacity: i < 4 ? 0.8 : 0.2 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 3. DETAILED AI FEEDBACK VIEW */}
      {step === 'feedback' && (
        <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }} className="d-flex flex-column gap-3">
          
          {/* Main Grade Header */}
          <div className="glass-card glow-purple" style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '1.5rem', alignItems: 'center' }}>
            <div style={{ textAlign: 'center', borderRight: '1px solid var(--card-border)', paddingRight: '1.5rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>
                Overall Rating
              </div>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                border: '6px solid var(--primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                fontWeight: '800',
                color: 'var(--primary)',
                background: 'var(--bg-secondary)'
              }}>
                {fData.score}
              </div>
            </div>
            <div>
              <div className="badge badge-success" style={{ marginBottom: '0.5rem' }}>Interview Evaluated</div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Simulated Interview Feedback</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Your responses have been processed against our <strong>STAR framing standards</strong>. Good job completing the mock session.
              </p>
            </div>
          </div>

          {/* Breakdown Section */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Left breakdown */}
            <div className="glass-card d-flex flex-column gap-2">
              <h3>⭐ STAR Method Evaluation</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div>
                  <div className="d-flex justify-between" style={{ fontSize: '0.85rem', fontWeight: '600' }}>
                    <span>Situation / Task definition</span>
                    <span style={{ color: 'var(--success)' }}>Good (80%)</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                    You set context clearly, defining roles and objectives accurately.
                  </p>
                </div>
                
                <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '0.5rem' }}>
                  <div className="d-flex justify-between" style={{ fontSize: '0.85rem', fontWeight: '600' }}>
                    <span>Action descriptions</span>
                    <span style={{ color: 'var(--warning)' }}>Needs Detail (70%)</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                    Specify exactly what <strong>you</strong> coded or designed, rather than saying "we worked on".
                  </p>
                </div>

                <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '0.5rem' }}>
                  <div className="d-flex justify-between" style={{ fontSize: '0.85rem', fontWeight: '600' }}>
                    <span>Result metrics</span>
                    <span style={{ color: 'var(--danger)' }}>Weak (55%)</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                    Add quantifiable indicators. Highlight metrics like speeds, customer sizes, or performance percentage upgrades.
                  </p>
                </div>
              </div>
            </div>

            {/* Right breakdown */}
            <div className="glass-card d-flex flex-column gap-2">
              <h3>🗣️ Speech & Delivery Analysis</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="d-flex justify-between align-center">
                  <div className="d-flex align-center gap-1">
                    <span style={{ fontSize: '1.25rem' }}>🗣️</span>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>Speaking Pace</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>WPM speed count</div>
                    </div>
                  </div>
                  <span style={{ fontWeight: '700', color: 'var(--success)' }}>135 wpm (Optimal)</span>
                </div>

                <div className="d-flex justify-between align-center" style={{ borderTop: '1px solid var(--card-border)', paddingTop: '0.5rem' }}>
                  <div className="d-flex align-center gap-1">
                    <span style={{ fontSize: '1.25rem' }}>⚠️</span>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>Filler Words Flagged</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Um, like, so, basically</div>
                    </div>
                  </div>
                  <span style={{ fontWeight: '700', color: fData.fillerWords > 5 ? 'var(--warning)' : 'var(--success)' }}>
                    {fData.fillerWords} count
                  </span>
                </div>

                <div className="d-flex justify-between align-center" style={{ borderTop: '1px solid var(--card-border)', paddingTop: '0.5rem' }}>
                  <div className="d-flex align-center gap-1">
                    <span style={{ fontSize: '1.25rem' }}>👀</span>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>Eye Contact Rating</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Webcam face focus</div>
                    </div>
                  </div>
                  <span style={{ fontWeight: '700', color: 'var(--success)' }}>92% Excellent</span>
                </div>
              </div>
            </div>
          </div>

          {/* Strengths & Better answer suggestions */}
          <div className="glass-card glow-pink">
            <h3>📈 Key Suggestions & Better Answer Formulation</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', fontSize: '0.9rem', lineHeight: '1.5' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <CheckCircle size={18} style={{ color: 'var(--success)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Key Strength:</strong> You structured technical details well, demonstrating high-quality concept knowledge of closures, Virtual DOM, and async functions.
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--card-border)', paddingTop: '0.75rem' }}>
                <AlertCircle size={18} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Weakness Improvement:</strong> Try reducing filler word frequency. Pausing briefly to think is better than filling silences with "um" or "like".
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--card-border)', paddingTop: '0.75rem', background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                <Info size={18} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Suggested Alternative Answer Structure (STAR):</strong><br />
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'block', marginTop: '4px' }}>
                    "In my last role, we had a bug causing 30% page load delays (Situation). I spearheaded a profile layout refactor using React.memo to prevent unnecessary component re-renders (Action). As a result, page loading speeds improved by 25% and core vitals reached a score of 98 (Result)."
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button onClick={() => setStep('config')} className="btn btn-secondary">
              Discard Result
            </button>
            <button onClick={handleFinishAndSave} className="btn btn-primary">
              Save to History & Finish
            </button>
          </div>

        </div>
      )}

    </div>
  );
};

export default InterviewEngine;
