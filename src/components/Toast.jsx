export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 px-gutter-md py-3 rounded-lg bg-surface-container-high border border-secondary-container/60 text-on-surface font-body text-label-lg flex items-center gap-gutter-sm">
      <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
        check_circle
      </span>
      <span>{message}</span>
    </div>
  );
}
