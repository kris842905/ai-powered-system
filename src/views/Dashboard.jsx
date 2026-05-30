import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Play, TrendingUp, Award, Clock, FileText, CheckCircle2, Circle, Trophy, ArrowRight, BookOpen, Star } from 'lucide-react';

const Dashboard = ({ setActiveTab }) => {
  const { user, interviews, dailyGoals, completeGoal, roadmap } = useApp();
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Stats Calculations
  const completedCount = interviews.length;
  const averageScore = completedCount > 0 
    ? Math.round(interviews.reduce((acc, curr) => acc + curr.score, 0) / completedCount) 
    : 0;
  const timeSpent = interviews.reduce((acc, curr) => acc + curr.duration, 0);

  // SVG Chart Dimensions
  const chartW = 500;
  const chartH = 180;
  const padding = 30;

  // Chart Coordinates based on interviews
  const sortedInterviews = [...interviews].reverse();
  const points = sortedInterviews.map((item, idx) => {
    if (sortedInterviews.length <= 1) {
      return { x: chartW / 2, y: chartH - padding - (item.score / 100) * (chartH - padding * 2), ...item };
    }
    const x = padding + (idx / (sortedInterviews.length - 1)) * (chartW - padding * 2);
    // Invert Y coordinate since SVG starts at top-left
    const y = chartH - padding - (item.score / 100) * (chartH - padding * 2);
    return { x, y, ...item };
  });

  // Build SVG path
  let pathD = '';
  if (points.length > 0) {
    pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      pathD += ` L ${points[i].x} ${points[i].y}`;
    }
  }

  // Categories metrics for Radar grid
  const metrics = [
    { name: 'Technical', val: 85, color: '#6366f1' },
    { name: 'STAR method', val: 78, color: '#8b5cf6' },
    { name: 'Confidence', val: 90, color: '#ec4899' },
    { name: 'Clarity', val: 82, color: '#06b6d4' },
    { name: 'Pacing', val: 95, color: '#10b981' }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header Greeting */}
      <div className="d-flex justify-between align-center flex-wrap gap-2" style={{
        padding: '1.5rem',
        borderRadius: 'var(--radius-lg)',
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(236, 72, 153, 0.04) 100%)',
        border: '1px solid var(--card-border)'
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>
            Welcome back, <span className="gradient-text">{user?.name || 'Developer'}</span>!
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Your interview preparation level is currently <strong style={{ color: 'var(--primary)' }}>{user?.level || 'Mid-Level'}</strong>. Let's practice.
          </p>
        </div>
        <button onClick={() => setActiveTab('interview')} className="btn btn-primary">
          <Play size={16} fill="white" />
          Start Mock Interview
        </button>
      </div>

      {/* Main Stats Grid */}
      <div className="grid-4">
        <div className="glass-card glow-blue">
          <div className="d-flex align-center gap-2" style={{ color: 'var(--primary)', marginBottom: '0.75rem' }}>
            <Trophy size={20} />
            <span className="form-label" style={{ marginBottom: 0 }}>Average Score</span>
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>{averageScore}%</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            <TrendingUp size={12} style={{ color: 'var(--success)', marginRight: '4px' }} />
            +4.2% since last week
          </p>
        </div>

        <div className="glass-card glow-purple">
          <div className="d-flex align-center gap-2" style={{ color: 'var(--accent)', marginBottom: '0.75rem' }}>
            <Award size={20} />
            <span className="form-label" style={{ marginBottom: 0 }}>Interviews Practiced</span>
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>{completedCount}</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Target: 10 mock sessions
          </p>
        </div>

        <div className="glass-card glow-pink">
          <div className="d-flex align-center gap-2" style={{ color: 'var(--secondary)', marginBottom: '0.75rem' }}>
            <Clock size={20} />
            <span className="form-label" style={{ marginBottom: 0 }}>Time Practiced</span>
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>{timeSpent}m</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Total interactive voice + code
          </p>
        </div>

        <div className="glass-card">
          <div className="d-flex align-center gap-2" style={{ color: 'var(--success)', marginBottom: '0.75rem' }}>
            <FileText size={20} />
            <span className="form-label" style={{ marginBottom: 0 }}>ATS Resume Score</span>
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>76%</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            {user?.cvUploaded ? 'CV Parsed' : 'Upload your resume to check'}
          </p>
        </div>
      </div>

      {/* Graphs & Goals Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '1.5rem' }}>
        {/* Analytics Line Chart */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <h3>Score Progress Trend</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Showing scoring logs from recent simulated interviews</p>
          </div>
          
          <div style={{ position: 'relative', width: '100%', height: `${chartH}px` }}>
            {points.length > 0 ? (
              <svg width="100%" height="100%" viewBox={`0 0 ${chartW} ${chartH}`} preserveAspectRatio="none">
                {/* Horizontal reference lines */}
                {[0, 25, 50, 75, 100].map(level => {
                  const y = chartH - padding - (level / 100) * (chartH - padding * 2);
                  return (
                    <g key={level}>
                      <line x1={padding} y1={y} x2={chartW - padding} y2={y} stroke="var(--card-border)" strokeWidth="1" strokeDasharray="4 4" />
                      <text x={padding - 5} y={y + 4} fill="var(--text-tertiary)" fontSize="10" textAnchor="end">{level}%</text>
                    </g>
                  );
                })}

                {/* Score Line */}
                <path d={pathD} fill="none" stroke="url(#chart-grad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                {/* Glow Area */}
                {points.length > 1 && (
                  <path
                    d={`${pathD} L ${points[points.length - 1].x} ${chartH - padding} L ${points[0].x} ${chartH - padding} Z`}
                    fill="url(#chart-glow-grad)"
                    stroke="none"
                  />
                )}

                {/* Point Circles */}
                {points.map((p, idx) => (
                  <circle
                    key={p.id}
                    cx={p.x}
                    cy={p.y}
                    r={hoveredPoint?.id === p.id ? 7 : 4}
                    fill={hoveredPoint?.id === p.id ? 'var(--secondary)' : 'var(--primary)'}
                    stroke="var(--bg-primary)"
                    strokeWidth="2"
                    onMouseEnter={() => setHoveredPoint(p)}
                    onMouseLeave={() => setHoveredPoint(null)}
                    style={{ cursor: 'pointer', transition: 'all 0.15s ease' }}
                  />
                ))}

                {/* Gradient Definitions */}
                <defs>
                  <linearGradient id="chart-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--secondary)" />
                  </linearGradient>
                  <linearGradient id="chart-glow-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)' }}>
                No interviews recorded yet. Start practicing!
              </div>
            )}

            {/* Tooltip Popup */}
            {hoveredPoint && (
              <div style={{
                position: 'absolute',
                left: `${(hoveredPoint.x / chartW) * 90}%`,
                top: `${(hoveredPoint.y / chartH) * 60}%`,
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--card-border)',
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--card-shadow)',
                fontSize: '0.8rem',
                pointerEvents: 'none',
                zIndex: 10
              }}>
                <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{hoveredPoint.company} ({hoveredPoint.type})</div>
                <div style={{ color: 'var(--primary)', fontWeight: '600' }}>Score: {hoveredPoint.score}%</div>
                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.7rem' }}>{hoveredPoint.date}</div>
              </div>
            )}
          </div>
        </div>

        {/* Daily Goals Panel */}
        <div className="glass-card d-flex flex-column gap-2">
          <div>
            <h3>Daily Preparation Goals</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Keep consistency to unlock high badges</p>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '0.5rem 0' }}>
            {dailyGoals.map(goal => (
              <div
                key={goal.id}
                onClick={() => completeGoal(goal.id)}
                className="glass-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.8rem 1rem',
                  cursor: 'pointer',
                  border: goal.done ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--card-border)',
                  background: goal.done ? 'rgba(16, 185, 129, 0.02)' : 'var(--card-bg)'
                }}
              >
                {goal.done ? (
                  <CheckCircle2 size={20} style={{ color: 'var(--success)', flexShrink: 0 }} />
                ) : (
                  <Circle size={20} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                )}
                <span style={{
                  fontSize: '0.9rem',
                  textDecoration: goal.done ? 'line-through' : 'none',
                  color: goal.done ? 'var(--text-tertiary)' : 'var(--text-primary)',
                  fontWeight: goal.done ? '500' : '600'
                }}>
                  {goal.text}
                </span>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 'auto',
            background: 'var(--bg-secondary)',
            padding: '0.8rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)'
          }}>
            🎯 Complete goals to maintain your <strong>5-Day Streak</strong>.
          </div>
        </div>
      </div>

      {/* Skills Heatmap & Latest Activity Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', gap: '1.5rem' }}>
        {/* Core Strengths Heatmap */}
        <div className="glass-card">
          <h3>Skills & Competencies</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Evaluation metrics from AI feedback</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {metrics.map(metric => (
              <div key={metric.name}>
                <div className="d-flex justify-between" style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                  <span>{metric.name}</span>
                  <span style={{ color: metric.color }}>{metric.val}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{
                    width: `${metric.val}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${metric.color} 0%, var(--accent) 100%)`,
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 1s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Session History */}
        <div className="glass-card d-flex flex-column" style={{ overflow: 'hidden' }}>
          <div className="d-flex justify-between align-center" style={{ marginBottom: '1rem' }}>
            <h3>Recent Practice Sessions</h3>
            <button className="btn btn-ghost" onClick={() => setActiveTab('history')} style={{ fontSize: '0.8rem', padding: '4px 8px' }}>
              View All <ArrowRight size={14} />
            </button>
          </div>

          <div className="custom-table-container" style={{ border: 'none' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Topic / Role</th>
                  <th>Company</th>
                  <th>Date</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {interviews.slice(0, 3).map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div style={{ fontWeight: '600' }}>{item.role}</div>
                      <span className="badge badge-primary" style={{ fontSize: '0.65rem', padding: '1px 6px', marginTop: '4px' }}>
                        {item.type}
                      </span>
                    </td>
                    <td>{item.company}</td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{item.date}</td>
                    <td>
                      <span className={`badge ${item.score >= 85 ? 'badge-success' : item.score >= 70 ? 'badge-warning' : 'badge-danger'}`} style={{ fontWeight: '700' }}>
                        {item.score}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
