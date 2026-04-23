"use client"
import { useRouter } from "next/navigation"
import { Mail, Phone, ArrowRight, ArrowLeft, ShieldCheck, Lightbulb } from "lucide-react";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function BorrowerInfoPage() {
  const router = useRouter() 
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault() 
      console.log("Form submitted, moving to next step...")
      router.push("/userjourney/step2")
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
          <h2 className="pb-3 text-lg font-bold text-primary">Whats the borrower&apos;s Legal Name ?</h2>
          <form className="space-y-8" onSubmit={handleSubmit}>
            <FieldGroup className="grid max-w-xl grid-cols-2">
              <Field>
                <FieldLabel htmlFor="suffix">Suffix</FieldLabel>
                <Input id="suffix" placeholder="Suffix" />
              </Field>
              <Field>
                <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                <Input id="first-name" placeholder="Jordan" />
              </Field>
              <Field>
                <FieldLabel htmlFor="middle-name">Middle Name</FieldLabel>
                <Input id="middle-name" placeholder="Michael" />
              </Field>
              <Field>
                <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
                <Input id="last-name" placeholder="Lee" />
              </Field>
            </FieldGroup>

            

            <div className="pt-6 flex items-center justify-between">
              <a href="./" className="text-on-surface-variant font-bold hover:text-primary flex items-center gap-2 transition-colors">
                <ArrowLeft size={16} /> Return to Overview
              </a>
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