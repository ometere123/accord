import type {Metadata} from 'next';
import './style.css';
export const metadata:Metadata={title:'Accord | Invoice review',description:'Review invoice terms against accepted messages.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
