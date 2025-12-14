/**
 * NeonFlame UI - CommonJS Entry Point
 */

module.exports = {
  css: './dist/flames-ui.css',
  cssMin: './dist/flames-ui.min.css',
}

module.exports.preset = require('./src/tailwind-preset.cjs')
module.exports.plugin = require('./src/tailwind-plugin.cjs')
