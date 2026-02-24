export function stripEmoji(text: string): string {
  return text.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}]/gu, '');
}

export function stripUnsupportedChars(text: string): string {
  // Allow letters, numbers, spaces, common punctuation
  return text.replace(/[^a-zA-Z0-9\s\-.,&'!?]/g, '');
}

export function validateEngravingText(text: string, maxLength: number): { valid: boolean; error?: string; cleaned: string } {
  const noEmoji = stripEmoji(text);
  const cleaned = stripUnsupportedChars(noEmoji);
  
  if (cleaned !== text) {
    return { valid: false, error: 'Some characters were removed. Only letters, numbers, and basic punctuation are supported.', cleaned };
  }
  if (cleaned.length > maxLength) {
    return { valid: false, error: `Maximum ${maxLength} characters allowed.`, cleaned: cleaned.slice(0, maxLength) };
  }
  return { valid: true, cleaned };
}

export function validateMonogram(letters: string[]): { valid: boolean; error?: string; formatted: string } {
  const cleaned = letters.map(l => stripUnsupportedChars(stripEmoji(l)).replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase());
  const formatted = cleaned.join('');
  if (formatted.length > 0 && formatted.length < 3) {
    return { valid: false, error: 'Please enter all three initials for your monogram.', formatted };
  }
  return { valid: true, formatted };
}

export const BIRTHSTONES = [
  { month: 'January', name: 'Garnet', color: '#9B2335', surcharge: 5 },
  { month: 'February', name: 'Amethyst', color: '#9966CC', surcharge: 5 },
  { month: 'March', name: 'Aquamarine', color: '#7FFFD4', surcharge: 8 },
  { month: 'April', name: 'Diamond', color: '#E8F4F8', surcharge: 15 },
  { month: 'May', name: 'Emerald', color: '#50C878', surcharge: 10 },
  { month: 'June', name: 'Pearl', color: '#F5F5F0', surcharge: 8 },
  { month: 'July', name: 'Ruby', color: '#E0115F', surcharge: 10 },
  { month: 'August', name: 'Peridot', color: '#ADFF2F', surcharge: 5 },
  { month: 'September', name: 'Sapphire', color: '#0F52BA', surcharge: 10 },
  { month: 'October', name: 'Opal', color: '#A8C3BC', surcharge: 8 },
  { month: 'November', name: 'Topaz', color: '#FFC87C', surcharge: 5 },
  { month: 'December', name: 'Turquoise', color: '#40E0D0', surcharge: 5 },
];

export const CHAIN_LENGTHS = [
  { value: '14in', label: '14"', description: 'Choker' },
  { value: '16in', label: '16"', description: 'Collarbone' },
  { value: '18in', label: '18"', description: 'Standard' },
  { value: '20in', label: '20"', description: 'Below collarbone' },
  { value: '24in', label: '24"', description: 'Long' },
];
