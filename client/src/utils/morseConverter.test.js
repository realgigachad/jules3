import { textToMorse, morseToText } from './morseConverter.js';

// Mock the constants since we are running in a simple test environment
// Note: In a real jest setup we would import these, but for this simple test script
// we will verify the logic with known values.

const runTests = () => {
  console.log('Running Morse Converter Tests...');

  const testCases = [
    { input: 'SOS', expected: '... --- ...', func: textToMorse },
    { input: 'HELLO', expected: '.... . .-.. .-.. ---', func: textToMorse },
    { input: '... --- ...', expected: 'SOS', func: morseToText },
    { input: '.... . .-.. .-.. ---', expected: 'HELLO', func: morseToText },
  ];

  let passed = 0;
  testCases.forEach(({ input, expected, func }, index) => {
    const result = func(input);
    if (result === expected) {
      passed++;
    } else {
      console.error(`Test ${index + 1} Failed: Input "${input}" -> Expected "${expected}", Got "${result}"`);
    }
  });

  if (passed === testCases.length) {
    console.log('All Morse Converter tests passed!');
  } else {
    console.error(`${testCases.length - passed} tests failed.`);
    process.exit(1);
  }
};

runTests();
