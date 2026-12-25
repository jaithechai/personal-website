// Stops a self-playing demo (WCAG 2.2.2).
export default function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="pb-demo-pause" onClick={onToggle}>
      {paused ? "PLAY" : "PAUSE"}
    </button>
  );
}
