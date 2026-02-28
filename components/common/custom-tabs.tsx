import * as React from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

export const CustomTabs = Tabs

export const CustomTabsList = React.forwardRef<
    React.ElementRef<typeof TabsList>,
    React.ComponentPropsWithoutRef<typeof TabsList>
>(({ className, ...props }, ref) => (
    <TabsList
        ref={ref}
        className={cn("w-full h-10 bg-muted/50 p-1", className)}
        {...props}
    />
))
CustomTabsList.displayName = "CustomTabsList"

export const CustomTabsTrigger = React.forwardRef<
    React.ElementRef<typeof TabsTrigger>,
    React.ComponentPropsWithoutRef<typeof TabsTrigger>
>(({ className, ...props }, ref) => (
    <TabsTrigger
        ref={ref}
        className={cn(
            "w-full font-sans data-[state=active]:shadow-sm data-[state=active]:bg-background transition-all",
            className
        )}
        {...props}
    />
))
CustomTabsTrigger.displayName = "CustomTabsTrigger"

export const CustomTabsContent = React.forwardRef<
    React.ElementRef<typeof TabsContent>,
    React.ComponentPropsWithoutRef<typeof TabsContent>
>(({ className, ...props }, ref) => (
    <TabsContent
        ref={ref}
        className={cn("mt-4 outline-none", className)}
        {...props}
    />
))
CustomTabsContent.displayName = "CustomTabsContent"
