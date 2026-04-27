"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowLeft, ShieldCheck, Lightbulb, Trash2, Plus, AlertTriangle } from "lucide-react";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { createClient } from "@/lib/supabase"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Strict type definition for Address Data
type Address = {
  id: number;
  street: string;
  unit: string;
  city: string;
  state: string;
  zip: string;
  dateMovedIn: string;
  dateMovedOut: string;
  isCurrent: boolean;
  housingStatus: string;
  monthlyPayment: string;
};

export default function BorrowerInfoPage() {
  const router = useRouter()
  const supabase = createClient()

  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Demographics & Consent State
  const [hasOtherNames, setHasOtherNames] = useState("no")
  const [creditConsent, setCreditConsent] = useState("yes")
  const [citizenship, setCitizenship] = useState("")
  const [maritalStatus, setMaritalStatus] = useState("")

  // Address History State Management
  const [addresses, setAddresses] = useState<Address[]>([])
  const [isAddingAddress, setIsAddingAddress] = useState(true)
  const [addrForm, setAddrForm] = useState({
    street: "", unit: "", city: "", state: "", zip: "",
    dateMovedIn: "", dateMovedOut: "", isCurrent: false,
    housingStatus: "Renting", monthlyPayment: ""
  })

  // Dependents State Management
  const [hasDependents, setHasDependents] = useState("no")
  const [dependents, setDependents] = useState<{ id: number; age: string }[]>([])
  const [newDependentAge, setNewDependentAge] = useState("")

  // Primary Identity & Contact State
  const [formData, setFormData] = useState({
    suffix: "", firstName: "", middleName: "", lastName: "",
    altFirstName: "", altMiddleName: "", altLastName: "",
    email: "", phone: "", ssn: "", birthDate: "",
  })

  // --- Handlers ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    const rawId = id.replace('fieldgroup-', '').replace('input-', '')
    const stateKey = rawId.replace(/-([a-z])/g, (g) => g[1].toUpperCase())
    setFormData(prev => ({ ...prev, [stateKey]: value }))
  }

  // --- Address Logic ---
  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value, type } = e.target as HTMLInputElement;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;
    const stateKey = id.replace('addr-', '').replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    
    setAddrForm(prev => ({ 
      ...prev, 
      [stateKey]: type === "checkbox" ? checked : value 
    }))
  }

  const saveAddress = () => {
    if (!addrForm.street || !addrForm.city || !addrForm.state || !addrForm.zip) {
      console.error("Address validation failed: Missing required fields.")
      return;
    }
    
    // Cleanse data before pushing to the array to prevent orphaned database values
    const cleansedAddress = {
      ...addrForm,
      id: Date.now(),
      dateMovedOut: addrForm.isCurrent ? "" : addrForm.dateMovedOut,
      monthlyPayment: addrForm.housingStatus !== 'Renting' ? "" : addrForm.monthlyPayment
    };
    
    setAddresses([...addresses, cleansedAddress as Address])
    
    // Reset the form
    setAddrForm({
      street: "", unit: "", city: "", state: "", zip: "",
      dateMovedIn: "", dateMovedOut: "", isCurrent: false,
      housingStatus: "Renting", monthlyPayment: ""
    })
    setIsAddingAddress(false)
  }

  const removeAddress = (idToRemove: number) => {
    setAddresses(addresses.filter(a => a.id !== idToRemove))
    if (addresses.length === 1) setIsAddingAddress(true) 
  }

  // --- Dependent Logic ---
  const handleAddDependent = () => {
    if (!newDependentAge || isNaN(Number(newDependentAge))) return
    setDependents([...dependents, { id: Date.now(), age: newDependentAge }])
    setNewDependentAge("")
  }

  const handleRemoveDependent = (idToRemove: number) => {
    setDependents(dependents.filter(dep => dep.id !== idToRemove))
  }

  // --- Master Database Submission ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.firstName || !formData.lastName || !formData.ssn || !formData.birthDate) {
      console.error("Validation failed: Required fields are missing.")
      return
    }

    if (addresses.length === 0) {
      console.error("Validation failed: At least one address must be provided.")
      return
    }

    setIsSubmitting(true)

    const dependentAgesArray = dependents.map(dep => parseInt(dep.age, 10))

    const { data, error } = await supabase
      .from('borrowers')
      .insert([
        {
          suffix: formData.suffix,
          first_name: formData.firstName,
          middle_name: formData.middleName,
          last_name: formData.lastName,
          has_other_names: hasOtherNames === "yes",
          alt_first_name: hasOtherNames === "yes" ? formData.altFirstName : null,
          alt_middle_name: hasOtherNames === "yes" ? formData.altMiddleName : null,
          alt_last_name: hasOtherNames === "yes" ? formData.altLastName : null,
          email: formData.email,
          phone: formData.phone,
          ssn: formData.ssn,
          credit_check_consent: creditConsent === "yes",
          birth_date: formData.birthDate,
          citizenship_status: citizenship,
          marital_status: maritalStatus,
          has_dependents: hasDependents === "yes",
          dependents_ages: hasDependents === "yes" ? dependentAgesArray : [],
          address_history: addresses // Injects entire array as JSONB
        }
      ])
      .select('id')
      .single()

    setIsSubmitting(false)

    if (error) {
      console.error("Database insertion failed:", error.message)
      return
    }

    console.log("Vault record created comprehensively. ID:", data.id)
    router.push(`/userjourney/success`)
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
          
          <form className="space-y-8" onSubmit={handleSubmit} suppressHydrationWarning>

            {/* IDENTITY SECTION */}
            <h2 className="pb-3 text-lg font-bold text-primary">Whats the borrower&apos;s Legal Name ?</h2>
            <FieldGroup className="grid max-w-xl grid-cols-2">
              <Field>
                <FieldLabel htmlFor="suffix">Suffix</FieldLabel>
                <Input id="suffix" placeholder="Suffix" value={formData.suffix} onChange={handleInputChange} />
              </Field>
              <Field>
                <FieldLabel htmlFor="first-name">First Name <span className="text-destructive">*</span></FieldLabel>
                <Input id="first-name" placeholder="Jordan" required value={formData.firstName} onChange={handleInputChange} />
              </Field>
              <Field>
                <FieldLabel htmlFor="middle-name">Middle Name</FieldLabel>
                <Input id="middle-name" placeholder="Michael" value={formData.middleName} onChange={handleInputChange} />
              </Field>
              <Field>
                <FieldLabel htmlFor="last-name">Last Name <span className="text-destructive">*</span></FieldLabel>
                <Input id="last-name" placeholder="Lee" required value={formData.lastName} onChange={handleInputChange} />
              </Field>
            </FieldGroup>

            {/* ALTERNATIVE NAMES */}
            <h2 className="text-lg font-bold text-primary border-t border-outline-variant/20 pt-6">Have you ever gone by any other names?</h2>
            <FieldSet className="w-full max-w-xs pt-2">
              <RadioGroup value={hasOtherNames} onValueChange={setHasOtherNames} className="flex flex-col gap-4">
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="yes" id="names-yes" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="names-yes" className="font-normal cursor-pointer leading-none">Yes, I have used other names</FieldLabel>
                </Field>
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="no" id="names-no" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="names-no" className="font-normal cursor-pointer leading-none">No, I have not</FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>

            {hasOtherNames === "yes" && (
              <div className="bg-surface-container-high/50 p-6 rounded-lg border border-outline-variant/20 transition-all">
                <h3 className="text-sm font-bold text-primary mb-4">Previous / Alternative Name</h3>
                <FieldGroup className="grid max-w-xl grid-cols-2">
                  <Field className="col-span-2 sm:col-span-1">
                    <FieldLabel htmlFor="alt-first-name">First Name <span className="text-destructive">*</span></FieldLabel>
                    <Input id="alt-first-name" placeholder="Previous First Name" required={hasOtherNames === "yes"} value={formData.altFirstName} onChange={handleInputChange} />
                  </Field>
                  <Field className="col-span-2 sm:col-span-1">
                    <FieldLabel htmlFor="alt-middle-name">Middle Name</FieldLabel>
                    <Input id="alt-middle-name" placeholder="Previous Middle Name" value={formData.altMiddleName} onChange={handleInputChange} />
                  </Field>
                  <Field className="col-span-2 sm:col-span-1">
                    <FieldLabel htmlFor="alt-last-name">Last Name <span className="text-destructive">*</span></FieldLabel>
                    <Input id="alt-last-name" placeholder="Previous Last Name" required={hasOtherNames === "yes"} value={formData.altLastName} onChange={handleInputChange} />
                  </Field>
                </FieldGroup>
              </div>
            )}

            {/* ADDRESS HISTORY SECTION */}
            <h2 className="text-2xl font-black text-primary border-t border-outline-variant/20 pt-8">{formData.firstName || "Borrower"}&apos;s Addresses</h2>
            
            {/* Styled Alert Banner matching screenshot */}
            <div className="bg-red-50 border border-red-200 text-red-500 p-4 rounded-md flex items-center gap-3 font-medium mt-4">
              <AlertTriangle size={20} className="shrink-0" />
              You must provide your most recent 2 years of address history
            </div>

            {/* Render Saved Addresses */}
            {addresses.length > 0 && (
              <div className="space-y-4 my-6">
                {addresses.map((addr) => (
                  <div key={addr.id} className="border border-outline-variant/30 p-5 rounded-md bg-surface-container-lowest shadow-sm flex justify-between items-start">
                    <div>
                      <p className="font-bold text-primary text-lg">{addr.street} {addr.unit && `Apt ${addr.unit}`}</p>
                      <p className="text-on-surface-variant">{addr.city}, {addr.state} {addr.zip}</p>
                      <p className="text-sm text-on-surface-variant mt-2">Status: {addr.housingStatus} {addr.monthlyPayment && `($${addr.monthlyPayment}/mo)`}</p>
                      <p className="text-sm font-medium text-secondary mt-1">
                        {addr.dateMovedIn || "N/A"} to {addr.isCurrent ? "Present" : (addr.dateMovedOut || "N/A")}
                      </p>
                    </div>
                    <button type="button" onClick={() => removeAddress(addr.id)} className="text-destructive hover:bg-destructive/10 p-2 rounded-md transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Address Form Engine */}
            {isAddingAddress ? (
              <div className="mt-6 space-y-6">
                <FieldGroup className="grid grid-cols-12 gap-6">
                  <Field className="col-span-12 sm:col-span-9">
                    <FieldLabel htmlFor="addr-street" className={!addrForm.street ? "text-red-500" : ""}>Street <span className="text-red-500">*</span></FieldLabel>
                    <Input id="addr-street" placeholder="123 Main St" value={addrForm.street} onChange={handleAddressChange} className={!addrForm.street ? "border-red-300 focus:ring-red-200" : ""} />
                    {!addrForm.street && <span className="text-xs text-red-500 mt-1 block">This field is required</span>}
                  </Field>
                  <Field className="col-span-12 sm:col-span-3">
                    <FieldLabel htmlFor="addr-unit">Unit</FieldLabel>
                    <Input id="addr-unit" placeholder="Apt 4B" value={addrForm.unit} onChange={handleAddressChange} />
                  </Field>

                  <Field className="col-span-12 sm:col-span-6">
                    <FieldLabel htmlFor="addr-city">City <span className="text-red-500">*</span></FieldLabel>
                    <Input id="addr-city" placeholder="City" value={addrForm.city} onChange={handleAddressChange} />
                  </Field>
                  <Field className="col-span-6 sm:col-span-3">
                    <FieldLabel htmlFor="addr-state" className={!addrForm.state ? "text-red-500" : ""}>State <span className="text-red-500">*</span></FieldLabel>
                    <select 
                      id="addr-state" 
                      value={addrForm.state} 
                      onChange={handleAddressChange}
                      className={`w-full px-3 py-2 border rounded-md focus:ring-secondary focus:border-secondary text-primary bg-white ${!addrForm.state ? 'border-red-300 text-red-500' : 'border-outline-variant/50'}`}
                    >
                      <option value="">Select...</option>
                      <option value="CA">CA</option>
                      <option value="NY">NY</option>
                      <option value="TX">TX</option>
                      <option value="FL">FL</option>
                      {/* Add full state list as needed */}
                    </select>
                    {!addrForm.state && <span className="text-xs text-red-500 mt-1 block">This field is required</span>}
                  </Field>
                  <Field className="col-span-6 sm:col-span-3">
                    <FieldLabel htmlFor="addr-zip">Zip <span className="text-red-500">*</span></FieldLabel>
                    <Input id="addr-zip" placeholder="12345" value={addrForm.zip} onChange={handleAddressChange} />
                  </Field>

                  <Field className="col-span-12 sm:col-span-6 flex flex-col justify-end">
                    <FieldLabel htmlFor="addr-date-moved-in">Date moved in</FieldLabel>
                    <Input id="addr-date-moved-in" type="date" value={addrForm.dateMovedIn} onChange={handleAddressChange} />
                  </Field>
                  
                  {/* Hide Moved Out if Current Residence */}
                  <div className="col-span-12 sm:col-span-6 flex items-end gap-4">
                    {!addrForm.isCurrent && (
                      <div className="flex-1 space-y-2">
                        <FieldLabel htmlFor="addr-date-moved-out">Date moved out</FieldLabel>
                        <Input id="addr-date-moved-out" type="date" value={addrForm.dateMovedOut} onChange={handleAddressChange} className="w-full" />
                      </div>
                    )}
                    <label className="flex items-center gap-3 border border-outline-variant/30 px-4 rounded-md bg-white text-sm font-medium whitespace-nowrap h-[42px] cursor-pointer shadow-sm">
                      <input type="checkbox" id="addr-is-current" checked={addrForm.isCurrent} onChange={handleAddressChange} className="w-4 h-4 cursor-pointer text-secondary" />
                      This is {formData.firstName || "the borrower"}&apos;s current residence.
                    </label>
                  </div>
                </FieldGroup>

                <div className="space-y-4 pt-4">
                  <FieldLabel>Housing status</FieldLabel>
                  {/* Styled as a grid of tile cards matching screenshot */}
                  <RadioGroup value={addrForm.housingStatus} onValueChange={(val) => setAddrForm(p => ({...p, housingStatus: val}))} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className={`flex items-center gap-3 p-6 border rounded-md cursor-pointer transition-all min-h-[80px] ${addrForm.housingStatus === 'Renting' ? 'border-blue-400 bg-blue-50' : 'border-outline-variant/30 bg-white hover:bg-slate-50'}`}>
                      <RadioGroupItem value="Renting" id="hs-rent" className="shrink-0" /> 
                      <span className="font-medium text-primary">Renting</span>
                    </label>
                    <label className={`flex items-center gap-3 p-6 border rounded-md cursor-pointer transition-all min-h-[80px] ${addrForm.housingStatus === 'Own' ? 'border-blue-400 bg-blue-50' : 'border-outline-variant/30 bg-white hover:bg-slate-50'}`}>
                      <RadioGroupItem value="Own" id="hs-own" className="shrink-0" /> 
                      <span className="font-medium text-primary">Own</span>
                    </label>
                    <label className={`flex items-center gap-3 p-6 border rounded-md cursor-pointer transition-all min-h-[80px] ${addrForm.housingStatus === 'No Expense' ? 'border-blue-400 bg-blue-50' : 'border-outline-variant/30 bg-white hover:bg-slate-50'}`}>
                      <RadioGroupItem value="No Expense" id="hs-none" className="shrink-0" /> 
                      <span className="font-medium text-primary leading-tight">No Expense<br/><span className="text-sm font-normal">(Living with Family)</span></span>
                    </label>
                  </RadioGroup>
                </div>

                {/* Only show Monthly Rent if Renting */}
                {addrForm.housingStatus === 'Renting' && (
                  <Field className="max-w-xs pt-2">
                    <FieldLabel htmlFor="addr-monthly-payment">Monthly rent amount</FieldLabel>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">$</span>
                      <Input id="addr-monthly-payment" type="number" placeholder="0.00" value={addrForm.monthlyPayment} onChange={handleAddressChange} className="pl-8" />
                    </div>
                  </Field>
                )}

                <div className="flex gap-4 pt-8">
                  <button type="button" onClick={saveAddress} className="bg-[#4CAF50] text-white px-6 py-3 rounded-md font-bold text-sm tracking-wide hover:brightness-110 uppercase shadow-sm">
                    Save New Address
                  </button>
                  {addresses.length > 0 && (
                    <button type="button" onClick={() => setIsAddingAddress(false)} className="bg-white border border-outline-variant/40 text-primary px-6 py-3 rounded-md font-bold text-sm tracking-wide hover:bg-slate-50 uppercase shadow-sm">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => setIsAddingAddress(true)} className="w-full mt-6 border-2 border-dashed border-outline-variant/40 text-primary p-6 rounded-xl font-bold hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2">
                <Plus size={20} /> ADD ANOTHER ADDRESS
              </button>
            )}

            {/* CONTACT INFO */}
            <FieldGroup className="grid max-w-xl grid-cols-2 pt-6 border-t border-outline-variant/20 mt-6">
              <Field>
                <FieldLabel htmlFor="fieldgroup-email">Email <span className="text-destructive">*</span></FieldLabel>
                <Input id="fieldgroup-email" type="email" placeholder="name@example.com" required value={formData.email} onChange={handleInputChange} />
              </Field>
              <Field>
                <FieldLabel htmlFor="fieldgroup-phone">Phone <span className="text-destructive">*</span></FieldLabel>
                <Input id="fieldgroup-phone" type="tel" placeholder="(123) 456-7890" required value={formData.phone} onChange={handleInputChange} />
              </Field>
            </FieldGroup>

            {/* DEMOGRAPHICS */}
            <h2 className="text-lg font-bold text-primary border-t border-outline-variant/20 pt-6">What&apos;s your birth date?</h2>
            <Field>
              <Input id="birth-date" type="date" required value={formData.birthDate} onChange={handleInputChange} className="max-w-xs" />
            </Field>

            <h2 className="text-lg font-bold text-primary">What&apos;s your citizenship status?</h2>
            <FieldSet className="w-full pt-2">
              <RadioGroup value={citizenship} onValueChange={setCitizenship} className="flex flex-col gap-4" required>
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="us-citizen" id="citizen-us" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="citizen-us" className="font-normal cursor-pointer leading-none">U.S. Citizen</FieldLabel>
                </Field>
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="permanent-resident" id="citizen-permanent" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="citizen-permanent" className="font-normal cursor-pointer leading-none">Permanent Resident Alien</FieldLabel>
                </Field>
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="non-resident" id="citizen-nonresident" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="citizen-nonresident" className="font-normal cursor-pointer leading-none">Non-Permanent Resident Alien</FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>

            <h2 className="text-lg font-bold text-primary">What&apos;s your Marital status?</h2>
            <FieldSet className="w-full max-w-xs pt-2">
              <RadioGroup value={maritalStatus} onValueChange={setMaritalStatus} className="flex flex-col gap-4" required>
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="married" id="marital-married" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="marital-married" className="font-normal cursor-pointer leading-none">Married</FieldLabel>
                </Field>
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="separated" id="marital-separated" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="marital-separated" className="font-normal cursor-pointer leading-none">Separated</FieldLabel>
                </Field>
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="unmarried" id="marital-unmarried" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="marital-unmarried" className="font-normal cursor-pointer leading-none">Unmarried</FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>

            {/* DEPENDENTS SECTION */}
            <h2 className="text-lg font-bold text-primary border-t border-outline-variant/20 pt-6">Does the borrower have any dependents?</h2>
            <FieldSet className="w-full max-w-xs pt-2">
              <RadioGroup value={hasDependents} onValueChange={setHasDependents} className="flex flex-row gap-8">
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="yes" id="dep-yes" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="dep-yes" className="font-bold cursor-pointer leading-none">Yes</FieldLabel>
                </Field>
                <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                  <RadioGroupItem value="no" id="dep-no" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                  <FieldLabel htmlFor="dep-no" className="font-bold cursor-pointer leading-none">No</FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>

            {hasDependents === "yes" && (
              <div className="pt-4">
                <h3 className="text-md font-bold text-primary mb-4">Please list the ages of all dependents</h3>
                <div className="space-y-3 mb-4 max-w-xl">
                  {dependents.map((dep) => (
                    <div key={dep.id} className="flex justify-between items-center border border-outline-variant/30 p-4 rounded-md bg-white shadow-sm">
                      <span className="font-medium text-on-surface">Age {dep.age}</span>
                      <button type="button" onClick={() => handleRemoveDependent(dep.id)} className="text-destructive hover:bg-destructive/10 p-2 rounded-md transition-colors flex items-center gap-2 text-sm font-bold">
                        <Trash2 size={16} /> REMOVE
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4 max-w-xl items-end bg-surface-container-lowest p-4 rounded-md border border-outline-variant/20">
                  <Field className="flex-1">
                    <FieldLabel htmlFor="new-dependent-age">Dependent Age</FieldLabel>
                    <Input id="new-dependent-age" type="number" min="0" max="100" placeholder="e.g. 5" value={newDependentAge} onChange={(e) => setNewDependentAge(e.target.value)} />
                  </Field>
                  <button type="button" onClick={handleAddDependent} className="bg-[#4CAF50] text-white px-6 py-3 rounded-md font-bold flex items-center gap-2 hover:brightness-110 transition-all h-[42px]">
                    <Plus size={18} /> ADD DEPENDENT
                  </button>
                </div>
              </div>
            )}

            {/* SSN & FINAL CONSENT */}
            <FieldGroup className="max-w-2xl pt-6 border-t border-outline-variant/20 mt-6">
              <Field>
                <FieldLabel htmlFor="input-ssn">Social Security Number <span className="text-destructive">*</span></FieldLabel>
                <Input id="input-ssn" type="password" placeholder="XXX-XX-XXXX" required value={formData.ssn} onChange={handleInputChange} />
              </Field>
              <h4 className="text-sm text-on-surface-variant pt-4">
                You understand that by clicking YES immediately following this notice, you are providing &apos;written instructions&apos; to MVP MortgagePros LLC under the Fair Credit Reporting Act authorizing MVP MortgagePros LLC to obtain information from your personal credit profile or other Information from Experian and/or other credit bureaus. You authorize MVP MortgagePros LLC to obtain such information solely in accordance with a Mortgage Loan Application.
              </h4>
              <FieldSet className="w-full max-w-xs pt-2">
                <RadioGroup value={creditConsent} onValueChange={setCreditConsent} className="flex flex-col gap-4">
                  <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                    <RadioGroupItem value="yes" id="consent-yes" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                    <FieldLabel htmlFor="consent-yes" className="font-normal cursor-pointer leading-none">Yes</FieldLabel>
                  </Field>
                  <Field orientation="horizontal" className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-md border border-outline-variant/30">
                    <RadioGroupItem value="no" id="consent-no" className="shrink-0 h-4 w-4 border border-primary text-primary focus:ring-secondary" />
                    <FieldLabel htmlFor="consent-no" className="font-normal cursor-pointer leading-none">No</FieldLabel>
                  </Field>
                </RadioGroup>
              </FieldSet>
            </FieldGroup>

            <div className="pt-6 flex items-center justify-between border-t border-outline-variant/20 mt-6">
              <a href="./" className="text-on-surface-variant font-bold hover:text-primary flex items-center gap-2 transition-colors">
                <ArrowLeft size={16} /> Return to Overview
              </a>
              <button
                type="submit"
                disabled={isSubmitting || addresses.length === 0}
                className="bg-secondary text-white px-10 py-4 rounded-md font-black tracking-tight hover:brightness-110 transition-all flex items-center gap-3 shadow-lg shadow-secondary/20 disabled:opacity-50"
              >
                {isSubmitting ? "Securing Data..." : "Submit Application"} <ArrowRight size={20} />
              </button>
            </div>
          </form>
        </div>

        {/* SECURITY SIDEBAR */}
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