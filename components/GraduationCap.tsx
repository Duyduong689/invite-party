export default function GraduationCap() {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-lg"
    >
      {/* Cap Base */}
      <ellipse
        cx="50"
        cy="45"
        rx="45"
        ry="15"
        fill="#1a1a1a"
      />
      
      {/* Cap Top */}
      <path
        d="M 10 45 Q 50 20 90 45"
        stroke="#1a1a1a"
        strokeWidth="2"
        fill="#1a1a1a"
      />
      
      {/* Cap Button */}
      <circle
        cx="50"
        cy="30"
        r="4"
        fill="#1a1a1a"
      />
      
      {/* Tassel */}
      <g>
        {/* Tassel String */}
        <line
          x1="50"
          y1="30"
          x2="50"
          y2="60"
          stroke="#8B6914"
          strokeWidth="2"
        />
        
        {/* Tassel Top */}
        <ellipse
          cx="50"
          cy="60"
          rx="6"
          ry="4"
          fill="#D4AF37"
        />
        
        {/* Tassel Strands */}
        <line x1="45" y1="64" x2="45" y2="75" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="47" y1="64" x2="47" y2="78" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="50" y1="64" x2="50" y2="80" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="53" y1="64" x2="53" y2="78" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="55" y1="64" x2="55" y2="75" stroke="#D4AF37" strokeWidth="1.5" />
      </g>
    </svg>
  )
}

