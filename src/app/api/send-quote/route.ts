import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const allowed = {
 projectType: ["Landing page","Business website","Website redesign","SaaS or MVP","Custom web application","Backend or API development","Maintenance and support","Other"],
 budget: ["Under $500","$500–$1,000","$1,000–$2,500","$2,500–$5,000","$5,000–$10,000","Above $10,000","Not sure yet"],
 timeline: ["As soon as possible","Within 1 month","1–3 months","3+ months","Flexible"],
};
const requests = new Map<string, { count:number; start:number }>();
function safe(value:string){return value.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));}
function text(body:Record<string,unknown>, key:string, max:number){const v=body[key]; return typeof v==="string"?v.trim().slice(0,max):"";}
export async function POST(req:Request){
 const ip=(req.headers.get("x-forwarded-for")||"unknown").split(",")[0].trim(); const now=Date.now(); const previous=requests.get(ip);
 if(previous&&now-previous.start<60_000&&previous.count>=5)return NextResponse.json({message:"Too many enquiries in a short time. Please try again shortly."},{status:429});
 requests.set(ip,previous&&now-previous.start<60_000?{...previous,count:previous.count+1}:{count:1,start:now});
 try{
  const raw:unknown=await req.json(); if(!raw||typeof raw!=="object"||Array.isArray(raw))return NextResponse.json({message:"Invalid form submission."},{status:400}); const b=raw as Record<string,unknown>;
  if(text(b,"websiteConfirm",200))return NextResponse.json({message:"Your enquiry has been received."});
  const name=text(b,"name",120), email=text(b,"email",254), company=text(b,"company",120), website=text(b,"website",2048), projectType=text(b,"projectType",80), budget=text(b,"budget",40), timeline=text(b,"timeline",60), details=text(b,"details",5000);
  if(!name||!email||!projectType||!budget||!timeline||details.length<20)return NextResponse.json({message:"Please complete each required field and add at least 20 characters about the project."},{status:400});
  if(!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email))return NextResponse.json({message:"Enter a valid email address."},{status:400});
  if(!(allowed.projectType as readonly string[]).includes(projectType)||!(allowed.budget as readonly string[]).includes(budget)||!(allowed.timeline as readonly string[]).includes(timeline))return NextResponse.json({message:"Choose a valid project type, budget and timeline."},{status:400});
  if(website&&!/^https?:\/\//i.test(website))return NextResponse.json({message:"Website URL must begin with http:// or https://."},{status:400});
  if(!process.env.EMAIL_ID||!process.env.EMAIL_PASS)return NextResponse.json({message:"Email delivery is not configured yet. Please email Anirudh directly."},{status:503});
  const transporter=nodemailer.createTransport({service:"Gmail",auth:{user:process.env.EMAIL_ID,pass:process.env.EMAIL_PASS}});
  const fields={Name:name,Email:email,Company:company||"Not provided",Website:website||"Not provided","Project type":projectType,Budget:budget,Timeline:timeline,Description:details};
  const html=Object.entries(fields).map(([k,v])=>`<p><strong>${safe(k)}:</strong> ${safe(v).replace(/\n/g,"<br>")}</p>`).join("");
  await transporter.sendMail({from:`"Portfolio enquiry" <${process.env.EMAIL_ID}>`,to:process.env.CONTACT_EMAIL||"anirudh.kulkarni.dev@gmail.com",replyTo:email,subject:`Project enquiry: ${name.replace(/[\r\n]/g," ")}`,html:`<h2>New project enquiry</h2>${html}`});
  return NextResponse.json({message:"Thanks — your enquiry has been sent. I’ll be in touch."});
 }catch(error){console.error("Enquiry email failed:",error);return NextResponse.json({message:"Your enquiry could not be sent. Please try again or email Anirudh directly."},{status:500});}
}
