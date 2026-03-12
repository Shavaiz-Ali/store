"use client"

import * as React from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { CustomInput } from "@/components/common/custom-input"
import { Button } from "@/components/ui/button"
import { CustomCheckbox } from "@/components/common/custom-checkbox"
import { Typography } from "@/components/common/typography"
import { CustomMultiSelect, Option } from "@/components/common/custom-multi-select"

export type FieldConfig = {
    name: string
    label: string
    type: "text" | "email" | "password" | "checkbox" | "multi-select"
    placeholder?: string
    description?: string
    options?: Option[] // Specific to multi-select
    validation?: z.ZodTypeAny
}

interface CommonFormProps {
    fields: FieldConfig[]
    onSubmit: (data: any) => void
    submitText: string
    className?: string
}

export function CommonForm({ fields, onSubmit, submitText, className }: CommonFormProps) {
    // Dynamically build the Zod schema based on the fields provided
    const formSchema = React.useMemo(() => {
        const shape: Record<string, z.ZodTypeAny> = {}
        fields.forEach((field) => {
            if (field.validation) {
                shape[field.name] = field.validation
            } else {
                // Fallback simple validations if none provided
                if (field.type === "email") {
                    shape[field.name] = z.string().email("Invalid email address")
                } else if (field.type === "checkbox") {
                    shape[field.name] = z.boolean().default(false)
                } else {
                    shape[field.name] = z.string().min(1, "This field is required")
                }
            }
        })
        return z.object(shape)
    }, [fields])

    // Derive default values
    const defaultValues = React.useMemo(() => {
        const defs: Record<string, any> = {}
        fields.forEach((field) => {
            if (field.type === "checkbox") {
                defs[field.name] = false
            } else if (field.type === "multi-select") {
                defs[field.name] = []
            } else {
                defs[field.name] = ""
            }
        })
        return defs
    }, [fields])

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues,
    })

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className={className || "space-y-6"}>
                {fields.map((field) => (
                    <FormField
                        key={field.name}
                        control={form.control}
                        name={field.name}
                        render={({ field: formField }) => (
                            <FormItem className={field.type === "checkbox" ? "flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm" : ""}>
                                <FormControl>
                                    {field.type === "checkbox" ? (
                                        <CustomCheckbox
                                            checked={formField.value as boolean}
                                            onCheckedChange={formField.onChange}
                                        />
                                    ) : field.type === "multi-select" ? (
                                        <CustomMultiSelect
                                            options={field.options || []}
                                            selected={(formField.value as string[]) || []}
                                            onChange={formField.onChange}
                                            placeholder={field.placeholder}
                                        />
                                    ) : (
                                        <CustomInput
                                            type={field.type}
                                            placeholder={field.placeholder}
                                            {...formField}
                                            value={(formField.value as string) ?? ""}
                                            className="font-sans"
                                        />
                                    )}
                                </FormControl>

                                <div className={field.type === "checkbox" ? "space-y-1 leading-none" : "space-y-1"}>
                                    <FormLabel>
                                        <Typography variant="label">{field.label}</Typography>
                                    </FormLabel>
                                    {field.description && (
                                        <FormDescription>
                                            <Typography variant="caption">{field.description}</Typography>
                                        </FormDescription>
                                    )}
                                    <FormMessage className="text-xs" />
                                </div>
                            </FormItem>
                        )}
                    />
                ))}
                <Button type="submit" className="w-full font-sans font-semibold">
                    {submitText}
                </Button>
            </form>
        </Form>
    )
}
