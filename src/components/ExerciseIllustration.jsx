// Ilustrasi SVG per gerakan — tambahkan ke src/components/ExerciseIllustration.jsx

const illustrations = {
  // === LEGS & CORE ===
  "e4": ( // Back Squat
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect x="4" y="16" width="48" height="3.5" rx="1.75" fill="#4ECDC4" opacity="0.7"/>
      <rect x="2" y="13" width="5" height="9" rx="2" fill="#4ECDC4"/>
      <rect x="49" y="13" width="5" height="9" rx="2" fill="#4ECDC4"/>
      <circle cx="28" cy="9" r="5" fill="#ccc"/>
      <line x1="28" y1="14" x2="26" y2="27" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="14" y1="17.5" x2="26" y2="21" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="42" y1="17.5" x2="30" y2="21" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="26" y1="27" x2="16" y2="40" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="26" y1="27" x2="36" y2="40" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="16" y1="40" x2="14" y2="52" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="36" y1="40" x2="38" y2="52" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="10" y1="52" x2="18" y2="54" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="34" y1="52" x2="42" y2="54" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="50" y1="26" x2="50" y2="42" stroke="#4ECDC4" strokeWidth="1" strokeDasharray="2 2"/>
      <path d="M47 40 L50 44 L53 40" stroke="#4ECDC4" strokeWidth="1" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  "e5": ( // Weighted Lunges
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <circle cx="24" cy="7" r="5" fill="#ccc"/>
      <line x1="24" y1="12" x2="24" y2="26" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="24" y1="15" x2="13" y2="24" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="24" y1="15" x2="35" y2="24" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="8" y="22" width="9" height="3" rx="1.5" fill="#4ECDC4"/>
      <rect x="7" y="20" width="3" height="7" rx="1.5" fill="#4ECDC4"/>
      <rect x="17" y="20" width="3" height="7" rx="1.5" fill="#4ECDC4"/>
      <rect x="30" y="22" width="9" height="3" rx="1.5" fill="#4ECDC4"/>
      <rect x="29" y="20" width="3" height="7" rx="1.5" fill="#4ECDC4"/>
      <rect x="38" y="20" width="3" height="7" rx="1.5" fill="#4ECDC4"/>
      <line x1="24" y1="26" x2="13" y2="37" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="13" y1="37" x2="9" y2="50" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="9" y1="50" x2="5" y2="52" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="24" y1="26" x2="33" y2="37" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="33" y1="37" x2="37" y2="50" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="37" y1="50" x2="43" y2="52" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="33" cy="37" r="2.5" fill="#0d1a24" stroke="#4ECDC4" strokeWidth="1"/>
      <line x1="4" y1="53" x2="52" y2="53" stroke="#1a3040" strokeWidth="1.5"/>
    </svg>
  ),
  "e6": ( // Russian Twist
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <line x1="4" y1="50" x2="52" y2="50" stroke="#1a3040" strokeWidth="1.5"/>
      <line x1="24" y1="40" x2="10" y2="34" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="10" y1="34" x2="8" y2="46" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="24" y1="40" x2="38" y2="34" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="38" y1="34" x2="42" y2="46" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="24" y1="40" x2="20" y2="24" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="18" cy="19" r="5" fill="#ccc"/>
      <line x1="20" y1="30" x2="36" y2="26" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="34" y="22" width="14" height="4" rx="2" fill="#4ECDC4" opacity="0.8"/>
      <circle cx="34" cy="24" r="3" fill="#4ECDC4"/>
      <circle cx="48" cy="24" r="3" fill="#4ECDC4"/>
      <path d="M26 30 Q36 20 44 28" stroke="#4ECDC4" strokeWidth="1.2" strokeDasharray="2 2" fill="none"/>
      <path d="M41 26 L44 29 L41 31" stroke="#4ECDC4" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <ellipse cx="24" cy="43" rx="5" ry="3" fill="#0d1a24" stroke="#4ECDC4" strokeWidth="0.8"/>
    </svg>
  ),
  "e7": ( // Leg Raises
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect x="2" y="38" width="52" height="4" rx="2" fill="#1a3040"/>
      <line x1="10" y1="36" x2="32" y2="36" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="7" cy="34" r="5" fill="#ccc"/>
      <line x1="14" y1="36" x2="14" y2="42" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="22" y1="36" x2="22" y2="42" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="32" cy="36" r="3" fill="#0d1a24" stroke="#ccc" strokeWidth="1.2"/>
      <line x1="32" y1="36" x2="36" y2="20" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="36" y1="20" x2="40" y2="12" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="32" y1="36" x2="38" y2="20" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="38" y1="20" x2="44" y2="12" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <rect x="38" y="8" width="10" height="3" rx="1.5" fill="#4ECDC4"/>
      <rect x="37" y="6" width="3" height="7" rx="1.5" fill="#4ECDC4"/>
      <rect x="48" y="6" width="3" height="7" rx="1.5" fill="#4ECDC4"/>
      <line x1="48" y1="32" x2="48" y2="16" stroke="#4ECDC4" strokeWidth="1" strokeDasharray="2 2"/>
      <path d="M45 18 L48 14 L51 18" stroke="#4ECDC4" strokeWidth="1" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  // === UPPER BODY ===
  "e1": ( // Bent-Over Row
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <line x1="4" y1="52" x2="52" y2="52" stroke="#1a3040" strokeWidth="1.5"/>
      <circle cx="40" cy="18" r="5" fill="#ccc"/>
      <line x1="36" y1="22" x2="24" y2="34" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="24" cy="34" r="3" fill="#0d1a24" stroke="#ccc" strokeWidth="1.2"/>
      <line x1="30" y1="26" x2="22" y2="34" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="22" y1="34" x2="14" y2="26" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="8" y="22" width="10" height="3" rx="1.5" fill="#4ECDC4" opacity="0.8"/>
      <rect x="7" y="20" width="3" height="7" rx="2" fill="#4ECDC4"/>
      <rect x="18" y="20" width="3" height="7" rx="2" fill="#4ECDC4"/>
      <line x1="24" y1="34" x2="20" y2="46" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="24" y1="34" x2="30" y2="46" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="20" y1="46" x2="16" y2="52" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="30" y1="46" x2="34" y2="52" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="30" y1="26" x2="42" y2="26" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 36 Q16 30 14 26" stroke="#4ECDC4" strokeWidth="0.8" strokeDasharray="2 2" fill="none"/>
      <path d="M11 27 L14 24 L17 27" stroke="#4ECDC4" strokeWidth="1" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  "e2": ( // Floor Press
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect x="2" y="44" width="52" height="4" rx="2" fill="#1a3040"/>
      <line x1="8" y1="42" x2="40" y2="42" stroke="#ccc" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="46" cy="40" r="5" fill="#ccc"/>
      <line x1="16" y1="42" x2="12" y2="32" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="28" y1="42" x2="32" y2="32" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="6" y="28" width="40" height="3.5" rx="1.75" fill="#4ECDC4" opacity="0.8"/>
      <rect x="3" y="25" width="5" height="9" rx="2" fill="#4ECDC4"/>
      <rect x="48" y="25" width="5" height="9" rx="2" fill="#4ECDC4"/>
      <path d="M50" y1="44" x2="50" y2="34" stroke="#4ECDC4" strokeWidth="1" strokeDasharray="2 2"/>
      <line x1="50" y1="44" x2="50" y2="34" stroke="#4ECDC4" strokeWidth="1" strokeDasharray="2 2"/>
      <path d="M47 36 L50 32 L53 36" stroke="#4ECDC4" strokeWidth="1" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  "e3": ( // Lateral Raise
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <circle cx="28" cy="10" r="5" fill="#ccc"/>
      <line x1="28" y1="15" x2="28" y2="34" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="28" y1="20" x2="6" y2="26" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="28" y1="20" x2="50" y2="26" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="1" y="23" width="7" height="3" rx="1.5" fill="#4ECDC4"/>
      <rect x="0" y="21" width="2.5" height="7" rx="1" fill="#4ECDC4"/>
      <rect x="7.5" y="21" width="2.5" height="7" rx="1" fill="#4ECDC4"/>
      <rect x="48" y="23" width="7" height="3" rx="1.5" fill="#4ECDC4"/>
      <rect x="47" y="21" width="2.5" height="7" rx="1" fill="#4ECDC4"/>
      <rect x="54.5" y="21" width="2.5" height="7" rx="1" fill="#4ECDC4"/>
      <line x1="28" y1="34" x2="23" y2="50" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="28" y1="34" x2="33" y2="50" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="14" y1="51" x2="42" y2="51" stroke="#1a3040" strokeWidth="1.5"/>
      <path d="M14 30 Q10 20 6 26" stroke="#4ECDC4" strokeWidth="0.8" strokeDasharray="2 2" fill="none"/>
      <path d="M42 30 Q46 20 50 26" stroke="#4ECDC4" strokeWidth="0.8" strokeDasharray="2 2" fill="none"/>
    </svg>
  ),
  // === FULL BODY ===
  "e8": ( // Row (same as Bent-Over Row)
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <line x1="4" y1="52" x2="52" y2="52" stroke="#1a3040" strokeWidth="1.5"/>
      <circle cx="40" cy="18" r="5" fill="#ccc"/>
      <line x1="36" y1="22" x2="24" y2="34" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="24" cy="34" r="3" fill="#0d1a24" stroke="#ccc" strokeWidth="1.2"/>
      <line x1="30" y1="26" x2="22" y2="34" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="22" y1="34" x2="14" y2="26" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="8" y="22" width="10" height="3" rx="1.5" fill="#4ECDC4" opacity="0.8"/>
      <rect x="7" y="20" width="3" height="7" rx="2" fill="#4ECDC4"/>
      <rect x="18" y="20" width="3" height="7" rx="2" fill="#4ECDC4"/>
      <line x1="24" y1="34" x2="20" y2="46" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="24" y1="34" x2="30" y2="46" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="20" y1="46" x2="16" y2="52" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="30" y1="46" x2="34" y2="52" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="30" y1="26" x2="42" y2="26" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
  "e9": ( // Squat (same as Back Squat without bar)
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <circle cx="28" cy="9" r="5" fill="#ccc"/>
      <line x1="28" y1="14" x2="26" y2="27" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="14" y1="19" x2="26" y2="21" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="42" y1="19" x2="30" y2="21" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="4" y="16" width="48" height="3.5" rx="1.75" fill="#4ECDC4" opacity="0.7"/>
      <rect x="2" y="13" width="5" height="9" rx="2" fill="#4ECDC4"/>
      <rect x="49" y="13" width="5" height="9" rx="2" fill="#4ECDC4"/>
      <line x1="26" y1="27" x2="16" y2="40" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="26" y1="27" x2="36" y2="40" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="16" y1="40" x2="14" y2="52" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="36" y1="40" x2="38" y2="52" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="10" y1="52" x2="18" y2="54" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="34" y1="52" x2="42" y2="54" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
  "e10": ( // Floor Press duplicate
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect x="2" y="44" width="52" height="4" rx="2" fill="#1a3040"/>
      <line x1="8" y1="42" x2="40" y2="42" stroke="#ccc" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="46" cy="40" r="5" fill="#ccc"/>
      <line x1="16" y1="42" x2="12" y2="32" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="28" y1="42" x2="32" y2="32" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="6" y="28" width="40" height="3.5" rx="1.75" fill="#4ECDC4" opacity="0.8"/>
      <rect x="3" y="25" width="5" height="9" rx="2" fill="#4ECDC4"/>
      <rect x="48" y="25" width="5" height="9" rx="2" fill="#4ECDC4"/>
      <line x1="50" y1="44" x2="50" y2="34" stroke="#4ECDC4" strokeWidth="1" strokeDasharray="2 2"/>
      <path d="M47 36 L50 32 L53 36" stroke="#4ECDC4" strokeWidth="1" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  "e11": ( // Russian Twist duplicate
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <line x1="4" y1="50" x2="52" y2="50" stroke="#1a3040" strokeWidth="1.5"/>
      <line x1="24" y1="40" x2="10" y2="34" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="10" y1="34" x2="8" y2="46" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="24" y1="40" x2="38" y2="34" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="38" y1="34" x2="42" y2="46" stroke="#ccc" strokeWidth="3" strokeLinecap="round"/>
      <line x1="24" y1="40" x2="20" y2="24" stroke="#ccc" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="18" cy="19" r="5" fill="#ccc"/>
      <line x1="20" y1="30" x2="36" y2="26" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="34" y="22" width="14" height="4" rx="2" fill="#4ECDC4" opacity="0.8"/>
      <circle cx="34" cy="24" r="3" fill="#4ECDC4"/>
      <circle cx="48" cy="24" r="3" fill="#4ECDC4"/>
      <ellipse cx="24" cy="43" rx="5" ry="3" fill="#0d1a24" stroke="#4ECDC4" strokeWidth="0.8"/>
    </svg>
  ),
};

// Frenzel illustrations
const frenzelIllustrations = {
  "f1": ( // Glottis Check
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <ellipse cx="28" cy="28" rx="18" ry="22" fill="#1a3040" stroke="#4ECDC4" strokeWidth="1"/>
      <ellipse cx="28" cy="42" rx="10" ry="7" fill="#0d1a24"/>
      <ellipse cx="28" cy="42" rx="10" ry="7" stroke="#4ECDC4" strokeWidth="1" fill="none"/>
      <rect x="20" y="37" width="16" height="3" rx="1.5" fill="#ccc"/>
      <rect x="21" y="47" width="14" height="2.5" rx="1.2" fill="#ccc"/>
      <rect x="24" y="53" width="8" height="5" rx="1.5" fill="#4ECDC4"/>
      <path d="M26 53V51a2 2 0 0 1 4 0v2" stroke="#4ECDC4" strokeWidth="1.5" fill="none"/>
      <circle cx="22" cy="14" r="4" fill="#0d1a24" stroke="#4ECDC4" strokeWidth="1"/>
      <path d="M19 14l2.5 2.5 4-4" stroke="#4ECDC4" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  "f2": ( // Tongue Piston / K-Pop
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <ellipse cx="28" cy="28" rx="18" ry="22" fill="#1a3040" stroke="#3b8bd4" strokeWidth="1"/>
      <path d="M18 42 Q28 46 38 42 Q28 50 18 42Z" fill="#1a3040" stroke="#3b8bd4" strokeWidth="1"/>
      <ellipse cx="28" cy="30" rx="9" ry="5" fill="#3b8bd4" opacity="0.8"/>
      <path d="M18 24 Q28 16 38 24" stroke="#6b8a9a" strokeWidth="1.5" strokeDasharray="3 2" fill="none"/>
      <line x1="28" y1="34" x2="28" y2="26" stroke="#4ECDC4" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M25 27 L28 24 L31 27" stroke="#4ECDC4" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <circle cx="44" cy="14" r="7" fill="#0d1f2d" stroke="#3b8bd4" strokeWidth="1"/>
      <text x="44" y="18" textAnchor="middle" fill="#3b8bd4" fontSize="10" fontWeight="700">K</text>
    </svg>
  ),
  "f3": ( // Dry Frenzel Drill
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <ellipse cx="28" cy="28" rx="17" ry="21" fill="#0e2a1e" stroke="#4ECDC4" strokeWidth="1.2"/>
      <ellipse cx="28" cy="26" rx="4" ry="5" fill="#1a3040"/>
      <rect x="18" y="22" width="7" height="4" rx="2" fill="#4ECDC4" opacity="0.8"/>
      <rect x="31" y="22" width="7" height="4" rx="2" fill="#4ECDC4" opacity="0.8"/>
      <ellipse cx="13" cy="28" rx="4" ry="6" fill="#1a3040" stroke="#4ECDC4" strokeWidth="1"/>
      <text x="5" y="19" fill="#4ECDC4" fontSize="7" opacity="0.8">pop</text>
      <ellipse cx="28" cy="40" rx="7" ry="4" fill="#4ECDC4" opacity="0.6"/>
      <circle cx="44" cy="12" r="7" fill="#4ECDC4"/>
      <text x="44" y="16" textAnchor="middle" fill="#0d1a24" fontSize="9" fontWeight="800">✓</text>
    </svg>
  ),
};

export function getExerciseIllustration(id) {
  return illustrations[id] || null;
}

export function getFrenzelIllustration(id) {
  return frenzelIllustrations[id] || null;
}
