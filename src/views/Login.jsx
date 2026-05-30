import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { KeyRound, ShieldAlert, Sparkles, Mail, Lock } from 'lucide-react';

const Login = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('demo.student@platform.com');
  const [password, setPassword] = useState('password123');
  const [selectedRole, setSelectedRole] = useState('student');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      login(email, password, selectedRole);
    }
  };

  const handleDemoLogin = (role) => {
    const defaultEmails = {
      student: 'student.demo@prep.ai',
      mentor: 'mentor.clara@prep.ai',
      admin: 'admin.admin@prep.ai',
    };
    login(defaultEmails[role], 'demo123', role);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background lights */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: '20%',
        width: '350px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(99, 102, 241, 0) 70%)',
        filter: 'blur(40px)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '15%',
        right: '15%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, rgba(236, 72, 153, 0) 70%)',
        filter: 'blur(50px)',
        pointerEvents: 'none'
      }} />

      <div className="glass-card animate-fade-in glow-purple" style={{ maxWidth: '480px', width: '100%', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-flex',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
            border: '1px solid var(--card-border)',
            color: 'var(--primary)',
            marginBottom: '1rem'
          }}>
            <Sparkles size={32} />
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            <span className="gradient-text">PrepAI</span> Platform
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Next-gen AI Mock Interviews, Resume ATS, & Coding Reviews.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Role selector */}
          <div className="form-group">
            <label className="form-label">Sign in as Role:</label>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.5rem',
              background: 'var(--bg-secondary)',
              padding: '0.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--card-border)'
            }}>
              {['student', 'mentor', 'admin'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  style={{
                    padding: '0.5rem 0',
                    borderRadius: '8px',
                    border: 'none',
                    background: selectedRole === role ? 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)' : 'transparent',
                    color: selectedRole === role ? 'white' : 'var(--text-secondary)',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email-input">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-tertiary)'
              }} />
              <input
                id="email-input"
                className="input-field"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '2.5rem', width: '100%' }}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password-input">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-tertiary)'
              }} />
              <input
                id="password-input"
                className="input-field"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: '2.5rem', width: '100%' }}
                required
              />
            </div>
          </div>

          <button className="btn btn-primary" type="submit" style={{ width: '100%', padding: '0.85rem', marginTop: '0.5rem' }}>
            <KeyRound size={18} />
            {isRegistering ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          margin: '1.5rem 0',
          color: 'var(--text-tertiary)',
          fontSize: '0.8rem'
        }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--card-border)' }} />
          <span style={{ padding: '0 0.75rem' }}>OR CONTINUE WITH DEMO ACCOUNTS</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--card-border)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
          <button
            onClick={() => handleDemoLogin('student')}
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem', padding: '0.6rem 1rem' }}
          >
            🚀 Auto-Login: Demo Student
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              onClick={() => handleDemoLogin('mentor')}
              className="btn btn-ghost"
              style={{ fontSize: '0.8rem', padding: '0.6rem 0.5rem', border: '1px solid var(--card-border)' }}
            >
              🧑‍🏫 Demo Mentor
            </button>
            <button
              onClick={() => handleDemoLogin('admin')}
              className="btn btn-ghost"
              style={{ fontSize: '0.8rem', padding: '0.6rem 0.5rem', border: '1px solid var(--card-border)' }}
            >
              ⚙️ Demo Admin
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
          <span
            onClick={() => setIsRegistering(!isRegistering)}
            style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: '600' }}
          >
            {isRegistering ? 'Sign In' : 'Sign Up'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
