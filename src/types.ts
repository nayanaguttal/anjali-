export interface RoutingResult {
  department: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  summary: string;
  explanation: string;
  nextSteps: string[];
  contactInfo: {
    type: string;
    value: string;
    label: string;
  }[];
}

export const DEPARTMENTS = [
  "Public Works & Infrastructure",
  "Police Department (Non-Emergency)",
  "Fire & Rescue Services",
  "Social & Human Services",
  "Parks & Recreation",
  "Planning & Zoning",
  "Health Department",
  "Sanitation & Waste Management",
  "Education & Schools",
  "Transportation & Transit"
];
