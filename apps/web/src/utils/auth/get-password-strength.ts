const PasswordStrengthRules = [
  {
    regex: /.{8,}/,
  },
  {
    regex: /[a-z]/,
  },
  {
    regex: /[A-Z]/,
  },
  {
    regex: /\d/,
  },
  {
    regex: /[^a-zA-Z0-9]/,
  },
] as const;

export type PasswordStrengthLevel = "empty" | "weak" | "medium" | "strong";

export type PasswordStrengthResult = {
  score: number;
  progress: number;
  level: PasswordStrengthLevel;
};

/**
 * Calculates password strength score by counting matched password rules.
 */
export const getPasswordStrength = ({
  password,
}: {
  password: string;
}): PasswordStrengthResult => {
  const normalizedPassword = password || "";
  const score = PasswordStrengthRules.filter(({ regex }) =>
    regex.test(normalizedPassword),
  ).length;

  const progress = (score / PasswordStrengthRules.length) * 100;

  if (!normalizedPassword.length) {
    return {
      score,
      progress,
      level: "empty",
    };
  }

  if (score <= 2) {
    return {
      score,
      progress,
      level: "weak",
    };
  }

  if (score <= 4) {
    return {
      score,
      progress,
      level: "medium",
    };
  }

  return {
    score,
    progress,
    level: "strong",
  };
};
