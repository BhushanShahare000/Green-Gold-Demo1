import { useEffect, useRef } from 'react';

// Native modal behaviour keeps focus inside the dialog and handles Escape.
export default function Dialog({
  children,
  label,
  close,
}: {
  children: React.ReactNode;
  label: string;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={close}
      className="m-auto max-w-[95vw] w-full sm:max-w-lg bg-transparent p-0 rounded-3xl backdrop:bg-[#102319]/60"
    >
      {children}
    </dialog>
  );
}
