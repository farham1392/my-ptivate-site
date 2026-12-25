import { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import {
  fetchMessageReplies,
  sendMessageReply,
  updateMessageStatus,
} from '../../lib/dataService';
import {
  FIELD_LIMITS,
  type AdminRoute,
  type ContactMessage,
  type MessageReply,
} from '../../types';

interface AdminReplyPageProps {
  message: ContactMessage;
  unreadCount: number;
  onNavigate: (route: AdminRoute | 'home') => void;
  onMessagesChanged: () => Promise<void>;
  onSignOut: () => void;
}

export function AdminReplyPage({
  message,
  unreadCount,
  onNavigate,
  onMessagesChanged,
  onSignOut,
}: AdminReplyPageProps) {
  const [replies, setReplies] = useState<MessageReply[]>([]);
  const [loadingReplies, setLoadingReplies] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const isEn = message.language === 'en';

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoadingReplies(true);
      try {
        const list = await fetchMessageReplies(message.id);
        if (active) setReplies(list);
        if (message.status === 'unread') {
          await updateMessageStatus(message.id, 'read');
          await onMessagesChanged();
        }
      } catch {
        if (active) setError('بارگذاری گفتگو انجام نشد.');
      } finally {
        if (active) setLoadingReplies(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [message.id, message.status, onMessagesChanged]);

  const handleSendReply = async () => {
    if (!replyText.trim()) return;
    setSending(true);
    setStatus('');
    setError('');
    try {
      await sendMessageReply(message.id, replyText);
      const updatedReplies = await fetchMessageReplies(message.id);
      setReplies(updatedReplies);
      setReplyText('');
      await onMessagesChanged();
      setStatus('پاسخ ثبت شد.');
    } catch {
      setError('ارسال پاسخ انجام نشد.');
    } finally {
      setSending(false);
    }
  };

  const dateText =
    message.createdAt && typeof message.createdAt.toDate === 'function'
      ? message.createdAt.toDate().toLocaleDateString('en-CA')
      : '—';

  return (
    <AdminLayout
      title={message.senderName}
      activeNav="messages"
      unreadCount={unreadCount}
      onNavigate={onNavigate}
      onSignOut={onSignOut}
      headerAction={
        <button
          type="button"
          disabled={sending || !replyText.trim()}
          onClick={handleSendReply}
          className="inline-flex items-center justify-center h-11 px-lg rounded-md bg-gold text-ink text-label-fa font-medium hover:bg-gold-soft disabled:opacity-60 cursor-pointer transition-colors"
        >
          {sending ? 'در حال ارسال...' : 'فرستادن پاسخ'}
        </button>
      }
    >
      {/* Thread Meta */}
      <div className="flex flex-wrap items-center gap-md pb-md border-b border-line">
        <span className="text-meta-latin text-ink-soft" dir="ltr">
          {message.senderEmail}
        </span>
        <span className={isEn ? 'text-label-en text-ink-soft' : 'text-label-fa text-ink-soft'}>
          {isEn ? 'English' : 'فارسی'}
        </span>
        <span className="text-meta-latin text-ink-soft tabular-nums" dir="ltr">
          {dateText}
        </span>
      </div>

      {/* Visitor Bubble */}
      <div className="bg-parchment-deep rounded-lg p-lg max-w-[65ch]">
        <p
          dir={isEn ? 'ltr' : 'rtl'}
          className={`text-ink text-pretty whitespace-pre-wrap ${
            isEn ? 'text-body-en' : 'text-body-fa'
          }`}
        >
          {message.body}
        </p>
      </div>

      {/* Previous Replies */}
      {loadingReplies ? (
        <p className="text-label-fa text-ink-soft">در حال بررسی پاسخ‌های قبلی...</p>
      ) : (
        replies.map((reply) => (
          <div
            key={reply.id}
            className="bg-surface border border-line rounded-lg p-lg max-w-[65ch] self-end"
          >
            <p
              dir={isEn ? 'ltr' : 'rtl'}
              className={`text-ink text-pretty whitespace-pre-wrap ${
                isEn ? 'text-body-en' : 'text-body-fa'
              }`}
            >
              {reply.body}
            </p>
          </div>
        ))
      )}

      {status && <p role="status" className="text-label-fa text-gold-ink font-medium">{status}</p>}
      {error && <p role="alert" className="text-label-fa text-error">{error}</p>}

      {/* Reply Textarea */}
      <label className="flex flex-col gap-xs pt-md">
        <span className="text-label-fa font-medium text-ink">پاسخ</span>
        <textarea
          maxLength={FIELD_LIMITS.MESSAGE_BODY}
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          dir={isEn ? 'ltr' : 'rtl'}
          placeholder={
            isEn ? 'Write your reply in English...' : 'پاسخ را به زبان همین گفتگو بنویس.'
          }
          className={`min-h-[140px] p-md rounded-md bg-surface border border-line text-ink placeholder:text-ink-soft/60 focus:border-gold-ink focus:outline-none ${
            isEn ? 'text-body-en' : 'text-body-fa'
          }`}
        />
        <span className="text-label-fa text-ink-soft">این پاسخ در همان رشته می‌ماند.</span>
      </label>

      <div>
        <button
          type="button"
          onClick={() => onNavigate('admin-messages')}
          className="text-gold-ink text-label-fa underline underline-offset-[3px] hover:text-ink cursor-pointer"
        >
          بازگشت به پیام‌ها
        </button>
      </div>
    </AdminLayout>
  );
}
