import Link from "next/link"
import { Logo } from "@/components/common/logo"
import { Typography } from "@/components/common/typography"
import { Facebook, Twitter, Instagram, Github } from "lucide-react"

export function Footer() {
    const currentYear = new Date().getFullYear()

    const sections = [
        {
            title: "Platform",
            links: [
                { label: "About Us", href: "#" },
                { label: "How it Works", href: "#how-it-works" },
                { label: "Monthly Draw", href: "#lucky-draw" },
                { label: "Featured Store", href: "#store" },
            ]
        },
        {
            title: "Developers",
            links: [
                { label: "Documentation", href: "#" },
                { label: "API Reference", href: "#" },
                { label: "Changelog", href: "#" },
                { label: "Status", href: "#" },
            ]
        },
        {
            title: "Legal",
            links: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Refund Policy", href: "#" },
            ]
        }
    ]

    return (
        <footer className="w-full border-t border-border bg-background py-16 md:py-24">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-2 space-y-6">
                        <Logo />
                        <Typography variant="muted" className="max-w-xs text-base">
                            The modern ecommerce marketplace with monthly rewards. Built for trust, transparency, and top-tier shopping.
                        </Typography>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Github className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {sections.map((section) => (
                        <div key={section.title} className="space-y-4">
                            <Typography variant="small" className="font-bold text-foreground">
                                {section.title}
                            </Typography>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link 
                                            href={link.href} 
                                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                    <Typography variant="caption" className="text-muted-foreground font-sans">
                        © {currentYear} Store Platform. All rights reserved.
                    </Typography>
                    <Typography variant="caption" className="text-muted-foreground font-sans">
                        Crafted with premium design systems.
                    </Typography>
                </div>
            </div>
        </footer>
    )
}
