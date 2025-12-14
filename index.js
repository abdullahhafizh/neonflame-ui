/**
 * NeonFlame UI - Main Entry Point
 * A futuristic CSS framework with neo-morphism and neon accents
 */

// CSS path for imports
export const css = './dist/flames-ui.css'
export const cssMin = './dist/flames-ui.min.css'

// Re-export Tailwind integrations
export { default as preset } from './src/tailwind-preset.js'
export { default as plugin } from './src/tailwind-plugin.js'

// Default export for convenience
export default {
  css: './dist/flames-ui.css',
  cssMin: './dist/flames-ui.min.css',
}
