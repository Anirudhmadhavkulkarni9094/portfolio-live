import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";
export const metadata:Metadata={metadataBase:new URL(SITE_URL),title:{default:"Anirudh Kulkarni — Independent Software Engineer",template:"%s | Anirudh Kulkarni"},alternates:{canonical:"/"},description:"Anirudh Kulkarni is an independent full-stack developer in Bengaluru, India, building websites, SaaS products and custom web applications for ambitious businesses.",openGraph:{title:"Anirudh Kulkarni — Independent Software Engineer",description:"Thoughtful software for ambitious businesses. Selected work, services and notes from Anirudh Kulkarni.",type:"website",url:"/",siteName:"Anirudh Kulkarni",images:["/opengraph-image"]},twitter:{card:"summary_large_image",title:"Anirudh Kulkarni — Independent Software Engineer",description:"Thoughtful software for ambitious businesses.",images:["/opengraph-image"]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className="antialiased">{children}{process.env.VERCEL&&<Analytics/>}</body></html>}
