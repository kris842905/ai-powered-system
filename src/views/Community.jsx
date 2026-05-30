import React, { useState } from 'react';
import { Trophy, Users, Zap, ShieldCheck, Flame, RefreshCw, Award, Play } from 'lucide-react';

const Community = () => {
  const [battleState, setBattleState] = useState('idle'); // idle, searching, active, complete
  const [battleProgress, setBattleProgress] = useState(0);
  const [opponentProgress, setOpponentProgress] = useState(0);
  const [battleLog, setBattleLog] = useState('');

  const leaderboard = [
    { rank: 1, name: 'Aarav Mehta', score: 98, role: 'Software Engineer', company: 'Google', badge: '🥇 Elite' },
    { rank: 2, name: 'Priya Sharma', score: 95, role: 'Backend Engineer', company: 'Netflix', badge: '🥈 Master' },
    { rank: 3, name: 'Rahul Krishnan', score: 92, role: 'Fullstack Dev', company: 'Amazon', badge: '🥉 Expert' },
    { rank: 4, name: 'Ananya Sen', score: 89, role: 'Frontend Engineer', company: 'Meta', badge: 'Expert' },
    { rank: 5, name: 'Krishna Sahu', score: 85, role: 'Software Engineer', company: 'Google', badge: 'Pro' }
  ];

  const handleStartBattle = () => {
    setBattleState('searching');
    setBattleProgress(0);
    setOpponentProgress(0);
    
    // Simulate matchmaking
    setTimeout(() => {
      setBattleState('active');
      setBattleLog('Coding Battle Launched! Challenge: "Valid Parentheses"');
      
      // Simulate progress progression
      let myP = 0;
      let oppP = 0;
      const interval = setInterval(() => {
        myP += Math.round(Math.random() * 15);
        oppP += Math.round(Math.random() * 15);
        
        setBattleProgress(Math.min(100, myP));
        setOpponentProgress(Math.min(100, oppP));

        if (myP >= 100 || oppP >= 100) {
          clearInterval(interval);
          setBattleState('complete');
          if (myP >= 100 && myP >= oppP) {
            setBattleLog('🎉 VICTORY! You submitted the optimized O(N) solution first!');
          } else {
            setBattleLog('❌ DEFEAT. Opponent submitted 4 seconds faster.');
          }
        }
      }, 800);
    }, 2000);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Upper header */}
      <div className="glass-card glow-pink">
        <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Peer Arena & Leaderboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Compete in real-time mock battles, build public profile reputation badges, and compare details against high-ranking cohort students.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '1.5rem' }}>
        
        {/* Left Side: Leaderboard Table */}
        <div className="glass-card">
          <div className="d-flex align-center gap-1" style={{ marginBottom: '1.25rem' }}>
            <Trophy style={{ color: 'var(--warning)' }} />
            <h3>Global Leaderboard Ranking</h3>
          </div>

          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Member Name</th>
                  <th>Practice Score</th>
                  <th>Target Placement</th>
                  <th>Rep Badge</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map(u => (
                  <tr key={u.rank} style={{ background: u.name === 'Krishna Sahu' ? 'rgba(99,102,241,0.04)' : 'transparent' }}>
                    <td>
                      <span style={{
                        display: 'inline-flex',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: u.rank === 1 ? '#fbbf24' : u.rank === 2 ? '#94a3b8' : u.rank === 3 ? '#b45309' : 'transparent',
                        color: u.rank <= 3 ? 'white' : 'var(--text-secondary)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        fontWeight: '700'
                      }}>
                        {u.rank}
                      </span>
                    </td>
                    <td style={{ fontWeight: '600' }}>
                      {u.name} {u.name === 'Krishna Sahu' && '⭐ (You)'}
                    </td>
                    <td>{u.score}%</td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{u.company} ({u.role})</td>
                    <td>
                      <span className={`badge ${u.rank === 1 ? 'badge-danger' : u.rank === 2 ? 'badge-warning' : 'badge-primary'}`} style={{ fontSize: '0.65rem' }}>
                        {u.badge}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Mock Battles Matchmaking and Cohort Comparison */}
        <div className="d-flex flex-column gap-2">
          
          {/* Real-time Matchmaking Arena */}
          <div className="glass-card glow-purple d-flex flex-column gap-1">
            <div className="d-flex align-center gap-1">
              <Zap style={{ color: 'var(--secondary)' }} />
              <h3>1v1 Peer Mock Battles</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Simulate real-time synchronous coding competition matches against students targeting similar roles.</p>
            
            {battleState === 'idle' && (
              <button onClick={handleStartBattle} className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>
                <Play size={14} fill="white" /> Join Battle Arena
              </button>
            )}

            {battleState === 'searching' && (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <RefreshCw size={32} className="animate-spin" style={{ color: 'var(--secondary)', marginBottom: '0.75rem', animation: 'spin 1.2s linear infinite' }} />
                <div style={{ fontWeight: '700' }}>Searching for coding peer...</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Matching by ranking bracket (Gold/Silver)</div>
              </div>
            )}

            {battleState === 'active' && (
              <div className="d-flex flex-column gap-2" style={{ padding: '0.5rem 0' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '0.6rem', borderRadius: '4px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                  {battleLog}
                </div>
                
                {/* User progress */}
                <div>
                  <div className="d-flex justify-between" style={{ fontSize: '0.75rem', marginBottom: '2px' }}>
                    <span>You (Javascript)</span>
                    <strong>{battleProgress}%</strong>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div style={{ width: `${battleProgress}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.3s' }} />
                  </div>
                </div>

                {/* Opponent progress */}
                <div>
                  <div className="d-flex justify-between" style={{ fontSize: '0.75rem', marginBottom: '2px' }}>
                    <span>Opponent (Python)</span>
                    <strong>{opponentProgress}%</strong>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div style={{ width: `${opponentProgress}%`, height: '100%', background: 'var(--secondary)', transition: 'width 0.3s' }} />
                  </div>
                </div>
              </div>
            )}

            {battleState === 'complete' && (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '1rem' }}>
                  {battleLog}
                </div>
                <button onClick={() => setBattleState('idle')} className="btn btn-ghost" style={{ border: '1px solid var(--card-border)' }}>
                  Exit Arena
                </button>
              </div>
            )}
          </div>

          {/* Cohort Stats Comparison */}
          <div className="glass-card">
            <h3>Peer cohort statistics</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>Your stats vs standard cohort average</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="d-flex justify-between align-center" style={{ fontSize: '0.85rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
                <span>Avg Interview Score</span>
                <div>
                  <strong style={{ color: 'var(--success)' }}>85%</strong>
                  <span style={{ color: 'var(--text-tertiary)', marginLeft: '6px' }}>vs 74% peer</span>
                </div>
              </div>
              <div className="d-flex justify-between align-center" style={{ fontSize: '0.85rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
                <span>DSA Solved rate</span>
                <div>
                  <strong>14/mo</strong>
                  <span style={{ color: 'var(--text-tertiary)', marginLeft: '6px' }}>vs 18/mo peer</span>
                </div>
              </div>
              <div className="d-flex justify-between align-center" style={{ fontSize: '0.85rem', paddingBottom: '0.25rem' }}>
                <span>Voice Filler Count</span>
                <div>
                  <strong style={{ color: 'var(--success)' }}>3 avg</strong>
                  <span style={{ color: 'var(--text-tertiary)', marginLeft: '6px' }}>vs 7 avg peer</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Community;
