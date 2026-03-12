import { Metadata } from "next"
import Link from "next/link"
import { Logo } from "@/components/common/logo"
import { Typography } from "@/components/common/typography"
import { AuthForm } from "@/components/auth/auth-form"

export const metadata: Metadata = {
    title: "Forgot Password - Reset your credentials",
    description: "Submit a request to recover and reset the password associated with your account.",
}

export default function ForgotPasswordPage() {
    return (
        <div className="flex min-h-screen items-center justify-center p-4 sm:p-8 bg-muted/30">
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-card p-8 shadow-xl shadow-muted">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <Link href="/">
                        <Logo />
                    </Link>
                    <div className="space-y-2">
                        <Typography variant="h2">Reset Password</Typography>
                        <Typography variant="muted">
                            Enter your email or phone number to receive a reset link.
                        </Typography>
                    </div>
                </div>

                <AuthForm type="forgot-password" />

                <div className="text-center text-sm font-normal text-muted-foreground block mt-8">
                    Don&apos;t have an account?{" "}
                    <Link href="/sign-up" className="text-primary hover:underline font-medium transition-colors">
                        Sign up
                    </Link>
                </div>
            </div>
        </div>
    )
}
