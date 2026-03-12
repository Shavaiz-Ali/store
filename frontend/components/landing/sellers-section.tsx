import { Typography } from "@/components/common/typography"
import { Button } from "@/components/ui/button"
import { Store, TrendingUp, Users, ArrowRight } from "lucide-react"
import Link from "next/link"

export function SellersSection() {
    return (
        <section className="w-full py-16 md:py-24 bg-muted/30 border-y border-border/50" id="sellers">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 text-center lg:text-left">
                    <div className="flex-1 space-y-6">
                        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-2">
                            <Store className="w-4 h-4 mr-2" />
                            For Sellers
                        </div>
                        
                        <Typography variant="h2" className="text-3xl md:text-5xl font-bold tracking-tight border-none">
                            Grow your business with our modern platform.
                        </Typography>
                        
                        <Typography variant="muted" className="text-lg">
                            Upload your products, manage inventory effortlessly, and reach thousands of verified buyers instantly. Our robust ecosystem ensures you earn securely and scale rapidly.
                        </Typography>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 max-w-lg mx-auto lg:mx-0">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <TrendingUp className="h-5 w-5" />
                                </div>
                                <div className="font-semibold">Fast Payouts</div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <Users className="h-5 w-5" />
                                </div>
                                <div className="font-semibold">Global Reach</div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <Button size="lg" className="h-12 px-8 font-semibold w-full sm:w-auto" asChild>
                                <Link href="/onboarding">
                                    Become a Seller <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <div className="flex-1 w-full max-w-md lg:max-w-none relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden bg-card border border-border shadow-xl">
                        {/* Abstract background visualization of a seller dashboard */}
                        <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/50 p-6 flex flex-col gap-4">
                            <div className="flex justify-between items-center mb-4">
                                <div className="h-8 w-32 bg-muted rounded-md animate-pulse"></div>
                                <div className="h-8 w-8 rounded-full bg-primary/20"></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="h-24 bg-card rounded-xl border border-border/50 shadow-sm p-4 flex flex-col justify-end">
                                    <div className="h-4 w-1/2 bg-muted rounded mb-2"></div>
                                    <div className="h-6 w-3/4 bg-primary/20 rounded"></div>
                                </div>
                                <div className="h-24 bg-card rounded-xl border border-border/50 shadow-sm p-4 flex flex-col justify-end">
                                    <div className="h-4 w-1/2 bg-muted rounded mb-2"></div>
                                    <div className="h-6 w-full bg-secondary/20 rounded"></div>
                                </div>
                            </div>
                            <div className="flex-1 bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden flex flex-col">
                                <div className="h-10 border-b border-border/50 flex space-x-2 p-2 items-end">
                                    <div className="w-1/6 h-full bg-primary/40 rounded-t-md"></div>
                                    <div className="w-1/6 h-3/4 bg-primary/30 rounded-t-md"></div>
                                    <div className="w-1/6 h-1/2 bg-primary/20 rounded-t-md"></div>
                                </div>
                                <div className="flex-1 bg-muted/10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
