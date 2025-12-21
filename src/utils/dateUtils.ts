// Calculate years of experience from start date
export const calculateExperience = (startDate: string): string => {
  const start = new Date(startDate);
  const now = new Date();
  
  const diffTime = Math.abs(now.getTime() - start.getTime());
  const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);
  
  return diffYears.toFixed(1);
};

// Start date: October 2022 (when you started at Pantech ProEd)
export const CAREER_START_DATE = '2022-10-01';

export const getExperienceText = (): string => {
  const years = calculateExperience(CAREER_START_DATE);
  return `${years}+ years`;
};