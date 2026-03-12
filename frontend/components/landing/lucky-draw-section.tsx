"use client"

import { Typography } from "@/components/common/typography"
import { Button } from "@/components/ui/button"
import { Timer, ArrowRight, Gift } from "lucide-react"
import Link from "next/link"

export function LuckyDrawSection() {
    return (
        <section className="relative w-full py-20 md:py-32 overflow-hidden bg-foreground text-background" id="lucky-draw">
            {/* Background dynamic light rays effect (theme-compliant using primary color mix-blend) */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20 dark:opacity-40">
                <div className="absolute w-[800px] h-[800px] bg-primary rounded-full blur-[120px] mix-blend-screen" />
            </div>

            <div className="container px-4 md:px-8 mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    
                    {/* Left side: Information */}
                    <div className="space-y-6 max-w-2xl">
                        <div className="inline-flex items-center rounded-full border border-primary/40 bg-primary/20 px-3 py-1 text-sm font-medium text-primary mb-2">
                            <Gift className="w-4 h-4 mr-2" />
                            Premium Rewards
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-sans">
                            Monthly Lucky Draw
                        </h2>
                        
                        <p className="text-lg md:text-xl text-muted/80 font-sans leading-relaxed">
                            Deposit a fixed amount monthly to gain immediate standard e-commerce purchasing power alongside automatic entry into our transparent lucky draw for extravagant tier-one prizes.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <Button size="lg" className="h-12 px-8 font-semibold bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                                <Link href="/sign-up">
                                    Join the Draw Now <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Right side: Prize Showcase & Countdown */}
                    <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
                        <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-2xl">
                            
                            {/* Prize Highlight */}
                            <div className="text-center mb-8">
                                <Typography variant="muted" className="text-white/60 mb-2 uppercase tracking-widest font-bold">
                                    This Month&apos;s Grand Prize
                                </Typography>
                                <Typography variant="h3" className="text-2xl md:text-3xl font-bold text-white font-serif mb-6">
                                    Brand New Tesla Model 3
                                </Typography>
                                
                                {/* Placeholder for Prize Image */}
                                <div className="w-full aspect-video rounded-2xl bg-gradient-to-tr from-white/10 to-white/5 flex items-center justify-center border border-white/10 shadow-inner mb-6 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/30 transition-colors duration-500" />
                                    <Gift className="w-16 h-16 text-primary animate-bounce-slow" />
                                </div>
                            </div>

                            {/* UI-Only Countdown */}
                            <div className="grid grid-cols-4 gap-3 text-center">
                                <div className="flex flex-col p-3 rounded-xl bg-black/40 border border-white/5">
                                    <span className="text-2xl md:text-3xl font-bold text-white font-mono">14</span>
                                    <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Days</span>
                                </div>
                                <div className="flex flex-col p-3 rounded-xl bg-black/40 border border-white/5">
                                    <span className="text-2xl md:text-3xl font-bold text-white font-mono">08</span>
                                    <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Hours</span>
                                </div>
                                <div className="flex flex-col p-3 rounded-xl bg-black/40 border border-white/5">
                                    <span className="text-2xl md:text-3xl font-bold text-white font-mono">45</span>
                                    <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Mins</span>
                                </div>
                                <div className="flex flex-col p-3 rounded-xl bg-black/40 border border-white/5">
                                    <span className="text-2xl md:text-3xl font-bold text-white font-mono">22</span>
                                    <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Secs</span>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center justify-center text-sm text-white/50 gap-2 font-mono">
                                <Timer className="w-4 h-4" /> Draw closes soon
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
