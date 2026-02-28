import * as React from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

const CustomInput = React.forwardRef<HTMLInputElement, CustomInputProps>(
    ({ className, ...props }, ref) => {
        return (
            <Input
                ref={ref}
                className={cn("font-sans", className)}
                {...props}
            />
        )
    }
)
CustomInput.displayName = "CustomInput"

export { CustomInput }
