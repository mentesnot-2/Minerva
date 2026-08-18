export interface ValidationResult { valid: boolean; message?: string; }
export function required(value: string, label = "Value"): ValidationResult { return value.trim() ? { valid:true } : { valid:false, message:`${label} is required` }; }
export function validEmail(value: string): ValidationResult { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? { valid:true } : { valid:false, message:"Enter a valid email address" }; }
