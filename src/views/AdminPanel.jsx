import React, { useState } from 'react';
import { Shield, Users, Database, Settings, HelpCircle, ToggleLeft, ToggleRight, Plus, Trash2, Edit2 } from 'lucide-react';

const AdminPanel = () => {
  // Global config settings
  const [adaptiveDiff, setAdaptiveDiff] = useState(true);
  const [ttsEngine, setTtsEngine] = useState(true);
  const [rateLimit, setRateLimit] = useState('100 / day');

  // Users registry mock database
  const [users, setUsers] = useState([
    { id: 'usr-1', name: 'Krishna Sahu', email: 'student.demo@prep.ai', role: 'Student', plan: 'Premium Pro', registered: '2026-05-01' },
    { id: 'usr-2', name: 'Clara Oswald', email: 'mentor.clara@prep.ai', role: 'Mentor', plan: 'Enterprise', registered: '2026-04-12' },
    { id: 'usr-3', name: 'Admin Master', email: 'admin.admin@prep.ai', role: 'Admin', plan: 'Staff Master', registered: '2026-01-10' }
  ]);

  // Question database controller
  const [dbQuestions, setDbQuestions] = useState([
    { id: 'q-1', title: 'Explain closures in JS', track: 'Technical', difficulty: 'Easy' },
    { id: 'q-2', title: 'Valid Parentheses challenge', track: 'Coding', difficulty: 'Medium' },
    { id: 'q-3', title: 'Tell me about a conflict', track: 'Behavioral', difficulty: 'Easy' }
  ]);

  const [newQTitle, setNewQTitle] = useState('');
  const [newQTrack, setNewQTrack] = useState('Technical');
  const [newQDiff, setNewQDiff] = useState('Easy');

  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (!newQTitle.trim()) return;

    const newQ = {
      id: `q-${Date.now()}`,
      title: newQTitle,
      track: newQTrack,
      difficulty: newQDiff
    };
    setDbQuestions([...dbQuestions, newQ]);
    setNewQTitle('');
    alert(`Successfully added question "${newQTitle}" to the interview question pool database.`);
  };

  const handleDeleteQuestion = (id) => {
    setDbQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleRoleChange = (id, currentRole) => {
    const nextRole = currentRole === 'Student' ? 'Mentor' : currentRole === 'Mentor' ? 'Admin' : 'Student';
    setUsers(prev => prev.map(u => u.id === id ? { ...u, role: nextRole } : u));
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Upper header */}
      <div className="glass-card glow-purple d-flex justify-between align-center flex-wrap gap-2">
        <div className="d-flex align-center gap-1">
          <Shield style={{ color: 'var(--primary)' }} />
          <div>
            <h1 className="gradient-text" style={{ fontSize: '1.75rem' }}>Platform Administrator Portal</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Manage registered profiles, adjust global adaptive settings, and control the question database.</p>
          </div>
        </div>
      </div>

      {/* Global telemetry statistics */}
      <div className="grid-4">
        <div className="glass-card">
          <div style={{ color: 'var(--primary)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>Active Users Online</div>
          <h2 style={{ fontSize: '2rem' }}>142 slots</h2>
          <div style={{ fontSize: '0.7rem', color: 'var(--success)' }}>Uptime: 99.98%</div>
        </div>
        <div className="glass-card">
          <div style={{ color: 'var(--secondary)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>Interviews Conducted Today</div>
          <h2 style={{ fontSize: '2rem' }}>849 sessions</h2>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Avg duration: 18.2m</div>
        </div>
        <div className="glass-card">
          <div style={{ color: 'var(--success)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>Premium Conversions</div>
          <h2 style={{ fontSize: '2rem' }}>42.8% rate</h2>
          <div style={{ fontSize: '0.7rem', color: 'var(--primary)' }}>Target target: 35%</div>
        </div>
        <div className="glass-card">
          <div style={{ color: 'var(--warning)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>AI Speech synthesis api load</div>
          <h2 style={{ fontSize: '2rem' }}>Normal load</h2>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>Latency: 12ms</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '1.5rem' }}>
        
        {/* Left Side: Users list and Global Configs */}
        <div className="d-flex flex-column gap-2">
          
          {/* User management controller */}
          <div className="glass-card">
            <h3>Registered User Management</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>Assign roles and manage subscription levels</p>
            
            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role Privilege</th>
                    <th>License Plan</th>
                    <th>Date Registered</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>
                        <div style={{ fontWeight: '600' }}>{u.name}</div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{u.email}</span>
                      </td>
                      <td>
                        <span className={`badge ${u.role === 'Admin' ? 'badge-danger' : u.role === 'Mentor' ? 'badge-warning' : 'badge-primary'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>{u.plan}</td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{u.registered}</td>
                      <td>
                        <button
                          onClick={() => handleRoleChange(u.id, u.role)}
                          className="btn btn-ghost"
                          style={{ padding: '4px 8px', fontSize: '0.7rem', border: '1px solid var(--card-border)' }}
                        >
                          Toggle Role
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* System settings controls */}
          <div className="glass-card glow-pink">
            <h3>System Settings & Toggles</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              <div className="d-flex align-center justify-between" style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '0.75rem' }}>
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>Adaptive Interviewer difficulty escalation</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Automatically adapt follow-up questions from Easy to Hard dynamically</div>
                </div>
                <button onClick={() => setAdaptiveDiff(!adaptiveDiff)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--primary)' }}>
                  {adaptiveDiff ? <ToggleRight size={32} /> : <ToggleLeft size={32} style={{ color: 'var(--text-tertiary)' }} />}
                </button>
              </div>

              <div className="d-flex align-center justify-between" style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '0.75rem' }}>
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>Enable Text-To-Speech SpeechSynthesis Voice Engine</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Use browser spoken utterance API by default for prompt cards</div>
                </div>
                <button onClick={() => setTtsEngine(!ttsEngine)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--primary)' }}>
                  {ttsEngine ? <ToggleRight size={32} /> : <ToggleLeft size={32} style={{ color: 'var(--text-tertiary)' }} />}
                </button>
              </div>

              <div className="d-flex align-center justify-between">
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>Simulated Global API Rate-limiting Limit</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Prevent server mocks throttling by setting daily quotas</div>
                </div>
                <input
                  className="input-field"
                  value={rateLimit}
                  onChange={(e) => setRateLimit(e.target.value)}
                  style={{ width: '120px', padding: '0.3rem 0.6rem', fontSize: '0.85rem' }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Global Question controller */}
        <div className="glass-card">
          <h3>Question Pools Configuration</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>Edit global question listings mapped inside practice grids</p>
          
          {/* Add question form */}
          <form onSubmit={handleAddQuestion} className="d-flex flex-column gap-1" style={{
            background: 'var(--bg-secondary)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--card-border)',
            marginBottom: '1rem'
          }}>
            <div className="form-group">
              <label className="form-label">Question Text Prompt</label>
              <input
                className="input-field"
                value={newQTitle}
                onChange={(e) => setNewQTitle(e.target.value)}
                placeholder="e.g. Describe MVC architecture"
                required
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div className="form-group">
                <label className="form-label">Track</label>
                <select value={newQTrack} onChange={(e) => setNewQTrack(e.target.value)} className="input-field" style={{ padding: '0.4rem 0.6rem' }}>
                  <option value="Technical">Technical</option>
                  <option value="Coding">Coding</option>
                  <option value="Behavioral">Behavioral</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Difficulty</label>
                <select value={newQDiff} onChange={(e) => setNewQDiff(e.target.value)} className="input-field" style={{ padding: '0.4rem 0.6rem' }}>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <button className="btn btn-primary" type="submit" style={{ padding: '0.5rem', fontSize: '0.85rem', width: '100%', marginTop: '0.5rem' }}>
              <Plus size={14} /> Add Question
            </button>
          </form>

          {/* Questions list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '200px', overflowY: 'auto' }}>
            {dbQuestions.map(q => (
              <div key={q.id} className="d-flex align-center justify-between" style={{
                padding: '0.5rem',
                border: '1px solid var(--card-border)',
                background: 'var(--card-bg)',
                borderRadius: '4px'
              }}>
                <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: '700' }}>{q.title}</div>
                  <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>{q.track} ({q.difficulty})</span>
                </div>
                <button
                  onClick={() => handleDeleteQuestion(q.id)}
                  style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--danger)' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminPanel;
