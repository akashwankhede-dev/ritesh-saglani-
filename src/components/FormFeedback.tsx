import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { CONTACT } from '../lib/siteData';

export type FeedbackState =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'sending'; message: string }
  | {
      status: 'done';
      delivered: boolean;
      name: string;
      summary: string;
      emailHref: string;
      whatsappHref: string;
    };

export function FormFeedback({ state }: { state: FeedbackState }) {
  if (state.status === 'idle') return null;

  if (state.status === 'error') {
    return (
      <div
        role="alert"
        className="flex items-start gap-2 p-gutter-sm rounded-sm bg-error text-on-error font-body text-body-sm"
      >
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
        <span>{state.message}</span>
      </div>
    );
  }

  if (state.status === 'sending') {
    return (
      <div className="flex items-start gap-2 p-gutter-sm rounded-sm bg-surface-muted text-on-surface border border-border-subtle font-body text-body-sm">
        <Send className="w-4 h-4 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
        <span>{state.message}</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="flex items-start gap-2 p-gutter-sm rounded-sm bg-primary-soft text-on-primary-soft border border-primary font-body text-body-sm"
    >
      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
      <span>
        {state.delivered ? (
          <>
            Thank you, <strong>{state.name}</strong>! {state.summary} has been sent to{' '}
            <strong>{CONTACT.email}</strong>. You can also connect via{' '}
            <a
              href={state.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold"
            >
              WhatsApp
            </a>
            .
          </>
        ) : (
          <>
            Thank you, <strong>{state.name}</strong>! Your inquiry is ready. Click to send via{' '}
            <a href={state.emailHref} className="underline font-bold">
              Email ({CONTACT.email})
            </a>{' '}
            or{' '}
            <a
              href={state.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold"
            >
              WhatsApp
            </a>
            .
          </>
        )}
      </span>
    </div>
  );
}
