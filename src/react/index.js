/**
 * NeonFlame UI - React Components
 * Pre-styled React components using NeonFlame UI
 */

import React from 'react'

// Button Component
export function Button({ 
  children, 
  variant = 'neon', 
  size = 'md', 
  className = '', 
  disabled = false,
  ...props 
}) {
  const baseClass = 'flames-btn'
  const variantClass = `flames-btn-${variant}`
  const sizeClass = size !== 'md' ? `flames-btn-${size}` : ''
  
  return (
    <button 
      className={`${baseClass} ${variantClass} ${sizeClass} ${className}`.trim()}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

// Card Component
export function Card({ 
  children, 
  hover = false, 
  neon = null,
  className = '', 
  ...props 
}) {
  let cardClass = 'flames-card'
  if (hover) cardClass = 'flames-card-hover'
  if (neon) cardClass = `flames-card-neon-${neon}`
  
  return (
    <div className={`${cardClass} ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '', ...props }) {
  return (
    <div className={`flames-card-header ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export function CardBody({ children, className = '', ...props }) {
  return (
    <div className={`flames-card-body ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className = '', ...props }) {
  return (
    <div className={`flames-card-footer ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

// Input Component
export function Input({ 
  type = 'text', 
  size = 'md', 
  error = false,
  success = false,
  className = '', 
  ...props 
}) {
  let inputClass = 'flames-input'
  if (size !== 'md') inputClass += ` flames-input-${size}`
  if (error) inputClass += ' flames-input-error'
  if (success) inputClass += ' flames-input-success'
  
  return (
    <input 
      type={type}
      className={`${inputClass} ${className}`.trim()}
      {...props}
    />
  )
}

// Textarea Component
export function Textarea({ className = '', ...props }) {
  return (
    <textarea className={`flames-textarea ${className}`.trim()} {...props} />
  )
}

// Select Component
export function Select({ children, className = '', ...props }) {
  return (
    <select className={`flames-select ${className}`.trim()} {...props}>
      {children}
    </select>
  )
}

// Checkbox Component
export function Checkbox({ className = '', ...props }) {
  return (
    <input 
      type="checkbox" 
      className={`flames-checkbox ${className}`.trim()} 
      {...props} 
    />
  )
}

// Radio Component
export function Radio({ className = '', ...props }) {
  return (
    <input 
      type="radio" 
      className={`flames-radio ${className}`.trim()} 
      {...props} 
    />
  )
}

// Toggle Component
export function Toggle({ className = '', ...props }) {
  return (
    <input 
      type="checkbox" 
      className={`flames-toggle ${className}`.trim()} 
      {...props} 
    />
  )
}

// Label Component
export function Label({ children, className = '', ...props }) {
  return (
    <label className={`flames-label ${className}`.trim()} {...props}>
      {children}
    </label>
  )
}

// FormGroup Component
export function FormGroup({ children, className = '', ...props }) {
  return (
    <div className={`flames-form-group ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

// Badge Component
export function Badge({ 
  children, 
  variant = 'cyan', 
  className = '', 
  ...props 
}) {
  return (
    <span 
      className={`flames-bg-${variant}-10 flames-text-${variant} px-2 py-1 rounded-md text-xs font-medium ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  )
}

// Tabs Component
export function Tabs({ children, className = '', ...props }) {
  return (
    <div className={`flames-tabs ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export function Tab({ 
  children, 
  active = false, 
  className = '', 
  ...props 
}) {
  return (
    <button 
      className={`flames-tab ${active ? 'active' : ''} ${className}`.trim()}
      aria-selected={active}
      {...props}
    >
      {children}
    </button>
  )
}

// Sidebar Components
export function Sidebar({ children, collapsed = false, className = '', ...props }) {
  return (
    <aside 
      className={`flames-sidebar ${collapsed ? 'flames-sidebar-collapsed' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </aside>
  )
}

export function SidebarLink({ 
  children, 
  active = false, 
  href = '#',
  className = '', 
  ...props 
}) {
  return (
    <a 
      href={href}
      className={`flames-sidebar-link ${active ? 'active' : ''} ${className}`.trim()}
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      {children}
    </a>
  )
}

// Modal Component
export function Modal({ 
  children, 
  open = false, 
  onClose,
  size = 'md',
  className = '', 
  ...props 
}) {
  if (!open) return null
  
  const sizeClass = size !== 'md' ? `flames-modal-${size}` : ''
  
  return (
    <>
      <div 
        className={`flames-modal-backdrop ${open ? 'show' : ''}`}
        onClick={onClose}
      />
      <div 
        className={`flames-modal ${sizeClass} ${open ? 'show' : ''} ${className}`.trim()}
        {...props}
      >
        <div className="flames-modal-content">
          {children}
        </div>
      </div>
    </>
  )
}

export function ModalHeader({ children, onClose, className = '', ...props }) {
  return (
    <div className={`flames-modal-header ${className}`.trim()} {...props}>
      <h3 className="flames-modal-title">{children}</h3>
      {onClose && (
        <button className="flames-modal-close" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  )
}

export function ModalBody({ children, className = '', ...props }) {
  return (
    <div className={`flames-modal-body ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export function ModalFooter({ children, className = '', ...props }) {
  return (
    <div className={`flames-modal-footer ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

// Alert Component
export function Alert({ 
  children, 
  variant = 'info',
  title,
  onClose,
  className = '', 
  ...props 
}) {
  return (
    <div className={`flames-alert ${variant} ${className}`.trim()} {...props}>
      <div className="flames-alert-icon">
        {variant === 'success' && '✓'}
        {variant === 'error' && '✕'}
        {variant === 'warning' && '⚠'}
        {variant === 'info' && 'ℹ'}
      </div>
      <div className="flames-alert-content">
        {title && <div className="flames-alert-title">{title}</div>}
        <div className="flames-alert-message">{children}</div>
      </div>
      {onClose && (
        <button className="flames-alert-close" onClick={onClose}>×</button>
      )}
    </div>
  )
}

// Dropdown Component
export function Dropdown({ children, className = '', ...props }) {
  const [open, setOpen] = React.useState(false)
  
  return (
    <div 
      className={`flames-dropdown ${open ? 'open' : ''} ${className}`.trim()}
      {...props}
    >
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { 
            open, 
            setOpen,
            ...child.props 
          })
        }
        return child
      })}
    </div>
  )
}

export function DropdownTrigger({ children, setOpen, ...props }) {
  return (
    <div onClick={() => setOpen(prev => !prev)} {...props}>
      {children}
    </div>
  )
}

export function DropdownMenu({ children, open, className = '', ...props }) {
  return (
    <div className={`flames-dropdown-menu ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export function DropdownItem({ children, className = '', ...props }) {
  return (
    <div className={`flames-dropdown-item ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

// Pagination Component
export function Pagination({ children, className = '', ...props }) {
  return (
    <div className={`flames-pagination ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export function PaginationItem({ 
  children, 
  active = false, 
  disabled = false,
  className = '', 
  ...props 
}) {
  return (
    <button 
      className={`flames-pagination-item ${active ? 'active' : ''} ${className}`.trim()}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

// Export all
export default {
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Toggle,
  Label,
  FormGroup,
  Badge,
  Tabs,
  Tab,
  Sidebar,
  SidebarLink,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Alert,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Pagination,
  PaginationItem,
}
