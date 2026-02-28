"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { z } from "zod"
import { CustomStepper, Step } from "@/components/common/custom-stepper"
import { Typography } from "@/components/common/typography"
import { Button } from "@/components/ui/button"
import { FieldConfig, CommonForm } from "@/components/common-form"
import { Store, UserCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const steps: Step[] = [
    {
        id: "step-1",
        title: "Account Type",
        description: "How will you use our platform?",
    },
    {
        id: "step-2",
        title: "Store Details",
        description: "Tell us about your business.",
    },
]

export const STORE_CATEGORIES = [
    { label: "Electronics & Tech", value: "electronics" },
    { label: "Clothing & Fashion", value: "fashion" },
    { label: "Home & Garden", value: "home" },
    { label: "Health & Beauty", value: "health" },
    { label: "Sports & Outdoors", value: "sports" },
    { label: "Toys & Hobbies", value: "toys" },
    { label: "Automotive", value: "automotive" },
    { label: "Books & Media", value: "books" },
    { label: "Groceries", value: "groceries" },
    { label: "Pet Supplies", value: "pets" },
]

// Dummy fields for Step 2
const storeDetailsFields: FieldConfig[] = [
    {
        name: "storeName",
        label: "Store Name",
        type: "text",
        placeholder: "My Awesome Shop",
        validation: z.string().min(3, "Store name must be at least 3 characters."),
    },
    {
        name: "storeCategories",
        label: "Store Categories",
        type: "multi-select",
        options: STORE_CATEGORIES,
        placeholder: "Select up to 5 categories",
        validation: z.array(z.string()).min(1, "Please select at least 1 category.").max(5, "You can select up to 5 categories max."),
    },
]

export function OnboardingFlow() {
    const router = useRouter()
    const [currentStep, setCurrentStep] = React.useState(0)
    const [selectedRole, setSelectedRole] = React.useState<"buyer" | "seller" | null>(null)

    const handleRoleSelection = () => {
        if (!selectedRole) return

        if (selectedRole === "buyer") {
            // TODO: In the future, save role to backend
            console.log("Saving role as buyer...")
            router.push("/products")
        } else if (selectedRole === "seller") {
            // Move to Step 2
            setCurrentStep(1)
        }
    }

    const onStoreDetailsSubmit = (data: any) => {
        console.log("Store Details Submitted:", data)
        // TODO: Save to backend and Redirect to seller dashboard
        router.push("/dashboard")
    }

    return (
        <div className="w-full max-w-3xl mx-auto p-4 sm:p-8 space-y-8">
            <CustomStepper steps={steps} currentStepIndex={currentStep} />

            <div className="mt-8 rounded-2xl bg-card p-6 sm:p-10 shadow-xl shadow-muted">
                {currentStep === 0 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="space-y-2 text-center">
                            <Typography variant="h2">Welcome!</Typography>
                            <Typography variant="muted">
                                Let&apos;s personalize your experience. Are you here to buy or sell?
                            </Typography>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Buyer Card */}
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setSelectedRole("buyer")}
                                className={cn(
                                    "relative flex flex-col items-center justify-center p-8 h-auto rounded-xl border-2 transition-all duration-300 gap-4 text-left whitespace-normal bg-transparent",
                                    selectedRole === "buyer"
                                        ? "border-primary bg-primary/5 ring-2 ring-primary/20 hover:bg-primary/5"
                                        : "border-border hover:border-primary/50 hover:bg-transparent"
                                )}
                            >
                                <div className={cn(
                                    "p-4 rounded-full transition-colors",
                                    selectedRole === "buyer" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                )}>
                                    <UserCircle className="w-8 h-8" />
                                </div>
                                <div className="text-center">
                                    <Typography variant="h3" className="mb-1">Continue as Buyer</Typography>
                                    <Typography variant="small" className="text-muted-foreground font-normal">
                                        Browse products, manage your cart, and track orders.
                                    </Typography>
                                </div>
                            </Button>

                            {/* Seller Card */}
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setSelectedRole("seller")}
                                className={cn(
                                    "relative flex flex-col items-center justify-center p-8 h-auto rounded-xl border-2 transition-all duration-300 gap-4 text-left whitespace-normal bg-transparent",
                                    selectedRole === "seller"
                                        ? "border-primary bg-primary/5 ring-2 ring-primary/20 hover:bg-primary/5"
                                        : "border-border hover:border-primary/50 hover:bg-transparent"
                                )}
                            >
                                <div className={cn(
                                    "p-4 rounded-full transition-colors",
                                    selectedRole === "seller" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                )}>
                                    <Store className="w-8 h-8" />
                                </div>
                                <div className="text-center">
                                    <Typography variant="h3" className="mb-1">Continue as Seller</Typography>
                                    <Typography variant="small" className="text-muted-foreground font-normal">
                                        Set up your store, list products, and manage sales.
                                    </Typography>
                                </div>
                            </Button>
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button
                                size="lg"
                                onClick={handleRoleSelection}
                                disabled={!selectedRole}
                                className="w-full sm:w-auto font-sans"
                            >
                                Continue
                            </Button>
                        </div>
                    </div>
                )}

                {currentStep === 1 && selectedRole === "seller" && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                        <div className="space-y-2 text-center">
                            <Typography variant="h2">Set up your store</Typography>
                            <Typography variant="muted">
                                Tell us a few initial details about your business.
                            </Typography>
                        </div>

                        <div className="max-w-md mx-auto">
                            <CommonForm
                                fields={storeDetailsFields}
                                onSubmit={onStoreDetailsSubmit}
                                submitText="Complete Setup"
                            />
                        </div>

                        <div className="flex justify-center pt-2">
                            <Button
                                variant="ghost"
                                onClick={() => setCurrentStep(0)}
                                className="font-sans"
                            >
                                Back
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
