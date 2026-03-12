import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const typographyVariants = cva(
  "text-foreground",
  {
    variants: {
      variant: {
        h1: "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl font-sans",
        h2: "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0 font-sans",
        h3: "scroll-m-20 text-2xl font-semibold tracking-tight font-sans",
        h4: "scroll-m-20 text-xl font-semibold tracking-tight font-sans",
        p: "leading-7 [&:not(:first-child)]:mt-6 font-sans",
        blockquote: "mt-6 border-l-2 pl-6 italic font-serif",
        list: "my-6 ml-6 list-disc [&>li]:mt-2 font-sans",
        inlineCode: "relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
        lead: "text-xl text-muted-foreground font-sans",
        large: "text-lg font-semibold font-sans",
        small: "text-sm font-medium leading-none font-sans",
        muted: "text-sm text-muted-foreground font-sans",
        label: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 font-sans",
        caption: "text-xs text-muted-foreground font-sans",
      },
    },
    defaultVariants: {
      variant: "p",
    },
  }
)

type TypographyProps = React.HTMLAttributes<HTMLElement> & 
  VariantProps<typeof typographyVariants> & {
    as?: React.ElementType
  }

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant, as, ...props }, ref) => {
    // Map variant to default HTML element if `as` is not provided
    const defaultElementMap: Record<string, React.ElementType> = {
      h1: "h1",
      h2: "h2",
      h3: "h3",
      h4: "h4",
      p: "p",
      blockquote: "blockquote",
      list: "ul",
      inlineCode: "code",
      label: "label",
      caption: "span",
    }
    
    const Component = as || (variant ? defaultElementMap[variant as string] : "p") || "p"

    return (
      <Component
        ref={ref}
        className={cn(typographyVariants({ variant, className }))}
        {...props}
      />
    )
  }
)
Typography.displayName = "Typography"

export { Typography, typographyVariants }
