import { useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../../lib/firebase';
import { ADMIN_EMAIL } from '../../data/defaults';

interface AdminLoginPageProps {
  authError: string;
  signedInEmail?: string | null;
  onBackToSite: () => void;
  onClearError: () => void;
}

export function AdminLoginPage({
  authError,
  signedInEmail,
  onBackToSite,
  onClearError,
}: AdminLoginPageProps) {
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleGoogleSignIn = async () => {
    setLocalError('');
    onClearError();
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = err && typeof err === 'object' && 'code' in err ? String((err as { code?: string }).code) : '';
      if (code !== 'auth/popup-closed-by-user') {
        setLocalError('ورود با حساب گوگل انجام نشد. لطفاً دوباره تلاش کنید.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOutOther = async () => {
    setLocalError('');
    onClearError();
    await signOut(auth);
  };

  const message = authError || localError;

  return (
    <div
      dir="rtl"
      lang="fa"
      className="min-h-screen bg-parchment text-ink flex items-center justify-center p-margin-mobile md:p-margin-desktop font-fa"
    >
      <main className="w-full max-w-[420px] flex flex-col gap-md">
        <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-lg">
          <div className="flex flex-col items-start gap-md">
            <span className="w-6 h-px bg-gold" aria-hidden="true" />
            <h1 className="text-title-fa text-ink">ورود مدیر</h1>
            <p className="text-body-fa text-ink-soft">
              برای مدیریت نوشته‌ها و پاسخ به پیام‌ها، با حساب گوگل مجاز وارد شوید.
            </p>
          </div>

          {signedInEmail && (
            <div className="border-y border-line py-md flex flex-col gap-xs">
              <p className="text-label-fa text-ink-soft">
                حساب فعلی: <span dir="ltr" className="text-meta-latin text-ink">{signedInEmail}</span>
              </p>
              <p className="text-label-fa text-error">
                این حساب مجوز مدیریت ندارد. حساب مدیر مجاز:{' '}
                <span dir="ltr" className="text-meta-latin">{ADMIN_EMAIL}</span>
              </p>
              <button
                type="button"
                onClick={handleSignOutOther}
                className="w-fit text-gold-ink text-label-fa underline underline-offset-[3px] hover:text-ink cursor-pointer pt-xs"
              >
                خروج از این حساب
              </button>
            </div>
          )}

          {message && (
            <p role="alert" className="text-label-fa text-error">
              {message}
            </p>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center h-12 px-lg rounded-md bg-gold text-ink text-label-fa font-medium hover:bg-gold-soft disabled:opacity-60 cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
          >
            {loading ? 'در حال اتصال...' : 'ورود با حساب گوگل'}
          </button>

          <button
            type="button"
            onClick={onBackToSite}
            className="text-gold-ink text-label-fa underline underline-offset-[3px] hover:text-ink w-fit cursor-pointer"
          >
            بازگشت به سایت
          </button>
        </div>
      </main>
    </div>
  );
}
