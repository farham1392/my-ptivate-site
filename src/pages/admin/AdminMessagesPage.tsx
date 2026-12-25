import { AdminLayout } from '../../components/AdminLayout';
import type { AdminRoute, ContactMessage } from '../../types';

interface AdminMessagesPageProps {
  messages: ContactMessage[];
  loading: boolean;
  unreadCount: number;
  onNavigate: (route: AdminRoute | 'home') => void;
  onOpenMessage: (msg: ContactMessage) => void;
  onSignOut: () => void;
}

function formatMessageDate(msg: ContactMessage): string {
  const ts = msg.createdAt;
  if (!ts || typeof ts.toDate !== 'function') return '—';
  return ts.toDate().toLocaleDateString('en-CA');
}

function statusLabel(status: ContactMessage['status']): string {
  if (status === 'unread') return 'خوانده‌نشده';
  if (status === 'replied') return 'پاسخ داده‌شده';
  return 'خوانده‌شده';
}

export function AdminMessagesPage({
  messages,
  loading,
  unreadCount,
  onNavigate,
  onOpenMessage,
  onSignOut,
}: AdminMessagesPageProps) {
  return (
    <AdminLayout
      title="پیام‌ها"
      activeNav="messages"
      unreadCount={unreadCount}
      onNavigate={onNavigate}
      onSignOut={onSignOut}
    >
      {loading ? (
        <p className="text-body-fa text-ink-soft">در حال بارگذاری پیام‌ها...</p>
      ) : messages.length === 0 ? (
        <div className="bg-surface border border-line rounded-lg p-xl text-center">
          <p className="text-body-fa text-ink-soft">پیامی نرسیده.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-md">
          {messages.map((msg) => {
            const isUnread = msg.status === 'unread';
            const isEn = msg.language === 'en';
            return (
              <article
                key={msg.id}
                onClick={() => onOpenMessage(msg)}
                className={`cursor-pointer bg-surface border border-line rounded-lg p-md flex flex-col gap-sm transition-colors hover:border-gold ${
                  isUnread ? 'border-s-2 border-s-gold' : ''
                }`}
              >
                <header className="flex flex-wrap items-center justify-between gap-md">
                  <div className="flex flex-wrap items-center gap-sm">
                    <h2 className="text-body-fa font-semibold text-ink">
                      {msg.senderName}
                    </h2>
                    <span className="text-meta-latin text-ink-soft" dir="ltr">
                      {msg.senderEmail}
                    </span>
                  </div>
                  <span
                    className={`text-label-fa ${
                      isUnread ? 'text-gold-ink font-medium' : 'text-ink-soft'
                    }`}
                  >
                    {statusLabel(msg.status)}
                  </span>
                </header>

                <p
                  dir={isEn ? 'ltr' : 'rtl'}
                  className={`text-ink-soft line-clamp-1 ${
                    isEn ? 'text-body-en' : 'text-body-fa'
                  }`}
                >
                  {msg.body}
                </p>

                <footer className="flex items-center justify-between pt-xs">
                  <span
                    className={
                      isEn ? 'text-label-en text-ink-soft' : 'text-label-fa text-ink-soft'
                    }
                    dir={isEn ? 'ltr' : 'rtl'}
                  >
                    {isEn ? 'English' : 'فارسی'}
                  </span>
                  <span className="text-meta-latin text-ink-soft tabular-nums" dir="ltr">
                    {formatMessageDate(msg)}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>
      )}
    </AdminLayout>
  );
}
