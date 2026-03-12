import { Typography } from "@/components/common/typography"
import { ShieldCheck, Target, BadgeCheck, Zap, Laptop, HeadphonesIcon } from "lucide-react"

export function FeaturesSection() {
    const features = [
        {
            title: "Secure Platform",
            description: "Industry-standard encryption secures every transaction and deposit on our marketplace.",
            icon: <ShieldCheck className="h-6 w-6 text-primary" />
        },
        {
            title: "Transparent Draw System",
            description: "Our lucky draw algorithms are fully transparent and openly verifiable every single month.",
            icon: <Target className="h-6 w-6 text-primary" />
        },
        {
            title: "Verified Sellers",
            description: "Stringent vetting processes ensure you only purchase items from trusted, quality merchants.",
            icon: <BadgeCheck className="h-6 w-6 text-primary" />
        },
        {
            title: "Fast Payouts",
            description: "Sellers enjoy rapid, systematic payout intervals so cash flow remains uninterrupted.",
            icon: <Zap className="h-6 w-6 text-primary" />
        },
        {
            title: "Modern Technology",
            description: "Built on state-of-the-art frameworks resulting in a lightning-fast shopping experience.",
            icon: <Laptop className="h-6 w-6 text-primary" />
        },
        {
            title: "Customer Support",
            description: "Dedicated 24/7 global support via chat and email for buyers and sellers equally.",
            icon: <HeadphonesIcon className="h-6 w-6 text-primary" />
        }
    ]

    return (
        <section className="w-full py-16 md:py-24 bg-background">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <Typography variant="h2" className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl border-none">
                        Why Choose Us
                    </Typography>
                    <Typography variant="muted" className="text-lg max-w-[800px] mx-auto">
                        We blend a world-class e-commerce experience with an unprecedented high-yield rewards program to give our users exactly what they deserve.
                    </Typography>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center sm:items-start text-center sm:text-left">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                {feature.icon}
                            </div>
                            <Typography variant="h4" className="mb-2 font-bold tracking-tight">
                                {feature.title}
                            </Typography>
                            <Typography variant="muted" className="leading-relaxed">
                                {feature.description}
                            </Typography>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
