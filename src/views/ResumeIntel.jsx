import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Upload, FileText, CheckCircle, AlertTriangle, AlertCircle, ArrowRight, Play, BookOpen, Plus, BadgeAlert } from 'lucide-react';

const ResumeIntel = ({ setActiveTab }) => {
  const { parseResume, resumeData, user, updateProfile, roadmap, setRoadmap } = useApp();
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parsingStep, setParsingStep] = useState(0);
  const [fileDetails, setFileDetails] = useState(null);

  const steps = [
    "Reading file layout structure...",
    "Extracting experience bullet points...",
    "Scanning skills registry data...",
    "Executing ATS keyword compliance check...",
    "Generating customized interview questions..."
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file) => {
    setFileDetails({ name: file.name, size: (file.size / 1024 / 1024).toFixed(2) });
    setParsing(true);
    setParsingStep(0);

    // Simulate parser progression
    const interval = setInterval(() => {
      setParsingStep(prev => {
        if (prev + 1 < steps.length) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setParsing(false);
          parseResume(file.name);
          return prev;
        }
      });
    }, 900);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleAddMissingSkill = (skill) => {
    // Add skill to roadmap
    const newItem = {
      id: `rm-${Date.now()}`,
      topic: `${skill} Mastery`,
      status: 'pending',
      category: 'Technical',
      questionsSolved: 0
    };
    setRoadmap([...roadmap, newItem]);
    alert(`"${skill}" has been added as a target topic in your Learning Engine roadmap!`);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Upper Title Panel */}
      <div className="glass-card glow-purple">
        <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Resume Intelligence & ATS Hub</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Upload your resume in PDF/DOC format. Our simulated ATS parser will check format alignment, pinpoint missing skills, and build mock interview questions tailored directly to your history.</p>
      </div>

      {/* Upload Drag zone */}
      {!resumeData && !parsing && (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          style={{
            border: dragActive ? '2.5px dashed var(--primary)' : '2px dashed var(--card-border)',
            background: dragActive ? 'var(--primary-glow)' : 'var(--card-bg)',
            borderRadius: 'var(--radius-lg)',
            padding: '4rem 2rem',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all var(--transition-normal)'
          }}
          onClick={() => document.getElementById('resume-file-input').click()}
        >
          <input
            id="resume-file-input"
            type="file"
            accept=".pdf,.doc,.docx"
            style={{ display: 'none' }}
            onChange={handleFileInput}
          />
          <div style={{
            display: 'inline-flex',
            padding: '1.25rem',
            borderRadius: 'var(--radius-full)',
            background: 'var(--bg-secondary)',
            color: 'var(--primary)',
            marginBottom: '1rem'
          }}>
            <Upload size={36} />
          </div>
          <h3 style={{ marginBottom: '0.5rem' }}>Drag & Drop your Resume</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '350px', margin: '0 auto 1.5rem' }}>
            Supports PDF, DOCX files. Make sure content includes your latest experience.
          </p>
          <button className="btn btn-primary" type="button">Select File</button>
        </div>
      )}

      {/* Parsing Animation Loader */}
      {parsing && (
        <div className="glass-card glow-blue d-flex flex-column align-center justify-center" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <RefreshCw size={40} className="animate-spin" style={{ color: 'var(--primary)', marginBottom: '1.5rem', animation: 'spin 1.5s linear infinite' }} />
          <h3 style={{ marginBottom: '0.75rem' }}>Analyzing Resume Profile</h3>
          <p style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            {steps[parsingStep]}
          </p>
          {/* Progress bar container */}
          <div style={{ width: '100%', maxWidth: '400px', height: '6px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{
              width: `${((parsingStep + 1) / steps.length) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)',
              borderRadius: 'var(--radius-full)',
              transition: 'width 0.5s ease'
            }} />
          </div>
        </div>
      )}

      {/* parsed ATS Report */}
      {resumeData && !parsing && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', gap: '1.5rem' }}>
          
          {/* Left panel: Score gauges and missing skills */}
          <div className="d-flex flex-column gap-2">
            
            {/* ATS score gauge */}
            <div className="glass-card glow-purple text-center" style={{ textAlign: 'center' }}>
              <h4 className="form-label" style={{ marginBottom: '0.5rem' }}>Overall ATS Score</h4>
              <div style={{
                position: 'relative',
                width: '120px',
                height: '120px',
                margin: '0 auto 1rem',
                borderRadius: '50%',
                background: `conic-gradient(var(--primary) ${resumeData.atsScore * 3.6}deg, var(--bg-secondary) 0deg)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: 'var(--bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  fontWeight: '800'
                }}>
                  {resumeData.atsScore}%
                </div>
              </div>
              <div className="badge badge-warning" style={{ fontSize: '0.75rem', fontWeight: '700' }}>
                Needs refinement for Google
              </div>
            </div>

            {/* Missing Skills Grid */}
            <div className="glass-card">
              <h3>Missing Target Skills</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>We compared your CV with job requirements for <strong>Google Software Engineer</strong>.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {resumeData.missingSkills.map(skill => (
                  <div key={skill} className="d-flex justify-between align-center" style={{
                    padding: '0.5rem 0.75rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--card-border)'
                  }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{skill}</span>
                    <button
                      onClick={() => handleAddMissingSkill(skill)}
                      className="btn btn-ghost"
                      style={{ padding: '2px 8px', fontSize: '0.75rem', color: 'var(--primary)', border: '1px solid var(--primary-glow)' }}
                    >
                      <Plus size={12} style={{ marginRight: '2px' }} /> Target
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right panel: Parser info suggestions & custom mock questions */}
          <div className="d-flex flex-column gap-2">
            
            {/* Improvement suggestions */}
            <div className="glass-card">
              <h3>ATS Improvement Suggestions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                {resumeData.improvementSuggestions.map((sug, i) => (
                  <div key={i} style={{ display: 'flex', gap: '10px' }}>
                    <div style={{ marginTop: '2px' }}>
                      {sug.type === 'Formatting' ? (
                        <AlertTriangle size={18} style={{ color: 'var(--warning)' }} />
                      ) : (
                        <AlertCircle size={18} style={{ color: 'var(--danger)' }} />
                      )}
                    </div>
                    <div>
                      <span className="badge badge-secondary" style={{ fontSize: '0.65rem', marginBottom: '2px' }}>{sug.type}</span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{sug.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Generated Mock questions based on CV details */}
            <div className="glass-card glow-pink">
              <h3>Resume-to-Question Generator</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>Custom mock prompts built from your history at <strong>TechCorp</strong></p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {resumeData.generatedQuestions.map((q, idx) => (
                  <div key={idx} style={{
                    padding: '0.8rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--card-border)',
                    fontSize: '0.85rem',
                    lineHeight: '1.4',
                    fontWeight: '500'
                  }}>
                    "{q}"
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActiveTab('interview')}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.75rem', marginTop: '1.25rem' }}
              >
                <Play size={14} fill="white" />
                Practice CV Specific Questions
              </button>
            </div>

            {/* Reset Upload */}
            <button
              onClick={() => updateProfile({ cvUploaded: false })}
              className="btn btn-ghost"
              style={{ alignSelf: 'flex-start', fontSize: '0.85rem', color: 'var(--text-tertiary)' }}
            >
              🔄 Parse another Resume file
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default ResumeIntel;
