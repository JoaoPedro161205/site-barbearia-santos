type Props = {
  name: string;
};

export function InitialAvatar({ name }: Props) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <span
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-accent-soft)] text-sm font-bold text-[color:var(--color-accent)]"
      aria-hidden
    >
      {initial}
    </span>
  );
}
