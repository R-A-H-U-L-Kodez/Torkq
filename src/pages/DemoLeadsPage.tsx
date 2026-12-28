import React, { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Link2,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  clearAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../lib/googleAuth';
import {
  SheetsApiError,
  appendDemoRequests,
  createDemoSheet,
  ensureHeaderRow,
  extractSpreadsheetId,
  fetchSheetConfig,
  loadPendingRequests,
  loadSheetConfig,
  readDemoRequests,
  savePendingRequests,
  saveSheetConfig,
  type ConnectedSheetConfig,
  type DemoRequestEntry,
} from '../lib/demoSheet';

interface DemoLeadsPageProps {
  onNavigateHome: () => void;
  onOpenDemoModal: () => void;
}

type ConfirmAction =
  | { type: 'sync'; count: number }
  | { type: 'disconnect'; title: string }
  | null;

function GoogleSignInButton({
  onClick,
  loading,
}: {
  onClick: () => void;
  loading: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex items-center justify-center gap-3 min-h-[46px] px-5 py-2.5 rounded-lg bg-white hover:bg-[#F5F8F6] text-[#1F1F1F] border border-[#747775]/40 text-sm font-medium shadow-sm transition-colors disabled:opacity-60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B]"
    >
      <span className="w-5 h-5 flex items-center justify-center shrink-0" aria-hidden="true">
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin text-[#051F16]" />
        ) : (
          <svg viewBox="0 0 48 48" className="w-5 h-5 block">
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
          </svg>
        )}
      </span>
      <span>{loading ? 'Connecting…' : 'Sign in with Google'}</span>
    </button>
  );
}

export function DemoLeadsPage({ onNavigateHome, onOpenDemoModal }: DemoLeadsPageProps) {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [sheetConfig, setSheetConfig] = useState<ConnectedSheetConfig | null>(() =>
    loadSheetConfig()
  );
  const [sheetInput, setSheetInput] = useState('');
  const [rows, setRows] = useState<DemoRequestEntry[]>([]);
  const [pending, setPending] = useState<DemoRequestEntry[]>(() => loadPendingRequests());

  const [isLoadingRows, setIsLoadingRows] = useState(false);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  const handleUnauthorized = useCallback(() => {
    clearAccessToken();
    setToken(null);
    setNeedsAuth(true);
    setError('Your Google session expired. Sign in again to access your spreadsheet.');
  }, []);

  const refreshRows = useCallback(
    async (accessToken: string, config: ConnectedSheetConfig) => {
      setIsLoadingRows(true);
      setError(null);
      try {
        const fetched = await readDemoRequests(accessToken, config);
        setRows(fetched);
      } catch (err) {
        if (err instanceof SheetsApiError && err.status === 401) {
          handleUnauthorized();
          return;
        }
        setError(err instanceof Error ? err.message : 'Unable to read demo requests.');
      } finally {
        setIsLoadingRows(false);
      }
    },
    [handleUnauthorized]
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!needsAuth && token && sheetConfig) {
      refreshRows(token, sheetConfig);
    }
  }, [needsAuth, token, sheetConfig, refreshRows]);

  // Keep pending list synced if user submits a demo request while on this page.
  useEffect(() => {
    const handlePendingUpdated = () => {
      setPending(loadPendingRequests());
      if (token && sheetConfig) {
        refreshRows(token, sheetConfig);
      }
    };
    window.addEventListener('torkq-demo-requests-updated', handlePendingUpdated);
    return () => window.removeEventListener('torkq-demo-requests-updated', handlePendingUpdated);
  }, [token, sheetConfig, refreshRows]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setError(null);
    setNotice(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setNeedsAuth(false);
      }
    } catch {
      setError('Sign-in was cancelled or blocked. Allow pop-ups and try again.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setRows([]);
    setNeedsAuth(true);
    setNotice(null);
  };

  const handleCreateSheet = async () => {
    if (!token) return;
    setIsMutating(true);
    setError(null);
    setNotice(null);
    try {
      const created = await createDemoSheet(token);
      setSheetConfig(created);
      setRows([]);
      setNotice('Created "Torkq Demo Requests" in Google Sheets. New demo submissions will append here automatically while you are signed in.');
    } catch (err) {
      if (err instanceof SheetsApiError && err.status === 401) {
        handleUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to create Google Sheet.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleConnectExisting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const id = extractSpreadsheetId(sheetInput);
    if (!id) {
      setError('Paste a valid Google Sheets URL or spreadsheet ID.');
      return;
    }
    setIsMutating(true);
    setError(null);
    setNotice(null);
    try {
      const connected = await fetchSheetConfig(token, id);
      await ensureHeaderRow(token, connected);
      setSheetConfig(connected);
      setSheetInput('');
      setNotice(`Connected to "${connected.title}".`);
    } catch (err) {
      if (err instanceof SheetsApiError && err.status === 401) {
        handleUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to connect spreadsheet.');
    } finally {
      setIsMutating(false);
    }
  };

  const executeConfirmedAction = async () => {
    if (!confirmAction) return;
    const action = confirmAction;
    setConfirmAction(null);

    if (action.type === 'disconnect') {
      saveSheetConfig(null);
      setSheetConfig(null);
      setRows([]);
      setNotice('Disconnected spreadsheet. Your Google Sheet itself was not modified or deleted.');
      return;
    }

    if (action.type === 'sync' && token && sheetConfig) {
      setIsMutating(true);
      setError(null);
      setNotice(null);
      try {
        await appendDemoRequests(token, sheetConfig, [...pending].reverse());
        savePendingRequests([]);
        setPending([]);
        setNotice(`Added ${action.count} pending demo request${action.count === 1 ? '' : 's'} to Google Sheets.`);
        await refreshRows(token, sheetConfig);
      } catch (err) {
        if (err instanceof SheetsApiError && err.status === 401) {
          handleUnauthorized();
          return;
        }
        setError(err instanceof Error ? err.message : 'Failed to sync pending requests.');
      } finally {
        setIsMutating(false);
      }
    }
  };

  return (
    <div className="bg-[#051F16] text-white min-h-screen">
      <section
        data-nav-surface="dark"
        className="relative overflow-hidden bg-[#051F16] pt-28 sm:pt-32 pb-20 sm:pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] hero-grid-pattern hero-grid-fade opacity-50"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-2 text-sm text-[#B5CCC2] hover:text-[#B9F54B] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Back to Torkq</span>
            </button>

            <button
              type="button"
              onClick={onOpenDemoModal}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Request a Demo</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          <div className="max-w-2xl mb-10">
            <h1 className="text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Demo Requests{' '}
              <span className="font-serif italic font-medium text-[#B9F54B]">
                Google Sheet.
              </span>
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-[#B5CCC2] leading-relaxed">
              Connect Google Sheets to create a dedicated lead tracker and automatically append
              demo submissions as rows.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl bg-rose-500/12 border border-rose-400/35 px-4 py-3 text-sm text-rose-200"
            >
              {error}
            </div>
          )}

          {notice && (
            <div className="mb-6 rounded-xl bg-[#B9F54B]/12 border border-[#B9F54B]/40 px-4 py-3 text-sm text-[#E6F4EE] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#B9F54B] shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          {isCheckingAuth ? (
            <div className="rounded-2xl bg-[#041711] border border-white/12 p-12 flex items-center justify-center gap-3 text-sm text-[#B5CCC2]">
              <Loader2 className="w-4 h-4 animate-spin text-[#B9F54B]" />
              <span>Checking Google session…</span>
            </div>
          ) : needsAuth ? (
            <div className="rounded-2xl bg-[#041711] border border-white/12 p-8 sm:p-10 max-w-2xl">
              <div className="w-11 h-11 rounded-xl bg-[#08291E] text-[#B9F54B] flex items-center justify-center mb-5">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white">
                Connect Google Sheets
              </h2>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#B5CCC2] leading-relaxed">
                Sign in with Google to create a new spreadsheet or connect an existing one. With
                your permission, Torkq saves submitted demo requests directly into Google Sheets and
                displays live entries here.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <GoogleSignInButton onClick={handleSignIn} loading={isSigningIn} />
              </div>

              {pending.length > 0 && (
                <p className="mt-6 pt-5 border-t border-white/10 text-xs text-[#A5BDB3]">
                  {pending.length} demo request{pending.length === 1 ? '' : 's'} waiting locally to
                  be synced once you connect a Google Sheet.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {/* Account & Sheet Controls Bar */}
              <div className="rounded-2xl bg-[#041711] border border-white/12 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <p className="text-xs text-[#8DA99D]">Connected Google account</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {user?.displayName || user?.email || 'Google user'}
                      {user?.displayName && user?.email && (
                        <span className="font-normal text-[#8DA99D] ml-2">{user.email}</span>
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-xs font-medium text-[#D1E8DF] transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign out</span>
                  </button>
                </div>

                {!sheetConfig ? (
                  <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5">
                      <h2 className="text-base font-semibold text-white">Create a new sheet</h2>
                      <p className="mt-1.5 text-sm text-[#A5BDB3] leading-relaxed">
                        Creates a formatted &ldquo;Torkq Demo Requests&rdquo; spreadsheet in your
                        Google Drive with columns for name, organisation, email, deployment model,
                        size, and plan.
                      </p>
                      <button
                        type="button"
                        onClick={handleCreateSheet}
                        disabled={isMutating}
                        className="mt-5 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors disabled:opacity-60"
                      >
                        {isMutating ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                        <span>Create Demo Requests Sheet</span>
                      </button>
                    </div>

                    <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-8">
                      <h2 className="text-base font-semibold text-white">
                        Or connect an existing sheet
                      </h2>
                      <p className="mt-1.5 text-sm text-[#A5BDB3] leading-relaxed">
                        Paste the URL or ID of a Google Sheet you already own or can edit.
                      </p>
                      <form
                        onSubmit={handleConnectExisting}
                        className="mt-4 flex flex-col sm:flex-row gap-3"
                      >
                        <input
                          type="text"
                          value={sheetInput}
                          onChange={(e) => setSheetInput(e.target.value)}
                          placeholder="https://docs.google.com/spreadsheets/d/…"
                          aria-label="Google Sheets URL or ID"
                          className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#062118] border border-white/15 text-sm text-white placeholder:text-[#6E8B7F] focus:outline-none focus:border-[#B9F54B]"
                        />
                        <button
                          type="submit"
                          disabled={isMutating}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-sm font-medium text-white transition-colors whitespace-nowrap disabled:opacity-60"
                        >
                          <Link2 className="w-4 h-4" />
                          <span>Connect Sheet</span>
                        </button>
                      </form>
                    </div>
                  </div>
                ) : (
                  <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#08291E] text-[#B9F54B] flex items-center justify-center shrink-0">
                        <FileSpreadsheet className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{sheetConfig.title}</p>
                        <p className="mt-0.5 text-xs text-[#8DA99D]">
                          Tab: {sheetConfig.sheetTitle}
                          <span aria-hidden="true" className="mx-1.5 text-white/25">·</span>
                          <span className="font-mono">{sheetConfig.spreadsheetId.slice(0, 14)}…</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={sheetConfig.spreadsheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Open Sheet</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => token && refreshRows(token, sheetConfig)}
                        disabled={isLoadingRows}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 text-xs font-medium text-white transition-colors disabled:opacity-60"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isLoadingRows ? 'animate-spin' : ''}`} />
                        <span>Refresh</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmAction({ type: 'disconnect', title: sheetConfig.title })
                        }
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/12 text-xs font-medium text-[#B5CCC2] transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Disconnect</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Pending Local Submissions Banner */}
              {pending.length > 0 && (
                <div className="rounded-2xl bg-[#062118] border border-[#B9F54B]/35 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {pending.length} pending demo request{pending.length === 1 ? '' : 's'} saved
                      locally
                    </p>
                    <p className="mt-1 text-xs text-[#B5CCC2]">
                      These were submitted before Google Sheets was connected.
                    </p>
                  </div>
                  {sheetConfig && (
                    <button
                      type="button"
                      disabled={isMutating}
                      onClick={() => setConfirmAction({ type: 'sync', count: pending.length })}
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-xs font-semibold transition-colors whitespace-nowrap disabled:opacity-60"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Sync to Google Sheet</span>
                    </button>
                  )}
                </div>
              )}

              {/* Live Google Sheets Rows Table */}
              {sheetConfig && (
                <div className="rounded-2xl bg-[#041711] border border-white/12 overflow-hidden">
                  <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
                    <h2 className="text-sm font-semibold text-white">
                      Live spreadsheet entries
                      <span className="ml-2 font-mono text-xs font-normal text-[#8DA99D] tabular-nums">
                        ({rows.length})
                      </span>
                    </h2>
                  </div>

                  {isLoadingRows ? (
                    <div className="p-8 space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-10 rounded-lg bg-white/[0.04] animate-pulse" />
                      ))}
                    </div>
                  ) : rows.length === 0 ? (
                    <div className="p-10 text-center">
                      <p className="text-sm font-medium text-white">No demo requests yet</p>
                      <p className="mt-1.5 text-xs text-[#8DA99D] max-w-md mx-auto">
                        Submit the Request a Demo form and each entry will appear as a new row in
                        &ldquo;{sheetConfig.title}&rdquo;.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                        <thead>
                          <tr className="border-b border-white/10 text-[#8DA99D] font-medium">
                            <th className="py-3 px-5 whitespace-nowrap">Submitted</th>
                            <th className="py-3 px-5 whitespace-nowrap">Name</th>
                            <th className="py-3 px-5 whitespace-nowrap">Organisation</th>
                            <th className="py-3 px-5 whitespace-nowrap">Work Email</th>
                            <th className="py-3 px-5 whitespace-nowrap">Deployment</th>
                            <th className="py-3 px-5 whitespace-nowrap">Size</th>
                            <th className="py-3 px-5 whitespace-nowrap">Plan</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.07]">
                          {rows.map((row) => (
                            <tr key={row.id} className="hover:bg-white/[0.025] transition-colors">
                              <td className="py-3.5 px-5 font-mono text-[11px] text-[#A5BDB3] whitespace-nowrap tabular-nums">
                                {row.submittedAt}
                              </td>
                              <td className="py-3.5 px-5 font-medium text-white whitespace-nowrap">
                                {row.fullName}
                              </td>
                              <td className="py-3.5 px-5 text-[#D1E8DF] whitespace-nowrap">
                                {row.company}
                              </td>
                              <td className="py-3.5 px-5 text-[#B9F54B] whitespace-nowrap">
                                {row.email}
                              </td>
                              <td className="py-3.5 px-5 text-[#D1E8DF] whitespace-nowrap">
                                {row.deploymentModel}
                              </td>
                              <td className="py-3.5 px-5 font-mono text-[11px] text-[#A5BDB3] whitespace-nowrap tabular-nums">
                                {row.teamSize}
                              </td>
                              <td className="py-3.5 px-5 text-[#D1E8DF] whitespace-nowrap">
                                {row.selectedPlan}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Explicit Confirmation Dialog for Mutating Google Sheet Operations */}
      {confirmAction && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041711]/80 backdrop-blur-xs"
          onClick={() => setConfirmAction(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#062118] border border-white/15 p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold">
              {confirmAction.type === 'sync'
                ? `Append ${confirmAction.count} row${confirmAction.count === 1 ? '' : 's'} to Google Sheets?`
                : `Disconnect "${confirmAction.title}"?`}
            </h3>
            <p className="mt-2 text-sm text-[#B5CCC2] leading-relaxed">
              {confirmAction.type === 'sync'
                ? `This will write ${confirmAction.count} pending demo request${confirmAction.count === 1 ? '' : 's'} to "${sheetConfig?.title}" (${sheetConfig?.sheetTitle}).`
                : 'This only removes the link inside this browser. Your Google Sheet and its existing rows will remain untouched in Google Drive.'}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.11] text-sm font-medium text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeConfirmedAction}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B9F54B] hover:bg-[#CCFA75] text-sm font-semibold text-[#052017] transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
