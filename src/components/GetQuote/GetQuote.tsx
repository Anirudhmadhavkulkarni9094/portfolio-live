"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projectTypes = ["Landing page", "Business website", "Website redesign", "SaaS or MVP", "Custom web application", "Backend or API development", "Maintenance and support", "Other"];
const budgets = ["Under $500", "$500–$1,000", "$1,000–$2,500", "$2,500–$5,000", "$5,000–$10,000", "Above $10,000", "Not sure yet"];
const timelines = ["As soon as possible", "Within 1 month", "1–3 months", "3+ months", "Flexible"];
const initial = { name: "", email: "", company: "", website: "", projectType: "", budget: "", timeline: "", details: "", websiteConfirm: "" };

export default function GetQuote() {
 const [form, setForm] = useState(initial); const [busy, setBusy] = useState(false); const [status, setStatus] = useState<{type:"success"|"error"; message:string}|null>(null);
 const update = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) => setForm({...form,[e.target.name]:e.target.value});
 async function submit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); setBusy(true); setStatus(null);
  try { const response=await fetch("/api/send-quote",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)}); const result=await response.json(); if(!response.ok) throw new Error(result.message||"Your enquiry could not be sent. Please try again."); setStatus({type:"success",message:result.message}); setForm(initial); }
  catch(err) { setStatus({type:"error",message:err instanceof Error?err.message:"Something went wrong. Please try again."}); } finally { setBusy(false); }
 }
 return <div className="contact-form-wrap"><div className="contact-form-intro"><p className="contact-overline">A project in mind?</p><p>Share a little context and I&apos;ll get back to you.</p></div>
 <form className="contact-form" onSubmit={submit}>
  <div className="contact-field"><label htmlFor="contact-name">Full name</label><input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={update} required maxLength={120}/></div>
  <div className="contact-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} required maxLength={254}/></div>
  <div className="contact-field"><label htmlFor="contact-company">Company <span>(optional)</span></label><input id="contact-company" name="company" autoComplete="organization" value={form.company} onChange={update} maxLength={120}/></div>
  <div className="contact-field"><label htmlFor="contact-website">Website <span>(optional)</span></label><input id="contact-website" name="website" type="url" autoComplete="url" value={form.website} onChange={update} placeholder="https://" maxLength={2048}/></div>
  <div className="contact-field"><label htmlFor="contact-project">Project type</label><select id="contact-project" name="projectType" value={form.projectType} onChange={update} required><option value="">Choose a project type</option>{projectTypes.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="contact-field"><label htmlFor="contact-budget">Estimated budget</label><select id="contact-budget" name="budget" value={form.budget} onChange={update} required><option value="">Choose a budget</option>{budgets.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="contact-field"><label htmlFor="contact-timeline">Expected timeline</label><select id="contact-timeline" name="timeline" value={form.timeline} onChange={update} required><option value="">Choose a timeline</option>{timelines.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="contact-field contact-field-wide"><label htmlFor="contact-details">Project description</label><textarea id="contact-details" name="details" rows={4} value={form.details} onChange={update} required minLength={20} maxLength={5000} placeholder="What are you looking to build, and what should it help you achieve?"/></div>
  <div className="honeypot" aria-hidden="true"><label htmlFor="website-confirm">Leave this field empty</label><input id="website-confirm" name="websiteConfirm" tabIndex={-1} autoComplete="off" value={form.websiteConfirm} onChange={update}/></div>
  <div className="contact-form-actions"><button type="submit" disabled={busy}>{busy?"Sending…":"Send project enquiry"}<ArrowUpRight size={15} aria-hidden="true"/></button>{status&&<p className={`contact-form-status contact-form-status-${status.type}`} role={status.type==="error"?"alert":"status"}>{status.message}</p>}</div>
 </form></div>;
}
