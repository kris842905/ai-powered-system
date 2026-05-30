import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, MapPin, Target, Calendar, ArrowRight, CheckCircle2, ChevronRight, Plus, RefreshCw, Award } from 'lucide-react';

const LearningEngine = () => {
  const { roadmap, setRoadmap, user } = useApp();
  
  // Custom Planner States
  const [role, setRole] = useState('Fullstack Developer');
  const [company, setCompany] = useState('Amazon');
  const [generating, setGenerating] = useState(false);

  // Spaced revision mock schedule
  const [revisionCards, setRevisionCards] = useState([
    { id: 'rev-1', topic: 'Closures in JS', due: 'Due today', interval: '3 days since last practice', difficulty: 'Medium' },
    { id: 'rev-2', topic: 'STAR Conflict Answer', due: 'Due in 2 days', interval: '7 days since last practice', difficulty: 'Easy' },
    { id: 'rev-3', topic: 'System Design: Load Balancers', due: 'Due in 4 days', interval: '14 days since last practice', difficulty: 'Hard' }
  ]);

  // Weak Topics checklist
  const [weakTopics, setWeakTopics] = useState([
    { topic: 'Complexity Optimization (DSA)', level: 'Urgent', action: 'Solve Two Sum in O(N)' },
    { topic: 'STAR Results quantification', level: 'Moderate', action: 'Refine resume metrics' },
    { topic: 'Speaking flow & fillers removal', level: 'Urgent', action: 'Practice Strict Mock Session' }
  ]);

  const handleGenerateRoadmap = (e) => {
    e.preventDefault();
    setGenerating(true);

    setTimeout(() => {
      setGenerating(false);
      // Replace roadmap with customized steps
      setRoadmap([
        { id: `rm-${Date.now()}-1`, topic: `${company} Prep: Architecture Check`, status: 'in-progress', category: 'Technical', questionsSolved: 1 },
        { id: `rm-${Date.now()}-2`, topic: `${role} Skills: React 19 Vitals`, status: 'in-progress', category: 'Coding', questionsSolved: 3 },
        { id: `rm-${Date.now()}-3`, topic: 'Database Normalization vs NoSQL', status: 'pending', category: 'Technical', questionsSolved: 0 },
        { id: `rm-${Date.now()}-4`, topic: 'Behavioral Leadership Principle checklist', status: 'pending', category: 'Behavioral', questionsSolved: 0 }
      ]);
      alert(`Successfully generated a custom study planner for ${role} role at ${company}!`);
    }, 1200);
  };

  const handleCompleteRoadmapItem = (id) => {
    setRoadmap(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'completed' ? 'in-progress' : item.status === 'in-progress' ? 'pending' : 'completed';
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Upper header */}
      <div className="glass-card glow-blue">
        <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>AI Learning Engine</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Develop a career track, revise topics, check performance gaps, and practice with structured spaced revisions.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '1.5rem' }}>
        
        {/* Left side: Career Roadmap & Study Generator */}
        <div className="d-flex flex-column gap-2">
          
          {/* Custom Roadmap Generator */}
          <div className="glass-card glow-purple">
            <h3>Generate Custom Target Roadmap</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>Enter target role and company parameters to construct an optimized preparation curriculum.</p>
            
            <form onSubmit={handleGenerateRoadmap} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'flex-end' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Target Role</label>
                <input
                  className="input-field"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Frontend Engineer"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Target Company</label>
                <input
                  className="input-field"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Google"
                  required
                />
              </div>

              <button className="btn btn-primary" type="submit" disabled={generating} style={{ height: '42px' }}>
                {generating ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Build Roadmap
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Interactive roadmap checkpoints */}
          <div className="glass-card">
            <h3>Interlinked Roadmap Checkpoints</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1.25rem' }}>Click items to toggle completion states</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
              {roadmap.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => handleCompleteRoadmapItem(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    background: item.status === 'completed' ? 'rgba(16, 185, 129, 0.02)' : 'var(--bg-secondary)',
                    border: item.status === 'completed' ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--card-border)',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <div className="d-flex align-center gap-2">
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: item.status === 'completed' ? 'var(--success)' : item.status === 'in-progress' ? 'var(--primary)' : 'var(--bg-tertiary)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.8rem',
                      fontWeight: '700'
                    }}>
                      {idx + 1}
                    </div>
                    <div>
                      <div style={{
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        textDecoration: item.status === 'completed' ? 'line-through' : 'none',
                        color: item.status === 'completed' ? 'var(--text-tertiary)' : 'var(--text-primary)'
                      }}>
                        {item.topic}
                      </div>
                      <span className="badge badge-primary" style={{ fontSize: '0.6rem', padding: '1px 6px', marginTop: '4px' }}>
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <span className={`badge ${item.status === 'completed' ? 'badge-success' : item.status === 'in-progress' ? 'badge-primary' : 'badge-danger'}`} style={{ fontSize: '0.65rem' }}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right side: Weak Topic Detector and Spaced revision cards */}
        <div className="d-flex flex-column gap-2">
          
          {/* Weak topic detector based on Mock reports */}
          <div className="glass-card">
            <h3>⚠️ Weakness Detector</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>Extracted automatically from your scoring logs</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {weakTopics.map((wt, i) => (
                <div key={i} style={{
                  padding: '0.75rem',
                  border: '1px solid var(--card-border)',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-sm)'
                }}>
                  <div className="d-flex justify-between" style={{ marginBottom: '2px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>{wt.topic}</span>
                    <span className={`badge ${wt.level === 'Urgent' ? 'badge-danger' : 'badge-warning'}`} style={{ fontSize: '0.55rem', padding: '1px 6px' }}>
                      {wt.level}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    💡 Action Item: <u>{wt.action}</u>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spaced revision cards */}
          <div className="glass-card glow-pink">
            <h3>🔄 Spaced Revision scheduler</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>Re-practice questions before forgetting curves kick in</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {revisionCards.map(card => (
                <div key={card.id} style={{
                  padding: '0.75rem 1rem',
                  background: 'var(--card-bg)',
                  border: '1px solid var(--card-border)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  justifyContent: 'between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>{card.topic}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                      {card.interval}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="badge badge-secondary" style={{ fontSize: '0.6rem' }}>{card.due}</span>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      {card.difficulty}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default LearningEngine;
