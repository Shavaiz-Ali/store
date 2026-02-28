import * as React from "react"
import { cn } from "@/lib/utils"
import { Typography } from "@/components/common/typography"

type LogoProps = React.HTMLAttributes<HTMLDivElement>

export function Logo({ className, ...props }: LogoProps) {
    return (
        <div className={cn("flex items-center gap-2", className)} {...props}>
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold font-sans">
                L
            </div>
            <Typography variant="h4" as="span" className="font-bold tracking-tight">
                LOGO
            </Typography>
        </div>
    )
}
