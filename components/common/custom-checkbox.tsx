import * as React from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

const CustomCheckbox = React.forwardRef<
    React.ElementRef<typeof Checkbox>,
    React.ComponentPropsWithoutRef<typeof Checkbox>
>(({ className, ...props }, ref) => {
    return (
        <Checkbox
            ref={ref}
            // Increased size from the default size-4 to size-5 or larger. 
            // Also ensuring the inner check icon scales nicely.
            className={cn("size-6 [&_svg]:size-4", className)}
            {...props}
        />
    )
})
CustomCheckbox.displayName = "CustomCheckbox"

export { CustomCheckbox }
