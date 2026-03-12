import { Typography } from "@/components/common/typography"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
    return (
        <section className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
            </div>
            
            <div className="container px-4 md:px-8 mx-auto relative z-10">
                <div className="max-w-4xl mx-auto text-center space-y-8 p-12 rounded-3xl border border-primary/10 bg-primary/5 backdrop-blur-sm shadow-xl">
                    <Typography variant="h2" className="text-3xl md:text-5xl font-bold tracking-tight border-none">
                        Ready to Join the Revolution?
                    </Typography>
                    <Typography variant="lead" className="max-w-2xl mx-auto text-muted-foreground">
                        Whether you're looking to shop premium products or grow your business as a seller, our platform has everything you need.
                    </Typography>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Button size="lg" className="h-12 px-10 font-bold" asChild>
                            <Link href="/sign-up">
                                Create Account <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="h-12 px-10 font-bold bg-background" asChild>
                            <Link href="#store">
                                Explore Products
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
