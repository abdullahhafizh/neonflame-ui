/**
 * NeonFlame UI - React Components TypeScript Definitions
 */

import { ComponentPropsWithoutRef, ReactNode } from 'react'

export type ButtonVariant = 'neon' | 'ghost' | 'outline-cyan' | 'outline-purple' | 'outline-pink' | 'solid-cyan' | 'solid-purple' | 'solid-pink'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'
export type NeonColor = 'cyan' | 'purple' | 'pink'
export type AlertVariant = 'success' | 'error' | 'warning' | 'info'

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export interface CardProps extends ComponentPropsWithoutRef<'div'> {
  hover?: boolean
  neon?: NeonColor
}

export interface InputProps extends ComponentPropsWithoutRef<'input'> {
  size?: 'sm' | 'md' | 'lg'
  error?: boolean
  success?: boolean
}

export interface ModalProps extends ComponentPropsWithoutRef<'div'> {
  open?: boolean
  onClose?: () => void
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'fullscreen'
}

export interface AlertProps extends ComponentPropsWithoutRef<'div'> {
  variant?: AlertVariant
  title?: string
  onClose?: () => void
}

export interface TabProps extends ComponentPropsWithoutRef<'button'> {
  active?: boolean
}

export interface SidebarProps extends ComponentPropsWithoutRef<'aside'> {
  collapsed?: boolean
}

export interface SidebarLinkProps extends ComponentPropsWithoutRef<'a'> {
  active?: boolean
  href?: string
}

export interface PaginationItemProps extends ComponentPropsWithoutRef<'button'> {
  active?: boolean
}

export declare function Button(props: ButtonProps): JSX.Element
export declare function Card(props: CardProps): JSX.Element
export declare function CardHeader(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function CardBody(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function CardFooter(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function Input(props: InputProps): JSX.Element
export declare function Textarea(props: ComponentPropsWithoutRef<'textarea'>): JSX.Element
export declare function Select(props: ComponentPropsWithoutRef<'select'>): JSX.Element
export declare function Checkbox(props: ComponentPropsWithoutRef<'input'>): JSX.Element
export declare function Radio(props: ComponentPropsWithoutRef<'input'>): JSX.Element
export declare function Toggle(props: ComponentPropsWithoutRef<'input'>): JSX.Element
export declare function Label(props: ComponentPropsWithoutRef<'label'>): JSX.Element
export declare function FormGroup(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function Badge(props: ComponentPropsWithoutRef<'span'> & { variant?: NeonColor }): JSX.Element
export declare function Tabs(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function Tab(props: TabProps): JSX.Element
export declare function Sidebar(props: SidebarProps): JSX.Element
export declare function SidebarLink(props: SidebarLinkProps): JSX.Element
export declare function Modal(props: ModalProps): JSX.Element | null
export declare function ModalHeader(props: ComponentPropsWithoutRef<'div'> & { onClose?: () => void }): JSX.Element
export declare function ModalBody(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function ModalFooter(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function Alert(props: AlertProps): JSX.Element
export declare function Dropdown(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function DropdownTrigger(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function DropdownMenu(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function DropdownItem(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function Pagination(props: ComponentPropsWithoutRef<'div'>): JSX.Element
export declare function PaginationItem(props: PaginationItemProps): JSX.Element
