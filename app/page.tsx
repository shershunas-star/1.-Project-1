'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

const experience = [
  {
    company: 'GroupBWT',
    role: 'IT Project Manager',
    period: 'March 2026 - Present',
    highlight: 'Driving delivery for international IT initiatives with Agile and Waterfall excellence.',
  },
  {
    company: 'LingoTech Solutions',
    role: 'Project Manager',
    period: 'September 2024 - December 2025',
    highlight: 'Scaled teams and delivered 50+ app releases with stronger velocity and stakeholder alignment.',
  },
  {
    company: 'Christian Lingua Translation Agency',
    role: 'Project Manager',
    period: 'January 2023 - December 2025',
    highlight: 'Delivered 30+ global translation and multimedia projects with 90% on-time delivery.',
  },
];

const skills = ['Agile & Waterfall Delivery', 'Cross-functional Leadership', 'Stakeholder Alignment', 'Risk & Change Control', 'Workflow Optimization', 'International Collaboration'];

export default function Home() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function sendQuestion(text: string) {
    setError('');
    setAnswer('');
    setLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: text }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Unable to fetch answer.');
      } else {
        setAnswer(data.answer || 'No answer returned.');
      }
    } catch (err) {
      setError('Unable to reach the chat service.');
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = question.trim();
    if (!text) {
      setError('Please enter a question.');
      return;
    }
    sendQuestion(text);
  };

  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Enterprise Edge | Leadership with Impact</span>
          <h1>Hi, I’m Anastasiia — a Project Manager turning complexity into momentum.</h1>
          <p>
            I deliver enterprise-grade projects with an edgy, disciplined approach that keeps teams aligned, clients confident,
            and outcomes consistent. With 3 years of experience managing IT, mobile, translation, and logistics initiatives,
            I bring structure, accountability, and measurable results.
          </p>
          <div className="hero-actions">
            <Link href="#about" className="button primary">
              About Me
            </Link>
            <Link href="#portfolio" className="button secondary">
              Portfolio (coming soon)
            </Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="panel-card">
            <p className="micro-label">Current focus</p>
            <h2>IT Project Management</h2>
            <p>
              End-to-end delivery, stakeholder leadership, process design, and risk mitigation for global tech
              and digital transformation work.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="section split-grid">
        <div>
          <p className="section-label">About Me</p>
          <h2>From Ukrainian roots to global project leadership.</h2>
          <p>
            I’m a results-driven project manager with a strong grasp of Agile, Scrum, Kanban, and classic Waterfall
            workflows. I help teams move faster, keep stakeholders aligned, and deliver robust products on time.
          </p>
          <p>
            My career is built on discipline, collaboration, and strategic execution. I partner with cross-functional teams
            and clients to define success, manage complexity, and unlock meaningful outcomes.
          </p>
        </div>
        <div className="stats-card">
          <div>
            <span>30+</span>
            <p>Projects Delivered</p>
          </div>
          <div>
            <span>40+</span>
            <p>Team Members Coordinated</p>
          </div>
          <div>
            <span>90%</span>
            <p>On-time Delivery Rate</p>
          </div>
        </div>
      </section>

      <section className="section journey-section">
        <p className="section-label">Career Journey</p>
        <h2>Experience with high-impact teams and fast-moving goals.</h2>
        <div className="timeline">
          {experience.map((item) => (
            <article key={item.company} className="timeline-card">
              <p className="timeline-period">{item.period}</p>
              <h3>{item.company}</h3>
              <p className="timeline-role">{item.role}</p>
              <p>{item.highlight}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section">
        <p className="section-label">Capabilities</p>
        <h2>Where strategy meets execution.</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill} className="skill-pill">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="section chat-section">
        <div className="chat-header">
          <p className="section-label">Digital Twin</p>
          <h2>Ask about Anastasiia’s career, strengths, and experience.</h2>
        </div>

        <form onSubmit={handleSubmit} className="chat-form">
          <label htmlFor="question" className="visually-hidden">
            Ask a question about Anastasiia's career
          </label>
          <textarea
            id="question"
            className="chat-input"
            rows={4}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="What would you like to ask the digital twin?"
          />
          <div className="chat-actions">
            <button type="submit" className="button primary" disabled={loading}>
              {loading ? 'Thinking…' : 'Ask Digital Twin'}
            </button>
          </div>
        </form>

        {error ? (
          <div className="chat-error-block">
            <p className="chat-error">{error}</p>
            <button
              type="button"
              className="button secondary"
              disabled={loading || !question.trim()}
              onClick={() => {
                const t = question.trim();
                if (t) sendQuestion(t);
              }}
            >
              Retry
            </button>
          </div>
        ) : null}
        {answer ? (
          <div className="chat-answer-card">
            <p className="answer-label">Digital Twin response</p>
            <p>{answer}</p>
          </div>
        ) : null}
      </section>

      <section id="portfolio" className="section cta-section">
        <div>
          <p className="section-label">Portfolio</p>
          <h2>Ready for the next chapter.</h2>
          <p>
            A portfolio is in development to showcase past delivery frameworks, process improvements, and leadership in
            action. I’m ready to bring the same precision and ambition to your next initiative.
          </p>
          <div className="cta-actions">
            <a href="mailto:nastya.shershun.02@gmail.com" className="button primary">
              Contact Me
            </a>
            <a href="https://www.linkedin.com/in/anastasiia-shershun-925819232" className="button secondary" target="_blank" rel="noreferrer">
              View LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
