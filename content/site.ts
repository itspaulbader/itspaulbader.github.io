import cv from './cv.json';

export const contact = { email: cv.email, linkedin: cv.linkedin };
export const experience = cv.experience.map(job => ({ ...job, dates: job.years }));
export { cv };
