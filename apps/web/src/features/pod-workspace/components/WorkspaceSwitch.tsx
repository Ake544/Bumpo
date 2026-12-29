import { cn } from '@/lib/cn';

export function WorkspaceSwitch({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={cn(
        'relative inline-flex h-[26px] w-11 shrink-0 items-center rounded-full border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
        checked ? 'bg-blue' : 'bg-[#CDD2E0]'
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-[3px] block h-5 w-5 rounded-full bg-white',
          checked ? 'left-[21px]' : 'left-[3px]'
        )}
      />
    </button>
  );
}
