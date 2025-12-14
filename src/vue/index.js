/**
 * NeonFlame UI - Vue 3 Components
 * Pre-styled Vue components using NeonFlame UI
 */

import { h, defineComponent, ref, computed } from 'vue'

// Button Component
export const FlamesButton = defineComponent({
  name: 'FlamesButton',
  props: {
    variant: { type: String, default: 'neon' },
    size: { type: String, default: 'md' },
    disabled: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const classes = computed(() => {
      const base = 'flames-btn'
      const variant = `flames-btn-${props.variant}`
      const size = props.size !== 'md' ? `flames-btn-${props.size}` : ''
      return [base, variant, size].filter(Boolean).join(' ')
    })
    
    return () => h('button', {
      class: classes.value,
      disabled: props.disabled,
    }, slots.default?.())
  }
})

// Card Components
export const FlamesCard = defineComponent({
  name: 'FlamesCard',
  props: {
    hover: { type: Boolean, default: false },
    neon: { type: String, default: null },
  },
  setup(props, { slots }) {
    const classes = computed(() => {
      if (props.neon) return `flames-card-neon-${props.neon}`
      if (props.hover) return 'flames-card-hover'
      return 'flames-card'
    })
    
    return () => h('div', { class: classes.value }, slots.default?.())
  }
})

export const FlamesCardHeader = defineComponent({
  name: 'FlamesCardHeader',
  setup(_, { slots }) {
    return () => h('div', { class: 'flames-card-header' }, slots.default?.())
  }
})

export const FlamesCardBody = defineComponent({
  name: 'FlamesCardBody',
  setup(_, { slots }) {
    return () => h('div', { class: 'flames-card-body' }, slots.default?.())
  }
})

export const FlamesCardFooter = defineComponent({
  name: 'FlamesCardFooter',
  setup(_, { slots }) {
    return () => h('div', { class: 'flames-card-footer' }, slots.default?.())
  }
})

// Input Component
export const FlamesInput = defineComponent({
  name: 'FlamesInput',
  props: {
    modelValue: { type: [String, Number], default: '' },
    type: { type: String, default: 'text' },
    size: { type: String, default: 'md' },
    error: { type: Boolean, default: false },
    success: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const classes = computed(() => {
      const base = 'flames-input'
      const size = props.size !== 'md' ? `flames-input-${props.size}` : ''
      const error = props.error ? 'flames-input-error' : ''
      const success = props.success ? 'flames-input-success' : ''
      return [base, size, error, success].filter(Boolean).join(' ')
    })
    
    return () => h('input', {
      type: props.type,
      class: classes.value,
      value: props.modelValue,
      onInput: (e) => emit('update:modelValue', e.target.value),
    })
  }
})

// Textarea Component
export const FlamesTextarea = defineComponent({
  name: 'FlamesTextarea',
  props: {
    modelValue: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () => h('textarea', {
      class: 'flames-textarea',
      value: props.modelValue,
      onInput: (e) => emit('update:modelValue', e.target.value),
    })
  }
})

// Select Component
export const FlamesSelect = defineComponent({
  name: 'FlamesSelect',
  props: {
    modelValue: { type: [String, Number], default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, slots }) {
    return () => h('select', {
      class: 'flames-select',
      value: props.modelValue,
      onChange: (e) => emit('update:modelValue', e.target.value),
    }, slots.default?.())
  }
})

// Checkbox Component
export const FlamesCheckbox = defineComponent({
  name: 'FlamesCheckbox',
  props: {
    modelValue: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () => h('input', {
      type: 'checkbox',
      class: 'flames-checkbox',
      checked: props.modelValue,
      onChange: (e) => emit('update:modelValue', e.target.checked),
    })
  }
})

// Toggle Component
export const FlamesToggle = defineComponent({
  name: 'FlamesToggle',
  props: {
    modelValue: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () => h('input', {
      type: 'checkbox',
      class: 'flames-toggle',
      checked: props.modelValue,
      onChange: (e) => emit('update:modelValue', e.target.checked),
    })
  }
})

// Tabs Components
export const FlamesTabs = defineComponent({
  name: 'FlamesTabs',
  setup(_, { slots }) {
    return () => h('div', { class: 'flames-tabs' }, slots.default?.())
  }
})

export const FlamesTab = defineComponent({
  name: 'FlamesTab',
  props: {
    active: { type: Boolean, default: false },
  },
  emits: ['click'],
  setup(props, { emit, slots }) {
    return () => h('button', {
      class: `flames-tab ${props.active ? 'active' : ''}`,
      'aria-selected': props.active,
      onClick: () => emit('click'),
    }, slots.default?.())
  }
})

// Modal Component
export const FlamesModal = defineComponent({
  name: 'FlamesModal',
  props: {
    open: { type: Boolean, default: false },
    size: { type: String, default: 'md' },
  },
  emits: ['close'],
  setup(props, { emit, slots }) {
    return () => {
      if (!props.open) return null
      
      const sizeClass = props.size !== 'md' ? `flames-modal-${props.size}` : ''
      
      return [
        h('div', {
          class: `flames-modal-backdrop ${props.open ? 'show' : ''}`,
          onClick: () => emit('close'),
        }),
        h('div', {
          class: `flames-modal ${sizeClass} ${props.open ? 'show' : ''}`,
        }, [
          h('div', { class: 'flames-modal-content' }, slots.default?.())
        ])
      ]
    }
  }
})

export const FlamesModalHeader = defineComponent({
  name: 'FlamesModalHeader',
  props: {
    closable: { type: Boolean, default: true },
  },
  emits: ['close'],
  setup(props, { emit, slots }) {
    return () => h('div', { class: 'flames-modal-header' }, [
      h('h3', { class: 'flames-modal-title' }, slots.default?.()),
      props.closable && h('button', {
        class: 'flames-modal-close',
        onClick: () => emit('close'),
      }, '×')
    ])
  }
})

export const FlamesModalBody = defineComponent({
  name: 'FlamesModalBody',
  setup(_, { slots }) {
    return () => h('div', { class: 'flames-modal-body' }, slots.default?.())
  }
})

export const FlamesModalFooter = defineComponent({
  name: 'FlamesModalFooter',
  setup(_, { slots }) {
    return () => h('div', { class: 'flames-modal-footer' }, slots.default?.())
  }
})

// Alert Component
export const FlamesAlert = defineComponent({
  name: 'FlamesAlert',
  props: {
    variant: { type: String, default: 'info' },
    title: { type: String, default: '' },
    closable: { type: Boolean, default: false },
  },
  emits: ['close'],
  setup(props, { emit, slots }) {
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ',
    }
    
    return () => h('div', { class: `flames-alert ${props.variant}` }, [
      h('div', { class: 'flames-alert-icon' }, icons[props.variant] || icons.info),
      h('div', { class: 'flames-alert-content' }, [
        props.title && h('div', { class: 'flames-alert-title' }, props.title),
        h('div', { class: 'flames-alert-message' }, slots.default?.()),
      ]),
      props.closable && h('button', {
        class: 'flames-alert-close',
        onClick: () => emit('close'),
      }, '×')
    ])
  }
})

// Sidebar Components
export const FlamesSidebar = defineComponent({
  name: 'FlamesSidebar',
  props: {
    collapsed: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const classes = computed(() => {
      return `flames-sidebar ${props.collapsed ? 'flames-sidebar-collapsed' : ''}`
    })
    return () => h('aside', { class: classes.value }, slots.default?.())
  }
})

export const FlamesSidebarLink = defineComponent({
  name: 'FlamesSidebarLink',
  props: {
    href: { type: String, default: '#' },
    active: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    return () => h('a', {
      href: props.href,
      class: `flames-sidebar-link ${props.active ? 'active' : ''}`,
      'aria-current': props.active ? 'page' : null,
    }, slots.default?.())
  }
})

// Plugin installer
export default {
  install(app) {
    app.component('FlamesButton', FlamesButton)
    app.component('FlamesCard', FlamesCard)
    app.component('FlamesCardHeader', FlamesCardHeader)
    app.component('FlamesCardBody', FlamesCardBody)
    app.component('FlamesCardFooter', FlamesCardFooter)
    app.component('FlamesInput', FlamesInput)
    app.component('FlamesTextarea', FlamesTextarea)
    app.component('FlamesSelect', FlamesSelect)
    app.component('FlamesCheckbox', FlamesCheckbox)
    app.component('FlamesToggle', FlamesToggle)
    app.component('FlamesTabs', FlamesTabs)
    app.component('FlamesTab', FlamesTab)
    app.component('FlamesModal', FlamesModal)
    app.component('FlamesModalHeader', FlamesModalHeader)
    app.component('FlamesModalBody', FlamesModalBody)
    app.component('FlamesModalFooter', FlamesModalFooter)
    app.component('FlamesAlert', FlamesAlert)
    app.component('FlamesSidebar', FlamesSidebar)
    app.component('FlamesSidebarLink', FlamesSidebarLink)
  }
}
