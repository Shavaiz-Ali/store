import { Typography } from "@/components/common/typography"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserPlus, Wallet, ShoppingCart, Trophy } from "lucide-react"

export function HowItWorksSection() {
    const steps = [
        {
            title: "Sign Up",
            description: "Create your free account in less than two minutes.",
            icon: <UserPlus className="h-8 w-8 text-primary" />,
        },
        {
            title: "Deposit Monthly Amount",
            description: "Commit a fixed amount (e.g. 6000 PKR) safely to your platform wallet.",
            icon: <Wallet className="h-8 w-8 text-primary" />,
        },
        {
            title: "Shop or Join Draw",
            description: "Use your deposits to shop real items immediately, or enter the draw.",
            icon: <ShoppingCart className="h-8 w-8 text-primary" />,
        },
        {
            title: "Win Premium Products",
            description: "The monthly draw yields exclusive tier-one prizes instantly to winners.",
            icon: <Trophy className="h-8 w-8 text-primary" />,
        },
    ]

    return (
        <section className="w-full py-16 md:py-24 bg-muted/40" id="how-it-works">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <Typography variant="h2" className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl border-none">
                        How It Works
                    </Typography>
                    <Typography variant="muted" className="max-w-[800px] text-lg">
                        Shopping seamlessly while participating in our transparent lucky draw is incredibly straightforward. It&apos;s a win-win system.
                    </Typography>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <Card key={index} className="relative overflow-hidden border-border/50 bg-card hover:shadow-md transition-shadow">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-xl pointer-events-none" />
                            <CardHeader className="pb-4">
                                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                                    {step.icon}
                                </div>
                                <CardTitle className="text-xl font-bold">
                                    Step {index + 1}: {step.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Typography variant="muted">
                                    {step.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
