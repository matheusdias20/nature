export default function IconeSeta({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`botao-seta ${className}`}
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}
