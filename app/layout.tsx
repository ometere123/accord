import type {Metadata} from 'next';
import {GeistSans} from 'geist/font/sans';
import {GeistMono} from 'geist/font/mono';
import './style.css';
import {AccordStateProvider} from '@/components/AccordState';
import {SiteShell} from '@/components/SiteShell';
export const metadata:Metadata={title:'Accord | Know what was agreed before you pay',description:'Reconcile supplier invoices against the terms confirmed in conversation, with cited evidence and deterministic review.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body><AccordStateProvider><SiteShell>{children}</SiteShell></AccordStateProvider></body></html>}
