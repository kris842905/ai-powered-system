import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

// Helper for generating initial dummy data for analytics so dashboard is beautiful out of the box
const initialInterviews = [
  { id: 'int-1', role: 'Frontend Engineer', type: 'Technical', company: 'Google', date: '2026-05-12', score: 85, duration: 25, feedback: { fillerWords: 4, speed: 125, confidence: 88, eyeContact: 92, starScore: 85 } },
  { id: 'int-2', role: 'Fullstack Developer', type: 'Behavioral', company: 'Amazon', date: '2026-05-18', score: 72, duration: 18, feedback: { fillerWords: 12, speed: 145, confidence: 68, eyeContact: 75, starScore: 70 } },
  { id: 'int-3', role: 'Software Engineer', type: 'HR', company: 'Microsoft', date: '2026-05-24', score: 91, duration: 20, feedback: { fillerWords: 2, speed: 110, confidence: 95, eyeContact: 96, starScore: 92 } },
];

const initialRoadmap = [
  { id: 'rm-1', topic: 'Data Structures & Algorithms', status: 'completed', category: 'Coding', questionsSolved: 12 },
  { id: 'rm-2', topic: 'System Design Basics', status: 'in-progress', category: 'Technical', questionsSolved: 3 },
  { id: 'rm-3', topic: 'STAR Behavioral Framework', status: 'in-progress', category: 'Behavioral', questionsSolved: 5 },
  { id: 'rm-4', topic: 'OS & Networking', status: 'pending', category: 'Coding', questionsSolved: 0 },
  { id: 'rm-5', topic: 'Concurrency & Multi-threading', status: 'pending', category: 'Technical', questionsSolved: 0 },
];

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem('interviews');
    return saved ? JSON.parse(saved) : initialInterviews;
  });
  const [roadmap, setRoadmap] = useState(() => {
    const saved = localStorage.getItem('roadmap');
    return saved ? JSON.parse(saved) : initialRoadmap;
  });
  
  // Resume Intelligence parsed data mock
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('resumeData');
    return saved ? JSON.parse(saved) : null;
  });

  // Daily goals status
  const [dailyGoals, setDailyGoals] = useState([
    { id: 'dg-1', text: 'Solve 1 DSA coding question', done: true },
    { id: 'dg-2', text: 'Complete a mock Technical interview', done: false },
    { id: 'dg-3', text: 'Update resume with missing skills', done: false },
  ]);

  // Sync theme to DOM attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Auth methods
  const login = (email, password, selectedRole = 'student') => {
    const mockUser = {
      email,
      name: email.split('@')[0].toUpperCase(),
      role: selectedRole, // student, mentor, admin
      targetRole: 'Software Engineer',
      targetCompany: 'Google',
      level: 'Mid-Level',
      profilePic: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    };
    setUser(mockUser);
    setToken('mock-jwt-token-123456789');
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', 'mock-jwt-token-123456789');
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setResumeData(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('resumeData');
  };

  const updateProfile = (profileData) => {
    if (!user) return;
    const updated = { ...user, ...profileData };
    setUser(updated);
    localStorage.setItem('user', JSON.stringify(updated));
  };

  // Toggle theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Simulated ATS parsing output
  const parseResume = (fileName) => {
    const mockParsed = {
      fileName,
      atsScore: 76,
      parsedDetails: {
        skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Express', 'Git', 'SQL'],
        experience: '2 years as Frontend Associate at TechCorp',
        education: 'Bachelor of Computer Science',
      },
      missingSkills: ['System Design', 'TypeScript', 'Docker', 'AWS', 'Redis', 'Unit Testing'],
      improvementSuggestions: [
        { type: 'Formatting', text: 'Replace two-column layout with standard single-column ATS-friendly layout.' },
        { type: 'Action Verbs', text: 'Start bullet points with stronger action words like "Architected", "Optimized", instead of "Worked on".' },
        { type: 'Quantifiable Results', text: 'Add measurable metrics: e.g., "improved load time by 30%" instead of "made web app faster".' }
      ],
      generatedQuestions: [
        'Explain how you optimized React performance in your previous project.',
        'Why do you want to transition from TechCorp to Google?',
        'Describe a time you collaborated with cross-functional teams to deliver a node-based service.'
      ],
      roleFitAnalysis: {
        score: 72,
        feedback: 'Excellent core JS and frontend foundation, but needs system architecture and cloud knowledge to qualify for Senior roles.'
      }
    };
    setResumeData(mockParsed);
    localStorage.setItem('resumeData', JSON.stringify(mockParsed));
    if (user) {
      updateProfile({ cvUploaded: true });
    }
  };

  const completeGoal = (id) => {
    setDailyGoals(prev => prev.map(goal => goal.id === id ? { ...goal, done: !goal.done } : goal));
  };

  const addInterviewRecord = (record) => {
    const updated = [record, ...interviews];
    setInterviews(updated);
    localStorage.setItem('interviews', JSON.stringify(updated));
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      user,
      token,
      login,
      logout,
      updateProfile,
      interviews,
      addInterviewRecord,
      roadmap,
      setRoadmap,
      resumeData,
      parseResume,
      dailyGoals,
      completeGoal,
    }}>
      {children}
    </AppContext.Provider>
  );
};
