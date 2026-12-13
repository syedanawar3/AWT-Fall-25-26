function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="panel">
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p className="empty">No courses registered yet.</p>
      ) : (
        <ul>
          {registered.map((c) => (
            <li key={c.code}>
              <span>{c.code} - {c.name} ({c.credits} cr)</span>
              <button onClick={() => onDrop(c.code)} className="btn btn-drop">
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="total">Total credits: {totalCredits} / {MAX_CREDITS}</p>
    </div>
  );
}