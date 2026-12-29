"use client";

import { useId, useState } from "react";
import { parsePhoneNumberFromString } from "libphonenumber-js/min";

export function PhoneField({ label, name, defaultValue = "", required = false }: { label: string; name: string; defaultValue?: string; required?: boolean }) {
  const id = useId();
  const initial = parsePhoneNumberFromString(defaultValue, "NG");
  // Numbers saved before Reelch became Nigeria-only keep their own country code.
  const [value, setValue] = useState(initial?.countryCallingCode === "234" ? initial.nationalNumber : defaultValue);
  const parsed = parsePhoneNumberFromString(value, "NG");
  const combined = value.trim() ? parsed?.number ?? (value.trim().startsWith("+") ? value.trim() : `+234${value.replace(/\D/g, "").replace(/^0+/, "")}`) : "";

  return <div className="phone-field block text-sm font-bold">
    <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
    <div className="mt-2 flex min-h-12 overflow-hidden rounded-xl border border-black/12 bg-white focus-within:border-[#6558ff] focus-within:ring-4 focus-within:ring-[#6558ff]/10">
      {!value.trim().startsWith("+") && <span className="flex shrink-0 items-center border-r border-black/10 bg-[#f6f5f0] px-3 text-base font-normal">+234</span>}
      <input id={id} type="tel" inputMode="tel" autoComplete="tel" value={value} required={required}
        placeholder="0801 234 5678"
        onChange={event => {
          const next = event.target.value;
          const pasted = next.trim().startsWith("+234") ? parsePhoneNumberFromString(next) : undefined;
          setValue(pasted?.isValid() ? pasted.nationalNumber : next);
        }}
        onInput={event => event.currentTarget.setCustomValidity(/^[+\d\s().-]*$/.test(event.currentTarget.value) ? "" : "Enter a valid phone number.")}
        minLength={6} maxLength={26} className="min-w-0 flex-1 border-0 bg-transparent px-3 py-3 text-base font-normal outline-none" />
    </div>
    <input type="hidden" name={name} value={combined} />
  </div>;
}
