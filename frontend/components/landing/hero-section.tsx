import { Typography } from "@/components/common/typography"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, ShoppingBag } from "lucide-react"

export function HeroSection() {
    return (
        <section className="relative w-full overflow-hidden bg-background pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
            <div className="absolute inset-0 z-0 bg-primary/5">
                <div className="absolute top-0 right-0 -tr-1/4 w-[40vw] h-[40vw] max-w-3xl max-h-3xl bg-primary/20 rounded-full blur-3xl opacity-40 mix-blend-multiply animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] max-w-2xl max-h-2xl bg-indigo-500/20 rounded-full blur-3xl opacity-40 mix-blend-multiply" />
            </div>

            <div className="container px-4 md:px-8 mx-auto relative z-10 text-center">
                <div className="mx-auto max-w-4xl space-y-6">
                    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                        <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                        Join the Monthly Lucky Draw
                    </div>
                    
                    <Typography variant="h1" className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-foreground">
                        Shop premium items. <br className="hidden sm:inline" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">
                            Win extraordinary rewards.
                        </span>
                    </Typography>

                    <Typography variant="lead" className="mx-auto max-w-2xl text-muted-foreground md:text-xl">
                        A modern ecommerce marketplace that rewards your loyalty. Shop from verified sellers or deposit monthly to enter our exclusive lucky draw for premium lifestyle products.
                    </Typography>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                        <Button size="lg" className="w-full sm:w-auto font-semibold gap-2 h-12 px-8 shadow-lg shadow-primary/20" asChild>
                            <Link href="/sign-up">
                                Start Shopping <ShoppingBag className="w-4 h-4" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto font-semibold gap-2 h-12 px-8 bg-background" asChild>
                            <Link href="#lucky-draw">
                                Join Monthly Draw <ArrowRight className="w-4 h-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
