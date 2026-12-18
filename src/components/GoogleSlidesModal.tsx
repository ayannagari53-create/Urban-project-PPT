import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { AlertTriangle, CheckCircle2, ExternalLink, Loader2, LogOut, RefreshCw, X } from 'lucide-react';
import { getAccessToken, googleSignIn, initAuth, logout } from '../lib/googleAuth';
import {
  CreatedPresentationResult,
  createGoogleSlidesPresentation,
  inspectGoogleSlidesPresentation,
  replaceExistingGoogleSlidesPresentation,
} from '../lib/googleSlidesExport';

interface GoogleSlidesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PendingOverwrite {
  presentationId: string;
  title: string;
  existingSlideCount: number;
  slideIds: string[];
}

export const GoogleSlidesModal: React.FC<GoogleSlidesModalProps> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isInspecting, setIsInspecting] = useState(false);
  const [isReplacing, setIsReplacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdDeck, setCreatedDeck] = useState<CreatedPresentationResult | null>(null);
  const [targetInput, setTargetInput] = useState('');
  const [pendingOverwrite, setPendingOverwrite] = useState<PendingOverwrite | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser, token) => {
        setUser(authedUser);
        setNeedsAuth(!token);
      },
      () => {
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setIsLoggingIn(true);
    setError(null);
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setNeedsAuth(false);
      }
    } catch (err: any) {
      setError(err?.message || 'Google Sign-In did not complete. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setNeedsAuth(true);
    setCreatedDeck(null);
    setPendingOverwrite(null);
  };

  const handleCreateNewDeck = async () => {
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setIsCreating(true);
    setError(null);
    try {
      const result = await createGoogleSlidesPresentation(token);
      setCreatedDeck(result);
    } catch (err: any) {
      setError(err?.message || 'Unable to create Google Slides presentation.');
    } finally {
      setIsCreating(false);
    }
  };

  const handlePrepareOverwrite = async () => {
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setIsInspecting(true);
    setError(null);
    try {
      const info = await inspectGoogleSlidesPresentation(token, targetInput);
      setPendingOverwrite(info);
    } catch (err: any) {
      setError(err?.message || 'Could not inspect the specified Google Slides presentation.');
    } finally {
      setIsInspecting(false);
    }
  };

  const handleConfirmOverwrite = async () => {
    if (!pendingOverwrite) return;
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setIsReplacing(true);
    setError(null);
    try {
      const result = await replaceExistingGoogleSlidesPresentation(
        token,
        pendingOverwrite.presentationId,
        pendingOverwrite.slideIds,
        pendingOverwrite.title
      );
      setCreatedDeck(result);
      setPendingOverwrite(null);
    } catch (err: any) {
      setError(err?.message || 'Failed to update the existing presentation.');
    } finally {
      setIsReplacing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gslides-modal-title"
    >
      <div className="w-full max-w-xl bg-[#F8F7F2] border border-[#143627]/15 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-[#143627] text-white flex items-center justify-between">
          <div>
            <h2 id="gslides-modal-title" className="font-display text-lg font-bold">
              Export to Google Slides
            </h2>
            <p className="text-xs text-[#BEE0CC] mt-0.5">
              Build all 12 widescreen slides and speaker notes directly in your Google Slides
              account.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Google Slides dialog"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-[#FDF2EE] border border-[#C26A4A]/35 text-[#8B3A20] text-sm">
              {error}
            </div>
          )}

          {needsAuth ? (
            <div className="bg-white border border-[#143627]/12 rounded-xl p-6 text-center space-y-4">
              <p className="text-sm text-[#35403B] leading-relaxed">
                Sign in with your Google account to create a new Google Slides deck or update an
                existing presentation.
              </p>
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={isLoggingIn}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-state" />
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        style={{ display: 'block' }}
                      >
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
                        <path fill="none" d="M0 0h48v48H0z" />
                      </svg>
                    </div>
                    <span className="gsi-material-button-contents">
                      {isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
                    </span>
                    <span style={{ display: 'none' }}>Sign in with Google</span>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Account Bar */}
              <div className="bg-white border border-[#143627]/12 rounded-xl px-4 py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#5C6862]">Connected Google Account</p>
                  <p className="text-sm font-semibold text-[#143627] truncate">
                    {user?.displayName || user?.email || 'Google User'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#35403B] bg-[#F4F3EC] hover:bg-[#E8E6DC] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign out
                </button>
              </div>

              {/* Create New Deck */}
              <div className="bg-white border border-[#143627]/12 rounded-xl p-5 space-y-3">
                <h3 className="font-display text-sm font-bold text-[#143627]">
                  Option 1: Create New Presentation
                </h3>
                <p className="text-xs text-[#45514C] leading-relaxed">
                  Generates a brand-new 12-slide Google Slides deck titled{' '}
                  <span className="font-medium text-[#143627]">
                    Urban Greening Projects — Societal Project Presentation
                  </span>{' '}
                  with structured layouts and speaker notes.
                </p>
                <button
                  type="button"
                  onClick={handleCreateNewDeck}
                  disabled={isCreating}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#143627] hover:bg-[#1B6B46] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Building 12 Slides in Google Slides...
                    </>
                  ) : (
                    'Create Google Slides Presentation'
                  )}
                </button>
              </div>

              {/* Success Result */}
              {createdDeck && (
                <div className="bg-[#E8F3EC] border border-[#1B6B46]/30 rounded-xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-[#1B6B46] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#143627] truncate">
                        {createdDeck.title}
                      </p>
                      <p className="text-xs text-[#2F5241]">
                        {createdDeck.slideCount} slides synced successfully
                      </p>
                    </div>
                  </div>
                  <a
                    href={createdDeck.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1B6B46] hover:bg-[#143627] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Slides
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* Option 2: Update Existing Presentation (with mandatory confirmation dialog) */}
              <div className="bg-white border border-[#143627]/12 rounded-xl p-5 space-y-3">
                <h3 className="font-display text-sm font-bold text-[#143627]">
                  Option 2: Update Existing Google Slides Deck
                </h3>
                <p className="text-xs text-[#45514C]">
                  Paste a Google Slides URL or Presentation ID to inspect it and replace its
                  slides after confirmation.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={targetInput}
                    onChange={(e) => setTargetInput(e.target.value)}
                    placeholder="https://docs.google.com/presentation/d/..."
                    className="flex-1 px-3 py-2 text-xs rounded-lg border border-[#143627]/20 bg-[#F8F7F2] text-[#1E2623] focus:outline-none focus:border-[#1B6B46]"
                  />
                  <button
                    type="button"
                    onClick={handlePrepareOverwrite}
                    disabled={!targetInput.trim() || isInspecting}
                    className="px-4 py-2 rounded-lg border border-[#143627]/25 bg-white hover:bg-[#F4F3EC] text-xs font-semibold text-[#143627] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-50"
                  >
                    {isInspecting ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <RefreshCw className="w-3.5 h-3.5" />
                    )}
                    Inspect &amp; Sync
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Explicit Confirmation Modal for Modifying Existing Presentation */}
      {pendingOverwrite && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="confirm-overwrite-title"
        >
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#143627]/20 shadow-2xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FDF2EE] text-[#A24B2C] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 id="confirm-overwrite-title" className="font-display text-base font-bold text-[#143627]">
                  Confirm Replacing Existing Slides?
                </h3>
                <p className="text-xs text-[#45514C] mt-1 leading-relaxed">
                  You are about to replace all{' '}
                  <span className="font-semibold text-[#143627]">
                    {pendingOverwrite.existingSlideCount} existing slide(s)
                  </span>{' '}
                  in{' '}
                  <span className="font-semibold text-[#143627]">
                    “{pendingOverwrite.title}”
                  </span>{' '}
                  with the 12-slide Urban Greening Projects deck. This action modifies your Google
                  Slides file and cannot be undone automatically.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setPendingOverwrite(null)}
                disabled={isReplacing}
                className="px-4 py-2 rounded-lg border border-[#143627]/20 text-xs font-semibold text-[#35403B] hover:bg-[#F4F3EC] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmOverwrite}
                disabled={isReplacing}
                className="px-4 py-2 rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
              >
                {isReplacing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Confirm Replace Slides
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
