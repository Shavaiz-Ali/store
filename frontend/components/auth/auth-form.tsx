"use client"

import * as React from "react"
import { z } from "zod"
import Link from "next/link"
import { FieldConfig, CommonForm } from "@/components/common-form"
import { Button } from "@/components/ui/button"
import { CustomTabs, CustomTabsList, CustomTabsTrigger, CustomTabsContent } from "@/components/common/custom-tabs"
import { MoveLeft } from "lucide-react"
import { signIn } from "next-auth/react"

export type AuthFormType = "sign-in" | "sign-up" | "forgot-password"

interface AuthFormProps {
    type: AuthFormType
}

// ---- Sign In Fields ----
const signInEmailFields: FieldConfig[] = [
    {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "john@example.com",
        validation: z.string().email({ message: "Please enter a valid email address." }),
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "••••••••",
        validation: z.string().min(1, "Password is required."),
    },
]

const signInPhoneFields: FieldConfig[] = [
    {
        name: "phone",
        label: "Phone Number",
        type: "text",
        placeholder: "+1 (555) 000-0000",
        validation: z.string().min(10, "Please enter a valid phone number."),
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "••••••••",
        validation: z.string().min(1, "Password is required."),
    },
]

// ---- Sign Up Fields ----
const signUpEmailFields: FieldConfig[] = [
    {
        name: "fullName",
        label: "Full Name",
        type: "text",
        placeholder: "John Doe",
        validation: z.string().min(2, "Full Name must be at least 2 characters."),
    },
    {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "john@example.com",
        validation: z.string().email({ message: "Please enter a valid email address." }),
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "••••••••",
        validation: z.string().min(8, "Password must be at least 8 characters."),
    },
    {
        name: "terms", // Required to remain at the end to display below text fields
        label: "Accept terms and conditions",
        description: "You agree to our Terms of Service and Privacy Policy.",
        type: "checkbox",
        validation: z.boolean().refine((val) => val === true, {
            message: "You must accept the terms and conditions.",
        }),
    },
]

const signUpPhoneFields: FieldConfig[] = [
    {
        name: "fullName",
        label: "Full Name",
        type: "text",
        placeholder: "John Doe",
        validation: z.string().min(2, "Full Name must be at least 2 characters."),
    },
    {
        name: "phone",
        label: "Phone Number",
        type: "text",
        placeholder: "+1 (555) 000-0000",
        validation: z.string().min(10, "Please enter a valid phone number."),
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "••••••••",
        validation: z.string().min(8, "Password must be at least 8 characters."),
    },
    {
        name: "terms",
        label: "Accept terms and conditions",
        description: "You agree to our Terms of Service and Privacy Policy.",
        type: "checkbox",
        validation: z.boolean().refine((val) => val === true, {
            message: "You must accept the terms and conditions.",
        }),
    },
]

// ---- Forgot Password Fields ----
const forgotPasswordEmailFields: FieldConfig[] = [
    {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "john@example.com",
        validation: z.string().email({ message: "Please enter a valid email address." }),
    },
]

const forgotPasswordPhoneFields: FieldConfig[] = [
    {
        name: "phone",
        label: "Phone Number",
        type: "text",
        placeholder: "+1 (555) 000-0000",
        validation: z.string().min(10, "Please enter a valid phone number."),
    },
]

export function AuthForm({ type }: AuthFormProps) {
    const isSignIn = type === "sign-in"
    const isSignUp = type === "sign-up"
    const isForgotPassword = type === "forgot-password"

    const submitText = isSignIn ? "Sign In" : isSignUp ? "Sign Up" : "Send Reset Link"

    const getEmailFields = () => {
        if (isSignIn) return signInEmailFields
        if (isSignUp) return signUpEmailFields
        return forgotPasswordEmailFields
    }

    const getPhoneFields = () => {
        if (isSignIn) return signInPhoneFields
        if (isSignUp) return signUpPhoneFields
        return forgotPasswordPhoneFields
    }

    const onSubmit = (data: any, method: "email" | "phone") => {
        console.log(`${submitText} Data (${method}):`, data)
        // Submit logic
    }

    return (
        <div className="space-y-6">
            <CustomTabs defaultValue="email" className="w-full">
                <CustomTabsList>
                    <CustomTabsTrigger value="email">Email</CustomTabsTrigger>
                    <CustomTabsTrigger value="phone">Phone Number</CustomTabsTrigger>
                </CustomTabsList>

                <CustomTabsContent value="email">
                    <CommonForm
                        fields={getEmailFields()}
                        onSubmit={(data) => onSubmit(data, "email")}
                        submitText={submitText}
                    />
                </CustomTabsContent>

                <CustomTabsContent value="phone">
                    <CommonForm
                        fields={getPhoneFields()}
                        onSubmit={(data) => onSubmit(data, "phone")}
                        submitText={isForgotPassword ? "Send Reset Code" : submitText}
                    />
                </CustomTabsContent>
            </CustomTabs>

            {isSignIn && (
                <div className="flex justify-center mt-4 mb-2">
                    <Link href="/forgot-password" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline">
                        Forgot your password?
                    </Link>
                </div>
            )}

            {!isForgotPassword && (
                <>
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground font-sans tracking-wide">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    <Button variant="outline" type="button" className="w-full font-sans font-semibold" onClick={async () => await signIn("google")}>
                        <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                            <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                        </svg>
                        Google
                    </Button>
                </>
            )}

            {isForgotPassword && (
                <div className="text-center pt-2">
                    <Link href="/sign-in" className="inline-flex items-center text-sm font-medium text-primary hover:underline transition-colors">
                        <MoveLeft className="mr-2 h-4 w-4" />
                        Back to Sign In
                    </Link>
                </div>
            )}
        </div>
    )
}
