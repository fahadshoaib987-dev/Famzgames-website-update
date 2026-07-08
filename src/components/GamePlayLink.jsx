export default function GamePlayLink({ game, className, children, onClick, style }) {
  if (game.playUrl) {
    return (
      <a
        href={game.playUrl}
        className={className}
        style={style}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <span
      className={`${className ?? ''} is-coming-soon`.trim()}
      style={style}
      aria-disabled="true"
      title="Coming soon"
    >
      {children}
    </span>
  );
}
