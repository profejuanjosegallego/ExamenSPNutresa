export default function Notification({ notice, onClose }) {
  if (!notice) return null;
  return (
    <div className={`notice ${notice.type}`} role={notice.type === 'error' ? 'alert' : 'status'}>
      <span>{notice.text}</span>
      <button onClick={onClose} aria-label="Cerrar mensaje">×</button>
    </div>
  );
}