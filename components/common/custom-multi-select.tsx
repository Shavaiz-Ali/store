"use client"

import * as React from "react"
import { Check, ChevronsUpDown, X, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { CustomInput } from "@/components/common/custom-input"

export type Option = {
    label: string
    value: string
}

interface CustomMultiSelectProps {
    options: Option[]
    selected: string[]
    onChange: (values: string[]) => void
    placeholder?: string
    maxSelectable?: number
    className?: string
}

export function CustomMultiSelect({
    options,
    selected = [],
    onChange,
    placeholder = "Select options...",
    maxSelectable = 5,
    className,
}: CustomMultiSelectProps) {
    const [open, setOpen] = React.useState(false)
    const [showOtherInput, setShowOtherInput] = React.useState(false)
    const [otherValue, setOtherValue] = React.useState("")

    const handleSelect = (currentValue: string) => {
        if (selected.includes(currentValue)) {
            onChange(selected.filter((item) => item !== currentValue))
        } else {
            if (selected.length < maxSelectable) {
                onChange([...selected, currentValue])
            }
        }
    }

    const handleAddOther = () => {
        const val = otherValue.trim()
        if (!val) return

        if (!selected.includes(val) && selected.length < maxSelectable) {
            onChange([...selected, val])
        }
        setOtherValue("")
        setShowOtherInput(false)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault()
            handleAddOther()
        }
    }

    const handleRemove = (valueToRemove: string, e: React.MouseEvent) => {
        e.stopPropagation()
        onChange(selected.filter((item) => item !== valueToRemove))
    }

    // Find labels for matching selected, otherwise use the selected string itself (for custom 'other' values)
    const getSelectedLabel = (val: string) => {
        const exactMatch = options.find((opt) => opt.value === val)
        return exactMatch ? exactMatch.label : val
    }

    return (
        <div className={cn("w-full flex justify-center items-center flex-col", className)}>
            <Popover open={open} onOpenChange={(isOpen) => {
                setOpen(isOpen)
                if (!isOpen) setShowOtherInput(false)
            }}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between min-h-12 h-auto text-left font-normal py-2"
                    >
                        <div className="flex flex-wrap gap-1 max-w-[90%]">
                            {selected.length === 0 && (
                                <span className="text-muted-foreground">{placeholder}</span>
                            )}
                            {selected.map((val) => (
                                <Badge
                                    key={val}
                                    variant="secondary"
                                    className="mr-1 mb-1 font-sans"
                                >
                                    {getSelectedLabel(val)}
                                    <button
                                        className="ml-1 ring-offset-background rounded-full outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-muted-foreground/20"
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") handleRemove(val, e as any)
                                        }}
                                        onMouseDown={(e) => {
                                            e.preventDefault()
                                            e.stopPropagation()
                                        }}
                                        onClick={(e) => handleRemove(val, e)}
                                    >
                                        <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                                    </button>
                                </Badge>
                            ))}
                        </div>
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start" sideOffset={4}>
                    <Command>
                        <CommandInput placeholder="Search categories..." />
                        <CommandEmpty>No category found.</CommandEmpty>
                        <CommandList>
                            <CommandGroup>
                                {options.map((option) => (
                                    <CommandItem
                                        key={option.value}
                                        value={option.value}
                                        onSelect={(currentValue) => {
                                            // Because command item normalizes value, let's use the explicit option.value
                                            handleSelect(option.value)
                                        }}
                                        disabled={
                                            !selected.includes(option.value) &&
                                            selected.length >= maxSelectable
                                        }
                                    >
                                        <Check
                                            className={cn(
                                                "mr-2 h-4 w-4 transition-colors",
                                                selected.includes(option.value)
                                                    ? "opacity-100 text-primary"
                                                    : "opacity-0"
                                            )}
                                        />
                                        {option.label}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                            <CommandSeparator />
                            <CommandGroup>
                                <CommandItem
                                    onSelect={() => setShowOtherInput(true)}
                                    disabled={selected.length >= maxSelectable}
                                >
                                    <Plus className="mr-2 h-4 w-4" />
                                    Other...
                                </CommandItem>
                            </CommandGroup>
                        </CommandList>
                    </Command>

                    {showOtherInput && (
                        <div className="p-2 border-t flex gap-2">
                            <CustomInput
                                autoFocus
                                placeholder="Type your category..."
                                value={otherValue}
                                onChange={(e) => setOtherValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="h-8 text-sm"
                            />
                            <Button size="sm" className="h-8 px-3" onClick={handleAddOther}>
                                Add
                            </Button>
                        </div>
                    )}
                </PopoverContent>
            </Popover>

            {selected.length > 0 && (
                <p className="w-full text-xs text-muted-foreground mt-2 px-1">
                    You can select up to {maxSelectable} categories. ({maxSelectable - selected.length} remaining)
                </p>
            )}
        </div>
    )
}
