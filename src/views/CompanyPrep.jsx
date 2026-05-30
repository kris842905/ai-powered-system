import React, { useState } from 'react';
import { Building2, MessageSquare, Calendar, BarChart2, Star, CheckCircle, ChevronRight } from 'lucide-react';

const COMPANIES = [
  {
    id: 'co-1',
    name: 'Google',
    industry: 'Technology / FAANG',
    difficulty: 92,
    pattern: '1 Phone Screen (DSA) + 4 Virtual Onsites (3 Technical DSA/System Design + 1 Googlyness behavioral)',
    questions: [
      'Find the longest path in a directed acyclic graph.',
      'Design a distributed rate limiter for API endpoints.',
      'Explain how you would handle conflict inside an engineering team (Googlyness).'
    ],
    experiences: [
      { author: 'Vikram S.', date: 'May 12, 2026', role: 'SDE II', text: 'Questions were highly graph-focused. Make sure you optimize to linear time. Googlyness rounds were conversational.' }
    ]
  },
  {
    id: 'co-2',
    name: 'Amazon',
    industry: 'E-Commerce / FAANG',
    difficulty: 88,
    pattern: '1 OA (Coding + Work Simulation) + 3-4 Loop rounds (Technical + Heavy focus on Amazon Leadership Principles)',
    questions: [
      'Given a matrix of warehouse grids, find the shortest distance from cargo to delivery slots.',
      'Explain a time you took absolute ownership of a project failure (Leadership Principle).',
      'Optimize cache performance in an order-processing microservice.'
    ],
    experiences: [
      { author: 'Meera K.', date: 'May 18, 2026', role: 'Software Engineer', text: 'You cannot neglect Leadership Principles. Every technical question is evaluated alongside LP behavioral questions.' }
    ]
  },
  {
    id: 'co-3',
    name: 'Microsoft',
    industry: 'Enterprise Software',
    difficulty: 86,
    pattern: '1 Codility Screen + 4 Onsite rounds (DSA, System Design, System architecture, and Leadership/HR check)',
    questions: [
      'Reverse words in a given string sentence in-place.',
      'Design a real-time collaborative document editor like MS Word.',
      'Why Microsoft? Tell us about your contribution goals.'
    ],
    experiences: [
      { author: 'John D.', date: 'May 20, 2026', role: 'SDE I', text: 'Focus was heavily on clean code structures, memory leak controls, and edge-case verification.' }
    ]
  },
  {
    id: 'co-4',
    name: 'TCS & Infosys',
    industry: 'Consulting / IT Services',
    difficulty: 60,
    pattern: '1 Aptitude/Technical online test (Java, DBMS, basic coding) + 1 TR (technical interview) + 1 MR/HR check',
    questions: [
      'What is the difference between Method Overloading and Method Overriding in Java?',
      'Write a program to check if a number is prime.',
      'Are you comfortable working in rotating shifts?'
    ],
    experiences: [
      { author: 'Amit P.', date: 'May 24, 2026', role: 'System Engineer', text: 'Make sure your basic SQL commands, oops structures, and simple sorting arrays are thoroughly polished.' }
    ]
  }
];

const CompanyPrep = () => {
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Upper header */}
      <div className="glass-card glow-pink">
        <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Company Target Preparation</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Explore target profiles, understand round structures, inspect difficulties, and learn from other candidates' actual experiences.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', gap: '1.5rem' }}>
        
        {/* Left List of company targets */}
        <div className="d-flex flex-column gap-2">
          {COMPANIES.map(company => (
            <div
              key={company.id}
              onClick={() => setSelectedCompany(company)}
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.25rem',
                border: selectedCompany.id === company.id ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                background: selectedCompany.id === company.id ? 'var(--primary-glow)' : 'var(--card-bg)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              <div className="d-flex align-center gap-2">
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)'
                }}>
                  <Building2 size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '1rem' }}>{company.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{company.industry}</div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span className="badge badge-primary" style={{ fontSize: '0.6rem' }}>
                  Diff: {company.difficulty}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Details Panel */}
        <div className="glass-card glow-purple d-flex flex-column gap-3">
          
          {/* Headline details */}
          <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
            <div className="badge badge-success" style={{ marginBottom: '0.5rem' }}>Active syllabus</div>
            <h2 style={{ fontSize: '1.75rem' }}>{selectedCompany.name} Recruitment Guide</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Target Difficulty Level Index: <strong>{selectedCompany.difficulty}/100</strong></p>
          </div>

          {/* Round structures */}
          <div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>💼 Round Format & Pattern</h3>
            <p style={{
              background: 'var(--bg-secondary)',
              padding: '0.8rem 1rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--card-border)',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.5'
            }}>
              {selectedCompany.pattern}
            </p>
          </div>

          {/* Sample Questions */}
          <div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>📋 Latest Practice Questions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {selectedCompany.questions.map((q, idx) => (
                <div key={idx} className="d-flex align-center gap-2" style={{
                  padding: '0.6rem 0.8rem',
                  border: '1px solid var(--card-border)',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem'
                }}>
                  <CheckCircle size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span>{q}</span>
                </div>
              ))}
            </div>
          </div>

          {/* User community reviews */}
          <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>💬 Candidate Forums Experiences</h3>
            
            {selectedCompany.experiences.map((exp, i) => (
              <div key={i} style={{
                background: 'rgba(236,72,153,0.01)',
                border: '1px dashed var(--card-border)',
                padding: '1rem',
                borderRadius: 'var(--radius-md)'
              }}>
                <div className="d-flex justify-between" style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '4px' }}>
                  <span>{exp.author} ({exp.role})</span>
                  <span style={{ color: 'var(--text-tertiary)' }}>{exp.date}</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  "{exp.text}"
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
};

export default CompanyPrep;
