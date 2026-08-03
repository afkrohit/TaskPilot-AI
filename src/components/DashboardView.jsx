import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  Flame, CheckCircle2, Clock, AlertTriangle, Target, Zap,
  TrendingUp, Calendar as CalendarIcon, Sparkles, Award, SunMedium, Play
} from 'lucide-react';
import { getGreeting, getTimeRemaining } from '../utils/dateUtils';
import { MOTIVATIONAL_QUOTES, CATEGORIES, PRIORITIES } from '../utils/constants';

export const DashboardView = ({
  tasks,
  allTasks,
  stats,
  streak,
  xp,
  level,
  activityLog,
  onOpenNewTask,
  onOpenFocus,
  onSelectDate,
  onToggleComplete
}) => {
  const [selectedQuote] = useState(
    () => MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]
  );

  const greeting = getGreeting();
  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  // Nearest upcoming deadline task
  const upcomingTask = allTasks
    .filter(t => t.status !== 'completed' && t.dueDate)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0];

  const countdown = upcomingTask ? getTimeRemaining(upcomingTask.dueDate, upcomingTask.dueTime || '18:00') : null;

  // Chart Data Preparation
  const dailyData = [
    { day: 'Mon', completed: 4, created: 6 },
    { day: 'Tue', completed: 7, created: 5 },
    { day: 'Wed', completed: 5, created: 8 },
    { day: 'Thu', completed: 9, created: 7 },
    { day: 'Fri', completed: 6, created: 4 },
    { day: 'Sat', completed: 3, created: 2 },
    { day: 'Sun', completed: 5, created: 3 }
  ];

  const categoryChartData = CATEGORIES.map(cat => ({
    name: cat.label,
    value: allTasks.filter(t => t.category === cat.id).length,
    color: cat.color
  })).filter(c => c.value > 0);

  const priorityChartData = PRIORITIES.map(p => ({
    name: p.label,
    count: allTasks.filter(t => t.priority === p.id).length,
    color: p.color
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Welcome Banner Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          padding: '1.75rem',
          background: 'linear-gradient(135deg, rgba(200,30,43,0.12) 0%, rgba(200,30,43,0.04) 100%)',
          borderColor: 'var(--accent-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.25rem'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>
              {greeting}, Rohit 👋
            </h2>
            <span className="badge" style={{ backgroundColor: 'rgba(245,158,11,0.2)', color: '#f59e0b', fontSize: '0.8rem' }}>
              <Flame size={14} /> {streak} Day Streak!
            </span>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '0.65rem' }}>
            {todayFormatted} • <SunMedium size={14} style={{ display: 'inline', color: '#f59e0b' }} /> 24°C Sunny
          </p>

          <p style={{ fontStyle: 'italic', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            "{selectedQuote.quote}" — <span style={{ fontWeight: 600 }}>{selectedQuote.author}</span>
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={onOpenFocus}
            className="btn btn-secondary"
            style={{ borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}
          >
            <Play size={16} style={{ color: 'var(--accent-primary)' }} />
            <span>Start Deep Work</span>
          </button>

          <button
            onClick={onOpenNewTask}
            className="btn btn-primary"
            style={{ borderRadius: 'var(--radius-full)' }}
          >
            <Sparkles size={16} />
            <span>Quick Create</span>
          </button>
        </div>
      </motion.div>

      {/* 2. Key Metrics Statistics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
        {[
          { label: 'Total Tasks', value: stats.total, icon: Target, color: '#8b5cf6', sub: 'In Workspace' },
          { label: 'Completed', value: stats.completed, icon: CheckCircle2, color: '#10b981', sub: `${stats.completionRate}% Done` },
          { label: 'In Progress', value: stats.inProgress, icon: Zap, color: '#3b82f6', sub: 'Active work' },
          { label: 'Overdue', value: stats.overdue, icon: AlertTriangle, color: '#ef4444', sub: 'Needs attention' },
          { label: 'Productivity Score', value: `${stats.productivityScore}/100`, icon: TrendingUp, color: '#f59e0b', sub: 'Top 5% Performance' }
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              whileHover={{ y: -4 }}
              className="glass-card"
              style={{ padding: '1.25rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{item.label}</span>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: `${item.color}18`,
                    color: item.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Icon size={20} />
                </div>
              </div>

              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                {item.value}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.sub}</span>
            </motion.div>
          );
        })}
      </div>

      {/* 3. Middle Section: Radial Progress & Upcoming Deadline */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        
        {/* Radial Circular Progress Card */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={18} style={{ color: 'var(--accent-primary)' }} />
            Progress Overview
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1rem' }}>
            
            {/* Today Radial Ring */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 0.5rem auto' }}>
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="36" stroke="var(--border-color)" strokeWidth="8" fill="none" />
                  <circle
                    cx="45"
                    cy="45"
                    r="36"
                    stroke="var(--accent-primary)"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={226}
                    strokeDashoffset={226 - (226 * stats.completionRate) / 100}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.95rem' }}>
                  {stats.completionRate}%
                </div>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Today</span>
            </div>

            {/* Weekly Radial Ring */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 0.5rem auto' }}>
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="36" stroke="var(--border-color)" strokeWidth="8" fill="none" />
                  <circle
                    cx="45"
                    cy="45"
                    r="36"
                    stroke="#10b981"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={226}
                    strokeDashoffset={226 - (226 * 78) / 100}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.95rem' }}>
                  78%
                </div>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>This Week</span>
            </div>

            {/* Monthly Radial Ring */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 0.5rem auto' }}>
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="36" stroke="var(--border-color)" strokeWidth="8" fill="none" />
                  <circle
                    cx="45"
                    cy="45"
                    r="36"
                    stroke="#f59e0b"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={226}
                    strokeDashoffset={226 - (226 * 85) / 100}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.95rem' }}>
                  85%
                </div>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>This Month</span>
            </div>

          </div>
        </div>

        {/* Nearest Deadline Card */}
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={18} style={{ color: '#ef4444' }} />
                Upcoming Deadline
              </h3>
              <span className="badge badge-urgent">Priority Target</span>
            </div>

            {upcomingTask ? (
              <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-input)', border: '1px solid var(--border-color)' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem' }}>{upcomingTask.title}</h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  {upcomingTask.description || 'No description provided'}
                </p>

                {countdown && !countdown.expired ? (
                  <div style={{ display: 'flex', gap: '0.65rem' }}>
                    <div style={{ padding: '0.4rem 0.65rem', borderRadius: '6px', background: 'var(--bg-surface)', textAlign: 'center' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent-primary)' }}>{countdown.hours}</span>
                      <span style={{ fontSize: '0.65rem', display: 'block', color: 'var(--text-muted)' }}>HOURS</span>
                    </div>
                    <div style={{ padding: '0.4rem 0.65rem', borderRadius: '6px', background: 'var(--bg-surface)', textAlign: 'center' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent-primary)' }}>{countdown.minutes}</span>
                      <span style={{ fontSize: '0.65rem', display: 'block', color: 'var(--text-muted)' }}>MINS</span>
                    </div>
                    <div style={{ padding: '0.4rem 0.65rem', borderRadius: '6px', background: 'var(--bg-surface)', textAlign: 'center' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent-primary)' }}>{countdown.seconds}</span>
                      <span style={{ fontSize: '0.65rem', display: 'block', color: 'var(--text-muted)' }}>SECS</span>
                    </div>
                  </div>
                ) : (
                  <span style={{ color: '#ef4444', fontWeight: 700, fontSize: '0.85rem' }}>Time is up!</span>
                )}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No upcoming task deadlines scheduled!</p>
            )}
          </div>

          {upcomingTask && (
            <button
              onClick={() => onToggleComplete(upcomingTask.id)}
              className="btn btn-secondary"
              style={{ marginTop: '1rem', width: '100%' }}
            >
              <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              <span>Mark Completed Now</span>
            </button>
          )}
        </div>

      </div>

      {/* 4. Productivity Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
        
        {/* Weekly Productivity Bar Chart */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>Tasks Completed per Day</h3>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                />
                <Bar dataKey="completed" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Pie Chart */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>Category Distribution</h3>
          <div style={{ width: '100%', height: 220, display: 'flex', alignItems: 'center' }}>
            {categoryChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryChartData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                    {categoryChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 'auto' }}>No category data available yet.</p>
            )}
          </div>
        </div>

      </div>

      {/* 5. Recent Activity Timeline */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>Recent Activity Stream</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {activityLog.slice(0, 5).map(act => (
            <div key={act.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '0.15rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--bg-input)' }}>
                  {act.type.toUpperCase()}
                </span>
                <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{act.text}</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
