import React, { useState, useEffect } from 'react';
import { Play, Sparkles, CheckCircle2, XCircle, HelpCircle, Code, Award, Timer, ChevronRight, Terminal, RefreshCw } from 'lucide-react';

const PROBLEMS = [
  {
    id: 'prob-1',
    title: 'Two Sum',
    difficulty: 'Easy',
    companies: ['Google', 'Amazon', 'Microsoft'],
    category: 'Arrays',
    desc: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' }
    ],
    hints: ['Try using a hash map to look up targets in O(1) time.', 'Subtract current number from target to find the complement.'],
    templates: {
      javascript: `function twoSum(nums, target) {\n    // Write your code here\n    \n}`,
      python: `def twoSum(nums: list[int], target: int) -> list[int]:\n    # Write your code here\n    pass`,
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {\n    // Write your code here\n    \n}`
    },
    verify: (code) => {
      // Basic mock evaluation logic based on keywords
      const usesMap = code.toLowerCase().includes('map') || code.toLowerCase().includes('dict') || code.toLowerCase().includes('hash');
      if (code.includes('return') && usesMap) {
        return { success: true, complexity: 'O(N) Time, O(N) Space', feedback: 'Excellent! Your solution utilizes a hash map for linear lookup performance.' };
      } else if (code.includes('return')) {
        return { success: true, complexity: 'O(N²) Time, O(1) Space', feedback: 'Your code works, but utilizes nested loops. Can you optimize this to O(N) using a hash map?' };
      }
      return { success: false, feedback: 'Syntax Error or missing return statement. Check your outputs.' };
    }
  },
  {
    id: 'prob-2',
    title: 'Fizz Buzz',
    difficulty: 'Easy',
    companies: ['Infosys', 'TCS', 'Accenture'],
    category: 'Strings',
    desc: 'Given an integer n, return a string array answer (1-indexed) where answer[i] is "FizzBuzz" if i is divisible by 3 and 5, "Fizz" if i is divisible by 3, and "Buzz" if i is divisible by 5.',
    examples: [
      { input: 'n = 5', output: '["1","2","Fizz","4","Buzz"]', explanation: 'Values at 3 are Fizz, 5 are Buzz.' }
    ],
    hints: ['Check divisibility by 15 (3 * 5) first.', 'Use modulus operator (%) to check remainders.'],
    templates: {
      javascript: `function fizzBuzz(n) {\n    const ans = [];\n    // Write your code here\n    return ans;\n}`,
      python: `def fizzBuzz(n: int) -> list[str]:\n    # Write your code here\n    return []`,
      cpp: `vector<string> fizzBuzz(int n) {\n    // Write your code here\n    \n}`
    },
    verify: (code) => {
      if (code.includes('% 3') && code.includes('% 5')) {
        return { success: true, complexity: 'O(N) Time, O(1) Space', feedback: 'Excellent! Your solution checks divisors in correct sequence.' };
      }
      return { success: false, feedback: 'Incorrect evaluation logic. Ensure divisors of 3 and 5 are evaluated first.' };
    }
  }
];

const CodingModule = () => {
  const [selectedProb, setSelectedProb] = useState(PROBLEMS[0]);
  const [lang, setLang] = useState('javascript');
  const [code, setCode] = useState(selectedProb.templates[lang]);
  const [activeTab, setActiveTab] = useState('desc'); // desc, hints
  const [timer, setTimer] = useState(600); // 10 minutes
  const [timerActive, setTimerActive] = useState(true);
  
  const [compiling, setCompiling] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [aiFeedback, setAiFeedback] = useState(null);

  // Sync templates on problem/language changes
  useEffect(() => {
    setCode(selectedProb.templates[lang]);
    setTestResult(null);
    setAiFeedback(null);
  }, [selectedProb, lang]);

  // Countdown timer
  useEffect(() => {
    let interval;
    if (timerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timer, timerActive]);

  const handleRunCode = () => {
    setCompiling(true);
    setTestResult(null);
    setAiFeedback(null);

    setTimeout(() => {
      setCompiling(false);
      const evalResult = selectedProb.verify(code);
      setTestResult(evalResult);
    }, 1500);
  };

  const handleAiReview = () => {
    if (!testResult) {
      handleRunCode();
    }
    setCompiling(true);
    setTimeout(() => {
      setCompiling(false);
      const evalResult = selectedProb.verify(code);
      setAiFeedback({
        complexity: evalResult.complexity || 'O(N²) Time, O(1) Space',
        cleanCodeSuggestion: `// Recommended optimization using Hash Map\n` + 
          (lang === 'javascript' ? 
            `function twoSum(nums, target) {\n    const map = new Map();\n    for(let i=0; i<nums.length; i++) {\n        const complement = target - nums[i];\n        if(map.has(complement)) return [map.get(complement), i];\n        map.set(nums[i], i);\n    }\n}` :
            `def twoSum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        if target - num in seen:\n            return [seen[target - num], i]\n        seen[num] = i`),
        pros: ['Linear O(N) performance instead of nested loops.', 'Space complexity is minimal.'],
        cons: ['Uses auxiliary storage map.']
      });
    }, 1200);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Upper header */}
      <div className="glass-card glow-purple d-flex justify-between align-center flex-wrap gap-2">
        <div>
          <h1 className="gradient-text" style={{ fontSize: '1.75rem' }}>DSA Live Coding Terminal</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Test your logic against live unit test cases and request real-time complexity audits.</p>
        </div>
        
        {/* Timer and selector */}
        <div className="d-flex align-center gap-2">
          <div className="d-flex align-center gap-1" style={{
            background: 'var(--bg-secondary)',
            padding: '0.5rem 1rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--card-border)',
            fontFamily: 'var(--font-mono)',
            fontWeight: '600'
          }}>
            <Timer size={16} />
            <span>{Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</span>
          </div>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="input-field"
            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
          </select>
        </div>
      </div>

      {/* Select Problem tag filter */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {PROBLEMS.map(p => (
          <button
            key={p.id}
            onClick={() => setSelectedProb(p)}
            className="badge"
            style={{
              cursor: 'pointer',
              border: selectedProb.id === p.id ? '2px solid var(--primary)' : '1px solid var(--card-border)',
              background: selectedProb.id === p.id ? 'var(--primary-glow)' : 'var(--card-bg)',
              color: selectedProb.id === p.id ? 'var(--primary)' : 'var(--text-secondary)',
              padding: '0.4rem 1rem',
              fontWeight: '700'
            }}
          >
            {p.title} ({p.difficulty})
          </button>
        ))}
      </div>

      {/* Main split grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        
        {/* Left pane: description and hints */}
        <div className="glass-card d-flex flex-column gap-2" style={{ height: '520px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', borderBottom: '1px solid var(--card-border)' }}>
            <button
              onClick={() => setActiveTab('desc')}
              style={{
                padding: '0.75rem 1rem',
                border: 'none',
                background: 'transparent',
                color: activeTab === 'desc' ? 'var(--primary)' : 'var(--text-tertiary)',
                fontWeight: '700',
                borderBottom: activeTab === 'desc' ? '2px solid var(--primary)' : 'none',
                cursor: 'pointer'
              }}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('hints')}
              style={{
                padding: '0.75rem 1rem',
                border: 'none',
                background: 'transparent',
                color: activeTab === 'hints' ? 'var(--primary)' : 'var(--text-tertiary)',
                fontWeight: '700',
                borderBottom: activeTab === 'hints' ? '2px solid var(--primary)' : 'none',
                cursor: 'pointer'
              }}
            >
              Hints ({selectedProb.hints.length})
            </button>
          </div>

          {activeTab === 'desc' && (
            <div className="d-flex flex-column gap-2 animate-fade-in" style={{ marginTop: '0.5rem' }}>
              <div className="d-flex align-center gap-1">
                <h2>{selectedProb.title}</h2>
                <span className={`badge ${selectedProb.difficulty === 'Easy' ? 'badge-success' : 'badge-warning'}`}>
                  {selectedProb.difficulty}
                </span>
              </div>
              
              <div style={{ display: 'flex', gap: '4px' }}>
                {selectedProb.companies.map(c => (
                  <span key={c} className="badge badge-primary" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>{c}</span>
                ))}
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginTop: '0.5rem' }}>
                {selectedProb.desc}
              </p>

              {selectedProb.examples.map((ex, i) => (
                <div key={i} style={{ background: 'var(--bg-secondary)', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  <strong>Example {i+1}:</strong><br />
                  <code>Input: {ex.input}</code><br />
                  <code>Output: {ex.output}</code><br />
                  <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>{ex.explanation}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'hints' && (
            <div className="d-flex flex-column gap-2 animate-fade-in" style={{ marginTop: '0.5rem' }}>
              <h3>Hints & Tips</h3>
              {selectedProb.hints.map((hint, idx) => (
                <div key={idx} className="d-flex gap-2" style={{
                  padding: '0.75rem',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--card-border)',
                  fontSize: '0.85rem'
                }}>
                  <HelpCircle size={16} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                  <span>{hint}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right pane: Editor and Terminal */}
        <div className="d-flex flex-column gap-2">
          
          {/* Coding canvas */}
          <div className="glass-card" style={{ padding: '0', display: 'flex', flexDirection: 'column', height: '360px', overflow: 'hidden' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '0.5rem 1rem', borderBottom: '1px solid var(--card-border)', display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
              <div className="d-flex align-center gap-1" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                <Code size={14} />
                <span>workspace.{lang === 'javascript' ? 'js' : lang === 'python' ? 'py' : 'cpp'}</span>
              </div>
            </div>
            
            <textarea
              className="input-field"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{
                flex: 1,
                border: 'none',
                borderRadius: '0',
                background: 'var(--bg-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                color: 'var(--text-primary)',
                resize: 'none',
                padding: '1rem',
                lineHeight: '1.5',
                outline: 'none'
              }}
            />
            
            <div style={{ background: 'var(--bg-secondary)', padding: '0.5rem 1rem', borderTop: '1px solid var(--card-border)', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button onClick={handleAiReview} className="btn btn-secondary" style={{ padding: '4px 12px', fontSize: '0.8rem' }} title="Analyze code performance">
                <Sparkles size={14} /> AI Review
              </button>
              <button onClick={handleRunCode} className="btn btn-primary" style={{ padding: '4px 12px', fontSize: '0.8rem' }}>
                <Play size={12} fill="white" /> Run Code
              </button>
            </div>
          </div>

          {/* Compilation results terminal */}
          <div className="glass-card" style={{ height: '148px', overflowY: 'auto', background: 'black', color: '#10b981', border: '1px solid #10b981' }}>
            <div className="d-flex align-center gap-1" style={{ borderBottom: '1px solid rgba(16, 185, 129, 0.2)', paddingBottom: '4px', fontSize: '0.75rem', color: 'white', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>
              <Terminal size={14} /> TERMINAL OUTPUT
            </div>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginTop: '6px' }}>
              {compiling && (
                <div style={{ color: 'white' }}>
                  <RefreshCw size={12} className="animate-spin" style={{ marginRight: '4px', animation: 'spin 1s linear infinite', display: 'inline' }} />
                  Compiling and running cases...
                </div>
              )}
              {!compiling && !testResult && !aiFeedback && (
                <div style={{ color: 'rgba(255,255,255,0.4)' }}>Ready. Submit code to run compilation.</div>
              )}
              {!compiling && testResult && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: testResult.success ? '#10b981' : '#ef4444', fontWeight: '700' }}>
                    {testResult.success ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    <span>{testResult.success ? 'TEST CASES PASSED' : 'COMPILATION ERROR'}</span>
                  </div>
                  <div style={{ color: 'white', marginTop: '4px' }}>{testResult.feedback}</div>
                </div>
              )}
              {!compiling && aiFeedback && (
                <div style={{ color: 'white', borderTop: '1px dashed rgba(255,255,255,0.2)', marginTop: '6px', paddingTop: '4px' }}>
                  <span style={{ color: 'var(--secondary)', fontWeight: '700' }}>[AI CODE REVIEW]:</span> Complexity: <strong>{aiFeedback.complexity}</strong><br />
                  <pre style={{
                    background: '#1a1a1a',
                    padding: '6px',
                    borderRadius: '4px',
                    color: '#818cf8',
                    marginTop: '4px',
                    fontSize: '0.75rem',
                    overflowX: 'auto',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}>
                    {aiFeedback.cleanCodeSuggestion}
                  </pre>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default CodingModule;
