/**
 * NeonFlame UI - TypeScript Definitions
 */

import type { Config } from 'tailwindcss'
import type { PluginCreator } from 'tailwindcss/types/config'

/** CSS file path */
export declare const css: string

/** Minified CSS file path */
export declare const cssMin: string

/** Tailwind CSS Preset */
export declare const preset: Partial<Config>

/** Tailwind CSS Plugin */
export declare const plugin: PluginCreator

/** Default export */
declare const _default: {
  css: string
  cssMin: string
}

export default _default

/** Tailwind preset (for direct import) */
export declare const flamesPreset: Partial<Config>

/** Tailwind plugin (for direct import) */
export declare const flamesPlugin: PluginCreator
