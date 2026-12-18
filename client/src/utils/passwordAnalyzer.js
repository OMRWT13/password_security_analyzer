const COMMON = new Set([
  "password", "password123", "123456", "12345678", "123456789",
  "qwerty", "qwerty123", "admin", "admin123", "letmein",
  "welcome", "iloveyou", "abc123", "monkey", "dragon"
]);

const KEYBOARD_PATTERNS = ["qwerty", "asdf", "zxcv", "qaz", "wsx", "edc"];

function hasSequential(value) {
  const s = value.toLowerCase();
  for (let i = 0; i < s.length - 2; i++) {
    const a = s.charCodeAt(i), b = s.charCodeAt(i + 1), c = s.charCodeAt(i + 2);
    if (b === a + 1 && c === b + 1) return true;
    if (b === a - 1 && c === b - 1) return true;
  }
  return false;
}

function hasRepeated(value) {
  return /(.)\1{2,}/.test(value);
}

function hasSimpleSubstitution(value) {
  return /p[a@]ssw[o0]rd|[a@]dm[i1]n|[l1]etme/i.test(value);
}

function labelFor(score) {
  if (score <= 20) return "Very Weak";
  if (score <= 40) return "Weak";
  if (score <= 60) return "Moderate";
  if (score <= 80) return "Strong";
  return "Very Strong";
}

export function analyzePassword(password) {
  const value = password || "";
  const length = value.length;
  const hasLowercase = /[a-z]/.test(value);
  const hasUppercase = /[A-Z]/.test(value);
  const hasNumbers = /\d/.test(value);
  const hasSpecialCharacters = /[^A-Za-z0-9]/.test(value);
  const lower = value.toLowerCase();
  const isCommon = COMMON.has(lower);
  const repeated = hasRepeated(value);
  const sequential = hasSequential(value);
  const keyboard = KEYBOARD_PATTERNS.some((p) => lower.includes(p));
  const substitution = hasSimpleSubstitution(value);

  let lengthScore = Math.min(30, Math.round((length / 16) * 30));
  let typeScore = [hasLowercase, hasUppercase, hasNumbers, hasSpecialCharacters].filter(Boolean).length * 6.25;
  let complexityScore = Math.min(20, Math.max(0, (new Set(value).size / Math.max(length, 1)) * 20));
  let patternScore = 15;
  if (repeated) patternScore -= 5;
  if (sequential) patternScore -= 5;
  if (keyboard) patternScore -= 5;
  patternScore = Math.max(0, patternScore);
  let commonScore = isCommon ? 0 : 10;
  if (substitution) commonScore = Math.min(commonScore, 4);

  let score = Math.round(lengthScore + typeScore + complexityScore + patternScore + commonScore);
  if (!value) score = 0;
  score = Math.max(0, Math.min(100, score));

  const checks = [
    { key: "length", ok: length >= 12, title: "At least 12 characters", detail: length >= 12 ? "Good password length." : "Use 12 or more characters.", recommendation: "Prefer 14–16+ characters." },
    { key: "lower", ok: hasLowercase, title: "Contains lowercase", detail: hasLowercase ? "Lowercase letters detected." : "No lowercase letters detected.", recommendation: "Add lowercase letters." },
    { key: "upper", ok: hasUppercase, title: "Contains uppercase", detail: hasUppercase ? "Uppercase letters detected." : "No uppercase letters detected.", recommendation: "Add uppercase letters." },
    { key: "number", ok: hasNumbers, title: "Contains numbers", detail: hasNumbers ? "Numbers detected." : "No numbers detected.", recommendation: "Add numbers when appropriate." },
    { key: "special", ok: hasSpecialCharacters, title: "Contains special characters", detail: hasSpecialCharacters ? "Special characters detected." : "No special characters detected.", recommendation: "Add symbols such as !, @ or #." },
    { key: "repeat", ok: !repeated, title: "Avoids excessive repetition", detail: repeated ? "Repeated characters detected." : "No excessive repetition detected.", recommendation: "Avoid repeated characters." },
    { key: "sequence", ok: !sequential, title: "Avoids sequential characters", detail: sequential ? "A sequence such as abc or 123 was detected." : "No obvious sequence detected.", recommendation: "Avoid abc, 123 and reverse sequences." },
    { key: "common", ok: !isCommon, title: "Not a common password", detail: isCommon ? "This matches a common demo password." : "Not found in the demo common-password list.", recommendation: "Avoid common words and breached passwords." },
    { key: "keyboard", ok: !keyboard, title: "Avoids keyboard patterns", detail: keyboard ? "A keyboard pattern was detected." : "No obvious keyboard pattern detected.", recommendation: "Avoid patterns such as qwerty or asdf." }
  ];

  const recommendations = checks.filter(c => !c.ok).map(c => c.recommendation);
  if (length >= 16 && recommendations.length === 0) recommendations.push("Keep using unique passwords and a password manager.");
  if (!recommendations.length && value) recommendations.push("No major weaknesses detected by this local analyzer.");

  return {
    score,
    strengthLevel: labelFor(score),
    passwordLength: length,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSpecialCharacters,
    detectedPatterns: [
      isCommon && "common-password",
      repeated && "repeated-characters",
      sequential && "sequential-characters",
      keyboard && "keyboard-pattern",
      substitution && "simple-substitution"
    ].filter(Boolean),
    checks,
    recommendations
  };
}
