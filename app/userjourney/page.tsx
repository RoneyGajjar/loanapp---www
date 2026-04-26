"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowLeft, ShieldCheck, Lightbulb } from "lucide-react";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { createClient } from "@/lib/supabase"

export default function BorrowerInfoPage() {
  const router = useRouter() 
  const supabase = createClient()
  
  // 1. Establish State Management
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    suffix: "",
    firstName: "",
    middleName: "",
    lastName: ""
  })

  // 2. Handle Input Changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    // Map hyphenated input IDs to camelCase state keys
    const stateKey = id.replace(/-([a-z])/g, (g) => g[1].toUpperCase())
    setFormData(prev => ({ ...prev, [stateKey]: value }))
  }
  
  // 3. Execute Database Insertion & ID Capture
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault() 
    
    if (!formData.firstName || !formData.lastName) {
      console.error("Validation failed: First and Last name are required.")
      return
    }

    setIsSubmitting(true)
    
    // The .select('id').single() is the engine of the Draft Record Architecture
    const { data, error } = await supabase
      .from('borrowers')
      .insert([
        { 
          suffix: formData.suffix, 
          first_name: formData.firstName, 
          middle_name: formData.middleName, 
          last_name: formData.lastName 
        }
      ])
      .select('id')
      .single()

    setIsSubmitting(false)

    if (error) {
      console.error("Database insertion failed:", error.message)
      return
    }

    console.log("Vault record created. ID:", data.id)
    // 4. Pass the baton (UUID) to Step 2 via URL parameters
    router.push(`/userjourney/step2?applicationId=${data.id}`)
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
                <Input 
                  id="suffix" 
                  placeholder="Suffix" 
                  value={formData.suffix}
                  onChange={handleInputChange}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                <Input 
                  id="first-name" 
                  placeholder="Jordan" 
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="middle-name">Middle Name</FieldLabel>
                <Input 
                  id="middle-name" 
                  placeholder="Michael" 
                  value={formData.middleName}
                  onChange={handleInputChange}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
                <Input 
                  id="last-name" 
                  placeholder="Lee" 
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </Field>
            </FieldGroup>

            <div className="pt-6 flex items-center justify-between">
              <a href="./" className="text-on-surface-variant font-bold hover:text-primary flex items-center gap-2 transition-colors">
                <ArrowLeft size={16} /> Return to Overview
              </a>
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