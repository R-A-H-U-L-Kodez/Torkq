import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { TorkqMark } from './TorkqLogo';

interface AuthModalProps {
  open: boolean;
  mode: 'demo' | 'signin';
  selectedPlan?: string;
  onClose: () => void;
  onSwitchMode: (mode: 'demo' | 'signin') => void;
}

export function AuthModal({
  open,
  mode,
  selectedPlan,
  onClose,
  onSwitchMode,
}: AuthModalProps) {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [teamSize, setTeamSize] = useState('50–250');
  const [deploymentModel, setDeploymentModel] = useState('Hybrid Deployment');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setSubmitted(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, mode, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (mode === 'demo' && fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (mode === 'signin' && password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="torkq-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111716]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white text-[#111716] p-6 sm:p-8 shadow-2xl border border-[#D4E6E2]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#526460] hover:text-[#111716] hover:bg-[#EDF7F5] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-lg bg-[#111716] flex items-center justify-center">
            <TorkqMark className="w-4 h-4" />
          </div>
          <span className="font-semibold text-base tracking-tight">Torkq</span>
          {selectedPlan && mode === 'demo' && (
            <span className="text-xs text-[#526460]">· {selectedPlan}</span>
          )}
        </div>

        {submitted ? (
          <div className="py-4">
            <div className="w-11 h-11 rounded-full bg-[#EDF7F5] text-[#0E7C74] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 id="torkq-modal-title" className="text-xl font-semibold text-[#111716]">
              {mode === 'demo' ? 'Demo request received' : 'Welcome back to Torkq'}
            </h3>
            <p className="mt-2 text-sm text-[#374845] leading-relaxed">
              {mode === 'demo'
                ? `Thank you${fullName ? `, ${fullName}` : ''}. A Torkq security engineer will reach out to ${email} within one business day to schedule your walkthrough.`
                : `Signed in as ${email}. Your Torkq AI governance console is ready.`}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full py-3 rounded-xl bg-[#111716] text-[#FAF7F2] text-sm font-semibold hover:bg-[#24302E] transition-colors"
            >
              Return to Torkq
            </button>
          </div>
        ) : (
          <>
            <h3 id="torkq-modal-title" className="text-2xl font-semibold tracking-tight text-[#111716]">
              {mode === 'demo' ? 'Request a Torkq Demo' : 'Sign in to Torkq'}
            </h3>
            <p className="mt-1.5 text-sm text-[#374845]">
              {mode === 'demo'
                ? 'See how Torkq protects sensitive data and enforces AI policies across your organisation.'
                : 'Access your AI gateway policies, redaction logs, and provider controls.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {mode === 'demo' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="modal-name" className="block text-xs font-medium text-[#24302E] mb-1.5">
                      Full name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#B5D6D0] text-sm focus:outline-none focus:border-[#0E7C74]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-company" className="block text-xs font-medium text-[#24302E] mb-1.5">
                      Organisation
                    </label>
                    <input
                      id="modal-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Northstar Corp"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#B5D6D0] text-sm focus:outline-none focus:border-[#0E7C74]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="modal-email" className="block text-xs font-medium text-[#24302E] mb-1.5">
                  Work email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@organisation.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#B5D6D0] text-sm focus:outline-none focus:border-[#0E7C74]"
                  required
                />
              </div>

              {mode === 'demo' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="modal-deployment"
                      className="block text-xs font-medium text-[#24302E] mb-1.5"
                    >
                      Deployment model
                    </label>
                    <select
                      id="modal-deployment"
                      value={deploymentModel}
                      onChange={(e) => setDeploymentModel(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#B5D6D0] text-sm bg-white focus:outline-none focus:border-[#0E7C74]"
                    >
                      <option value="Cloud Deployment">Cloud</option>
                      <option value="Self-Hosted Deployment">Self-Hosted</option>
                      <option value="Hybrid Deployment">Hybrid</option>
                      <option value="Evaluating options">Not decided yet</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="modal-size"
                      className="block text-xs font-medium text-[#24302E] mb-1.5"
                    >
                      Organisation size
                    </label>
                    <select
                      id="modal-size"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#B5D6D0] text-sm bg-white focus:outline-none focus:border-[#0E7C74]"
                    >
                      <option value="1–49">1–49 employees</option>
                      <option value="50–250">50–250 employees</option>
                      <option value="251–1,000">251–1,000 employees</option>
                      <option value="1,000+">1,000+ employees</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div>
                  <label htmlFor="modal-password" className="block text-xs font-medium text-[#24302E] mb-1.5">
                    Password
                  </label>
                  <input
                    id="modal-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#B5D6D0] text-sm focus:outline-none focus:border-[#0E7C74]"
                    required
                  />
                </div>
              )}

              {error && (
                <p
                  className="text-xs text-[#111716] bg-[#F7C29E]/75 border border-[#EC7D5D]/60 rounded-lg px-3 py-2 font-medium"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl torkq-gradient-surface text-[#111716] text-sm font-semibold transition-all"
              >
                <span>{mode === 'demo' ? 'Request a Demo' : 'Sign In'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#D4E6E2] text-center text-xs text-[#526460]">
              {mode === 'demo' ? (
                <>
                  Already using Torkq?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitchMode('signin')}
                    className="font-semibold text-[#111716] hover:underline"
                  >
                    Sign In
                  </button>
                </>
              ) : (
                <>
                  Want a guided walkthrough?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitchMode('demo')}
                    className="font-semibold text-[#111716] hover:underline"
                  >
                    Request a Demo
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
