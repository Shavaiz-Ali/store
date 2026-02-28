"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Typography } from "@/components/common/typography"
import { Check } from "lucide-react"

export interface Step {
    id: string
    title: string
    description?: string
}

interface CustomStepperProps extends React.HTMLAttributes<HTMLDivElement> {
    steps: Step[]
    currentStepIndex: number
}

export const CustomStepper = React.forwardRef<HTMLDivElement, CustomStepperProps>(
    ({ steps, currentStepIndex, className, ...props }, ref) => {
        return (
            <div ref={ref} className={cn("w-full px-2 py-4", className)} {...props}>
                <div className="relative flex justify-between items-start w-full">
                    {/* Progress Background Line */}
                    <div className="absolute top-5 left-0 w-full h-[2px] bg-muted -z-10" />

                    {/* Active Progress Line */}
                    <div
                        className="absolute top-5 left-0 h-[2px] bg-primary transition-all duration-500 ease-in-out -z-10"
                        style={{ width: `${(currentStepIndex / (Math.max(steps.length - 1, 1))) * 100}%` }}
                    />

                    {steps.map((step, index) => {
                        const isCompleted = index < currentStepIndex
                        const isCurrent = index === currentStepIndex

                        return (
                            <div key={step.id} className="flex flex-col items-center">
                                <div
                                    className={cn(
                                        "flex items-center justify-center w-10 h-10 rounded-full border-2 bg-background font-medium transition-colors duration-300",
                                        isCompleted
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : isCurrent
                                                ? "border-primary text-primary"
                                                : "border-muted text-muted-foreground"
                                    )}
                                >
                                    {isCompleted ? <Check className="w-5 h-5" /> : index + 1}
                                </div>
                                <div className="mt-3 flex flex-col items-center text-center max-w-[120px]">
                                    <Typography
                                        className={cn(
                                            "text-sm font-semibold transition-colors duration-300",
                                            isCurrent || isCompleted ? "text-primary" : "text-muted-foreground"
                                        )}
                                    >
                                        {step.title}
                                    </Typography>
                                    {step.description && (
                                        <Typography variant="small" className="text-muted-foreground mt-1 hidden sm:block leading-tight">
                                            {step.description}
                                        </Typography>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        )
    }
)
CustomStepper.displayName = "CustomStepper"
