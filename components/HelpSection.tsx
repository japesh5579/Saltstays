export default function HelpSection() {
  return (
    <div className="help">
      <div className="help-title">Need help with your booking?</div>
      <div className="help-buttons">
        <button className="wa-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 0 0 3.8 17L2 22l5.2-1.7a11 11 0 0 0 13.3-16.8zM12 20a8.3 8.3 0 0 1-4.3-1.2l-.3-.2-3.1 1 1-3-.2-.3A8.3 8.3 0 1 1 12 20zm4.8-6.2c-.3-.1-1.5-.8-1.8-.9s-.4-.1-.6.1c-.2.3-.7.9-.9 1.1s-.3.2-.6.1c-1.6-.8-2.7-1.4-3.8-3.2-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5-.1-.1-.6-1.3-.8-1.8s-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4z"/></svg>
          WhatsApp
        </button>
        <button className="call-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.5 2.1L7.9 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.8.6A2 2 0 0 1 22 16.9z"/></svg>
          Call +91 98765 43210
        </button>
      </div>
    </div>
  );
}
