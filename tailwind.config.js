/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind reads class names from these files and generates the CSS once.
  // pearkit is scanned too so the components inside it get their utilities.
  content: [
    './src/renderer/index.html',
    './src/renderer/**/*.{ts,tsx}',
    './node_modules/pearkit/src/**/*.{ts,tsx}',
    './node_modules/pearkit/lib/**/*.js',
  ],
  presets: [require('nativewind/preset'), require('pearkit/tailwind-preset')],
}
