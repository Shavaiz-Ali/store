import { Typography } from "@/components/common/typography"
import { Logo } from "@/components/common/logo"
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Onboarding - Setup Your Account",
    description: "Lets personalize your account experience.",
}

export default function OnboardingPage() {
    return (
        <div className="flex min-h-screen flex-col bg-muted/30">
            {/* Header / Nav */}
            <header className="w-full flex justify-between items-center p-6 bg-card border-b border-border shadow-sm">
                <Logo />
            </header>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col items-center pt-8 sm:pt-16 px-4">
                <OnboardingFlow />
            </main>
        </div>
    )
}
