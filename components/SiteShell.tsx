'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';

const nav=[['/','Home'],['/intake','Review Intake'],['/results','Review Results'],['/resolution','Resolution'],['/demo','Demo']] as const;
export function SiteShell({children}:{children:React.ReactNode}){
 const path=usePathname()??'/';const [open,setOpen]=useState(false);
 return <><a className="skip" href="#main">Skip to content</a><header className="site-header"><div className="nav-wrap"><Link href="/" className="brand" aria-label="Accord home" onClick={()=>setOpen(false)}><span className="brand-mark">A</span><span>Accord</span></Link><nav className={open?'primary-nav open':'primary-nav'} aria-label="Main navigation">{nav.map(([href,label])=><Link key={href} href={href} aria-current={path===href?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</nav><span className="nav-spacer"/><span className="prepay-chip">PRE-PAYMENT REVIEW</span><button className="menu-toggle" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button></div></header><main id="main" className="page-main">{children}</main><footer className="site-footer"><div className="footer-inner"><span>ACCORD · Evidence before payment</span><span>Human review required · No payments or automatic supplier contact</span></div></footer></>
}
