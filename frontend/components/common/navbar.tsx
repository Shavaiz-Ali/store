"use client"

import Link from "next/link"
import { Logo } from "@/components/common/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container px-4 md:px-8 mx-auto flex h-16 items-center justify-between">
                <div className="flex gap-6 md:gap-10">
                    <Link href="/" className="flex items-center space-x-2">
                        <Logo />
                    </Link>
                    <nav className="hidden md:flex gap-6">
                        <Link href="#store" className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                            Store
                        </Link>
                        <Link href="#lucky-draw" className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                            Lucky Draw
                        </Link>
                        <Link href="#sellers" className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                            Sellers
                        </Link>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <nav className="flex items-center gap-2">
                        <Link href="/sign-in">
                            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                                Sign In
                            </Button>
                        </Link>
                        <Link href="/sign-up">
                            <Button size="sm">Get Started</Button>
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}
