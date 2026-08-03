import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Wand2, Check, Clock, ListChecks, HelpCircle } from 'lucide-react';

export const AIAssistantModal = ({ isOpen, onClose, onAddTask, onToast }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState(null);

  if (!isOpen) return null;

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGeneratedResult(null);

    setTimeout(() => {
      setIsGenerating(false);
      
      const cleanPrompt = prompt.trim();
      const result = {
        title: cleanPrompt.length > 50 ? `${cleanPrompt.slice(0, 47)}...` : cleanPrompt,
        description: `AI-optimized breakdown for "${cleanPrompt}". Focus on key milestones and iterative delivery.`,
        priority: cleanPrompt.toLowerCase().includes('urgent') || cleanPrompt.toLowerCase().includes('asap') ? 'urgent' : 'high',
        category: 'work',
        estimatedTime: 90,
        subtasks: [
          { id: `sub-ai-1`, title: 'Define scope, acceptance criteria, and initial dependencies', completed: false },
          { id: `sub-ai-2`, title: 'Draft wireframes / core execution steps', completed: false },
          { id: `sub-ai-3`, title: 'Perform review & quality assurance check', completed: false }
        ],
        tags: ['AI Generated', 'Priority Work']
      };

      setGeneratedResult(result);
    }, 1200);
  };

  const handleAcceptResult = () => {
    if (!generatedResult) return;
    onAddTask(generatedResult);
    if (onToast) onToast('AI Generated task added to workspace! ✨', 'success');
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 120,
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.25rem'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card"
          style={{
            width: '100%',
            maxWidth: '600px',
            padding: '1.75rem',
            borderRadius: 'var(--radius-xl)'
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ padding: '0.4rem', borderRadius: 'var(--radius-md)', background: 'var(--accent-gradient)', color: '#fff' }}>
                <Sparkles size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>AI Copilot Task Generator</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Breakdown complex goals into actionable subtasks</p>
              </div>
            </div>

            <button onClick={onClose} className="btn btn-icon">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                What would you like to accomplish?
              </label>
              <textarea
                rows={3}
                required
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Build a landing page for our new SaaS product with dark mode and pricing section..."
                className="input-field"
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.75rem' }}
            >
              {isGenerating ? (
                <span>Wand Generating Breakdown...</span>
              ) : (
                <>
                  <Wand2 size={16} />
                  <span>Generate Subtasks & Plan</span>
                </>
              )}
            </button>
          </form>

          {/* Generated Result Preview Card */}
          {generatedResult && (
            <div style={{ marginTop: '1.25rem', padding: '1.25rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-input)', border: '1px solid var(--accent-border)' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem' }}>{generatedResult.title}</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{generatedResult.description}</p>

              <div style={{ marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Generated Subtasks:</span>
                {generatedResult.subtasks.map(s => (
                  <div key={s.id} style={{ fontSize: '0.82rem', padding: '0.25rem 0', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Check size={14} style={{ color: '#10b981' }} />
                    <span>{s.title}</span>
                  </div>
                ))}
              </div>

              <button onClick={handleAcceptResult} className="btn btn-primary" style={{ width: '100%' }}>
                <Check size={16} />
                <span>Accept & Create Task</span>
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
