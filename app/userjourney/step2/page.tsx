"use client"
import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowRight, ArrowLeft, ShieldCheck, Lightbulb } from "lucide-react";
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { createClient } from "@/lib/supabase" // Import the client

export default function BorrowerInfoPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const applicationId = searchParams.get("applicationId")
    const supabase = createClient()

    // State management for the radio group and submission status
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [hasOtherNames, setHasOtherNames] = useState("no") 

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Guardrail: Prevent orphaned data if they skipped Step 1
        if (!applicationId) {
            console.error("Missing application ID. Returning to start.")
            router.push("/userjourney")
            return
        }

        setIsSubmitting(true)

        // Execute the UPDATE operation
        const { error } = await supabase
            .from('borrowers')
            .update({ 
                // Convert string "yes"/"no" to boolean true/false
                has_other_names: hasOtherNames === "yes" 
            })
            .eq('id', applicationId)

        setIsSubmitting(false)

        if (error) {
            console.error("Database update failed:", error.message)
            return
        }

        console.log("Data appended. Moving to step 3...")
        // Push to Step 3, carrying the ID forward
        router.push(`/userjourney/step3?applicationId=${applicationId}`)
    }

    return (
        <div className="max-w-4xl mx-auto">
            <header className="mb-12">
                <h1 className="font-headline text-5xl font-extrabold text-primary tracking-tight leading-tight">
                    Personal Identity
                </h1>
                <p className="mt-6 text-on-surface-variant text-lg max-w-xl leading-relaxed">
                    To secure your private vault at Stratmire Capital, please provide your primary contact and identification details.
                </p>
            </header>

            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-10 rounded-xl shadow-sm border border-outline-variant/10 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-secondary/30"></div>
                    <h2 className="pb-3 text-lg font-bold text-primary">Have you ever gone by any other names?</h2>
                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <FieldGroup className="grid max-w-sm grid-cols-2">
                            <FieldSet className="w-full max-w-xs">
                                {/* Bind RadioGroup value to state and handle changes */}
                                <RadioGroup 
                                    value={hasOtherNames} 
                                    onValueChange={setHasOtherNames} 
                                    className="flex flex-col gap-4"
                                >
                                    <Field orientation="horizontal" className="flex items-center gap-3">
                                        <RadioGroupItem
                                            value="yes" // Fixed value
                                            id="plan-yes"
                                            className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary"
                                        />
                                        <FieldLabel htmlFor="plan-yes" className="font-normal cursor-pointer leading-none">
                                            Yes
                                        </FieldLabel>
                                    </Field>

                                    <Field orientation="horizontal" className="flex items-center gap-3">
                                        <RadioGroupItem
                                            value="no" // Fixed value
                                            id="plan-no"
                                            className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary"
                                        />
                                        <FieldLabel htmlFor="plan-no" className="font-normal cursor-pointer leading-none">
                                            No
                                        </FieldLabel>
                                    </Field>
                                </RadioGroup>
                            </FieldSet>
                        </FieldGroup>

                        <div className="pt-6 flex items-center justify-between">
                            <button type="button" onClick={() => router.back()} className="text-on-surface-variant font-bold hover:text-primary flex items-center gap-2 transition-colors">
                                <ArrowLeft size={16} /> Previous
                            </button>
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="bg-secondary text-white px-10 py-4 rounded-md font-black tracking-tight hover:brightness-110 transition-all flex items-center gap-3 shadow-lg shadow-secondary/20 disabled:opacity-50"
                            >
                                {isSubmitting ? "Securing Data..." : "Continue Application"} <ArrowRight size={20} />
                            </button>
                        </div>
                    </form>
                </div>

                <div className="col-span-12 lg:col-span-4 space-y-8">
                    <div className="bg-white/40 backdrop-blur-xl border border-outline-variant/20 p-8 rounded-xl">
                        <ShieldCheck className="text-secondary w-8 h-8 mb-4" />
                        <h3 className="font-headline font-bold text-primary text-lg mb-2">Vault-Grade Security</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">
                            Your data is encrypted with AES-256 standards. We never share info with third-parties.
                        </p>
                    </div>

                    <div className="bg-surface-container-high p-6 rounded-xl flex items-start gap-4">
                        <Lightbulb className="text-on-surface-variant w-6 h-6 shrink-0" />
                        <div>
                            <p className="text-sm font-bold text-primary mb-1">Need assistance?</p>
                            <p className="text-xs text-on-surface-variant">Click the help icon in the header to chat with a loan officer.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}