export default function CursorEyes() {
  return (
    <span className="cursor-eyes" aria-hidden="true">
      {[0, 1].map((index) => (
        <span key={index} className="cursor-eye">
          <span className="cursor-eye-pupil" />
        </span>
      ))}
    </span>
  );
}
