import Link from "next/link"
import { Typography } from "@/components/common/typography"
import { Logo } from "@/components/common/logo"
import { AuthForm } from "@/components/auth/auth-form"

export default function SignInPage() {
    return (
        <div className="flex min-h-screen items-center justify-center p-4 sm:p-8 bg-muted/30">
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-card p-8 shadow-xl shadow-muted">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <Logo />
                    <div className="space-y-2">
                        <Typography variant="h2">Welcome back</Typography>
                        <Typography variant="muted">
                            Sign in to your account to continue.
                        </Typography>
                    </div>
                </div>

                <AuthForm type="sign-in" />

                <Typography variant="small" className="text-center font-normal text-muted-foreground block mt-8">
                    Don&apos;t have an account?{" "}
                    <Link href="/sign-up" className="text-primary hover:underline font-medium transition-colors">
                        Sign up
                    </Link>
                </Typography>
            </div>
        </div>
    )
}
