import { MORSE_CODE_DICT, MORSE_TO_TEXT_DICT } from './morseConstants.js';

export const textToMorse = (text) => {
  return text
    .toUpperCase()
    .split('')
    .map(char => MORSE_CODE_DICT[char] || '')
    .join(' ');
};

export const morseToText = (morse) => {
  return morse
    .split(' ')
    .map(code => MORSE_TO_TEXT_DICT[code] || '')
    .join('');
};
