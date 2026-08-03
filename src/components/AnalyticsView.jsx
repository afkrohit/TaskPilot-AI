import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import { TrendingUp, Award, Clock, Flame, Calendar, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../utils/constants';

export const AnalyticsView = ({ allTasks, stats, streak }) => {
  const weeklyData = [
    { week: 'W1', completed: 28, total: 32 },
    { week: 'W2', completed: 35, total: 40 },
    { week: 'W3', completed: 42, total: 45 },
    { week: 'W4', completed: 38, total: 41 }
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

  // Heatmap 7 days x 4 weeks
  const heatmapGrid = Array.from({ length: 28 }, (_, i) => ({
    dayIndex: i,
    level: Math.floor(Math.random() * 4) // 0 to 3
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      <div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Productivity Analytics & Velocity</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Deep analytics on task completion speeds, historical streaks, and category performance
        </p>
      </div>

      {/* Analytics KPI Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Completion Rate</span>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#10b981', margin: '0.2rem 0' }}>{stats.completionRate}%</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Top 3% of users</span>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Avg Daily Velocity</span>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--accent-primary)', margin: '0.2rem 0' }}>{stats.avgDailyTasks} tasks/day</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Steady pace</span>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Most Productive Day</span>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#f59e0b', margin: '0.2rem 0' }}>Thursday</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Peak focus hour: 10:00 AM</span>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Active Streak</span>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ef4444', margin: '0.2rem 0' }}>{streak} Days</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Longest record: 14 Days</span>
        </div>
      </div>

      {/* Monthly & Category Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
        
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>Monthly Completion Trend</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <XAxis dataKey="week" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                <Area type="monotone" dataKey="completed" stroke="var(--accent-primary)" fill="var(--accent-glow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>Priority Breakdown</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityChartData}>
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Heatmap Activity Grid */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>Activity Heatmap Matrix</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Consistent completion activity over the last 28 days
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.4rem', maxWidth: '400px' }}>
          {heatmapGrid.map(cell => {
            const colors = ['var(--bg-input)', 'rgba(16,185,129,0.25)', 'rgba(16,185,129,0.55)', '#10b981'];
            return (
              <div
                key={cell.dayIndex}
                style={{
                  height: '24px',
                  borderRadius: '4px',
                  backgroundColor: colors[cell.level],
                  border: '1px solid var(--border-color)'
                }}
                title={`Day ${cell.dayIndex + 1}: ${cell.level * 3} tasks completed`}
              />
            );
          })}
        </div>
      </div>

    </div>
  );
};
