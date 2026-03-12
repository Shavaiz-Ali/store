import { Typography } from "@/components/common/typography"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

export function TestimonialsSection() {
    const testimonials = [
        {
            quote: "This platform changed how I think about online shopping. The lucky draw adds an excitement I've never seen elsewhere. Highly recommended!",
            author: "Sarah Jenkins",
            role: "Monthly Buyer",
            avatar: "SJ"
        },
        {
            quote: "As a seller, the onboarding was seamless. I've reached more customers in two months here than I did in a year on other platforms.",
            author: "Marcus Chen",
            role: "Store Owner",
            avatar: "MC"
        },
        {
            quote: "Transparent, fast, and modern. The UI is a pleasure to use and the customer support is top-notch. Can't wait for next month's draw!",
            author: "Elena Rodriguez",
            role: "Premium Member",
            avatar: "ER"
        }
    ]

    return (
        <section className="w-full py-16 md:py-24 bg-muted/30">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <Typography variant="h2" className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl border-none">
                        What Our Community Says
                    </Typography>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <Card key={i} className="border-border/50 bg-card hover:shadow-md transition-shadow">
                            <CardContent className="pt-6">
                                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                                <Typography variant="p" className="italic mb-6 mt-0">
                                    "{t.quote}"
                                </Typography>
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <Typography variant="small" className="font-bold block">
                                            {t.author}
                                        </Typography>
                                        <Typography variant="caption" className="block">
                                            {t.role}
                                        </Typography>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
