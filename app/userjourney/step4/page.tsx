"use client"
import { useRouter } from "next/navigation"
import { Mail, Phone, ArrowRight, ArrowLeft, ShieldCheck, Lightbulb } from "lucide-react";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function BorrowerInfoPage() {
    const router = useRouter()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Form submitted, moving to next step...")
        router.push("/userjourney/step3")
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
                    <h2 className="pb-3 text-lg font-bold text-primary">What is your Social Security Number?</h2>
                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <FieldGroup className="max-w-2xl">
                            <Field>
                                <FieldLabel htmlFor="input-required">
                                    Social Security Number <span className="text-destructive">*</span>
                                </FieldLabel>
                                <Input
                                    id="input-required"
                                    placeholder="This field is required"
                                    required
                                />
                            </Field>
                            <h4 className="text-sm text-on-surface-variant">
                                You understand that by clicking YES immediately following this notice, you are providing 'written instructions' to MVP MortgagePros LLC under the Fair Credit Reporting Act authorizing MVP MortgagePros LLC to obtain information from your personal credit profile or other Information from Experian and/or other credit bureaus. You authorize MVP MortgagePros LLC to obtain such information solely in accordance with a Mortgage Loan Application.</h4>
                            <FieldSet className="w-full max-w-xs">
                                <RadioGroup defaultValue="monthly" className="flex flex-col gap-4">
                                    <Field orientation="horizontal" className="flex items-center gap-3">
                                        <RadioGroupItem
                                            value="monthly"
                                            id="plan-monthly"
                                            // Force the size, prevent shrinking, and enforce border colors
                                            className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary"
                                        />
                                        <FieldLabel htmlFor="plan-monthly" className="font-normal cursor-pointer leading-none">
                                            Yes
                                        </FieldLabel>
                                    </Field>

                                    <Field orientation="horizontal" className="flex items-center gap-3">
                                        <RadioGroupItem
                                            value="yearly"
                                            id="plan-yearly"
                                            // Force the size, prevent shrinking, and enforce border colors
                                            className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary"
                                        />
                                        <FieldLabel htmlFor="plan-yearly" className="font-normal cursor-pointer leading-none">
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
                            <button type="submit" className="bg-secondary text-white px-10 py-4 rounded-md font-black tracking-tight hover:brightness-110 transition-all flex items-center gap-3 shadow-lg shadow-secondary/20">
                                Continue Application <ArrowRight size={20} />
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