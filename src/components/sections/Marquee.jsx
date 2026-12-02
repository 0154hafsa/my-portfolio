export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {Array.from({ length: 2 }).map((_, index) => (
          <span key={index}>
            REACT <b>✳</b> JAVASCRIPT <b>✳</b> RESPONSIVE UI <b>✳</b> ACCESSIBILITY <b>✳</b>
          </span>
        ))}
      </div>
    </div>
  )
}