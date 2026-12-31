const angles = { right: 0, left: 180, up: -90, outward: -45, downRight: 45 };

export function Arrow({ direction = 'outward' }: { direction?: keyof typeof angles }) {
  return (
    <span aria-hidden="true" className="arrow">
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 12h17m-8-8 8 8-8 8" transform={`rotate(${angles[direction]} 12 12)`} />
      </svg>
    </span>
  );
}
