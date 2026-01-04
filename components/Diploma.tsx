export default function Diploma() {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-lg"
    >
      {/* Diploma Scroll */}
      <ellipse
        cx="50"
        cy="50"
        rx="25"
        ry="35"
        fill="#F5F5DC"
        stroke="#D4AF37"
        strokeWidth="1"
      />
      
      {/* Scroll Top Edge */}
      <ellipse
        cx="50"
        cy="20"
        rx="25"
        ry="8"
        fill="#E8E8D0"
      />
      
      {/* Scroll Bottom Edge */}
      <ellipse
        cx="50"
        cy="80"
        rx="25"
        ry="8"
        fill="#E8E8D0"
      />
      
      {/* Red Ribbon */}
      <g>
        {/* Ribbon Band */}
        <rect
          x="30"
          y="45"
          width="40"
          height="10"
          fill="#DC2626"
          rx="2"
        />
        
        {/* Ribbon Knot */}
        <path
          d="M 40 45 Q 50 40 60 45 Q 50 50 40 45"
          fill="#DC2626"
        />
        
        {/* Left Ribbon End */}
        <path
          d="M 30 50 L 25 55 L 30 60 L 30 50 Z"
          fill="#DC2626"
        />
        
        {/* Right Ribbon End */}
        <path
          d="M 70 50 L 75 55 L 70 60 L 70 50 Z"
          fill="#DC2626"
        />
      </g>
      
      {/* Decorative Lines on Scroll */}
      <line x1="40" y1="35" x2="60" y2="35" stroke="#D4AF37" strokeWidth="0.5" opacity="0.5" />
      <line x1="40" y1="50" x2="60" y2="50" stroke="#D4AF37" strokeWidth="0.5" opacity="0.5" />
      <line x1="40" y1="65" x2="60" y2="65" stroke="#D4AF37" strokeWidth="0.5" opacity="0.5" />
    </svg>
  )
}

