// Native <details>: JS ke bina bhi chalta hai, keyboard-friendly.
export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="acc" open={defaultOpen}>
      <summary>
        <span>{title}</span>
        <span className="acc-icon" aria-hidden />
      </summary>
      <div className="acc-body">{children}</div>
    </details>
  );
}
