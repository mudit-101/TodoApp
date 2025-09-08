export const priorityConfig = {
  critical: { label: "Critical", color: "red" },
  high: { label: "High", color: "orange" },
  medium: { label: "Medium", color: "purple" },
  low: { label: "Low", color: "green" }, // optional
} as const;

// type will be: "critical" | "high" | "medium" | "low"
export type Priority = keyof typeof priorityConfig;

// Strongly typed array of priorities for mapping in JSX
export const priorityKeys: Priority[] = ["critical", "high", "medium", "low"];
