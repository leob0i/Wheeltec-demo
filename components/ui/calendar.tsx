'use client'

import * as React from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react'
import { DayButton, DayPicker } from 'react-day-picker'

import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

const navButtonClass = cn(
  buttonVariants({ variant: 'outline' }),
  'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100',
)

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  components,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'relative flex flex-col gap-4 sm:flex-row',
        month: 'space-y-4',
        month_caption: 'flex h-7 items-center justify-center',
        caption_label: 'text-sm font-medium',
        nav: 'absolute inset-x-1 top-0 z-10 flex h-7 items-center justify-between',
        button_previous: navButtonClass,
        button_next: navButtonClass,
        month_grid: 'w-full border-collapse',
        weekdays: 'flex',
        weekday: 'w-9 rounded-md text-[0.8rem] font-normal text-muted-foreground',
        week: 'mt-2 flex w-full',
        day: 'relative h-9 w-9 p-0 text-center text-sm focus-within:relative focus-within:z-20',
        range_start: 'rounded-l-md bg-accent',
        range_middle: 'bg-accent first:rounded-l-md last:rounded-r-md',
        range_end: 'rounded-r-md bg-accent',
        outside: 'text-muted-foreground',
        disabled: 'text-muted-foreground opacity-50',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className }) => {
          const Icon =
            orientation === 'left'
              ? ChevronLeft
              : orientation === 'right'
                ? ChevronRight
                : orientation === 'up'
                  ? ChevronUp
                  : ChevronDown
          return <Icon className={cn('h-4 w-4', className)} />
        },
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'

// In react-day-picker v9 the selection state sits on the <td>, not the button.
// Mirror it onto the button as mutually exclusive data attributes so exactly one
// state style applies, whatever order Tailwind emits the classes in.
function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  const inRange = modifiers.range_start || modifiers.range_end || modifiers.range_middle
  const state = modifiers.range_middle
    ? 'range-middle'
    : modifiers.range_start || modifiers.range_end
      ? 'range-edge'
      : modifiers.selected && !inRange
        ? 'selected'
        : modifiers.today
          ? 'today'
          : undefined

  return (
    <button
      ref={ref}
      data-state={state}
      className={cn(
        buttonVariants({ variant: 'ghost' }),
        'h-9 w-9 p-0 font-normal',
        'data-[state=selected]:bg-primary data-[state=selected]:text-primary-foreground data-[state=selected]:hover:bg-primary data-[state=selected]:hover:text-primary-foreground data-[state=selected]:focus:bg-primary data-[state=selected]:focus:text-primary-foreground',
        'data-[state=range-edge]:bg-primary data-[state=range-edge]:text-primary-foreground data-[state=range-edge]:hover:bg-primary data-[state=range-edge]:hover:text-primary-foreground',
        'data-[state=range-middle]:rounded-none data-[state=range-middle]:bg-transparent data-[state=range-middle]:text-accent-foreground',
        'data-[state=today]:bg-accent data-[state=today]:text-accent-foreground',
        className,
      )}
      {...props}
    />
  )
}

export { Calendar }
