'use client';
import {createContext,useContext,useState,type Dispatch,type ReactNode,type SetStateAction} from 'react';
import type {Inputs,Review,draft} from '@/lib/domain';

export type AccordDraft={text:string;receipt:ReturnType<typeof draft>['receipt'] & {sourceHashes?:Record<string,string>}};
export type AccordState={
 inputs:Inputs;revision:number;result:Review|null;code:string;streaming:boolean;error:string;
 selected:string[];focus:string|null;out:AccordDraft|null;demo:boolean;
 confirmed:boolean;providerConsent:boolean;pdfRef:string|null;imageRef:string|null;invoiceImageRef:string|null;audioRef:string|null;
};
export const emptyInputs:Inputs={quote:'',messages:'',invoice:'',amendment:''};
const initial:AccordState={inputs:emptyInputs,revision:0,result:null,code:'',streaming:false,error:'',selected:[],focus:null,out:null,demo:false,confirmed:false,providerConsent:false,pdfRef:null,imageRef:null,invoiceImageRef:null,audioRef:null};
const StateContext=createContext<{state:AccordState;setState:Dispatch<SetStateAction<AccordState>>}|null>(null);
export function AccordStateProvider({children}:{children:ReactNode}){const [state,setState]=useState(initial);return <StateContext.Provider value={{state,setState}}>{children}</StateContext.Provider>}
export function useAccordState(){const value=useContext(StateContext);if(!value)throw new Error('AccordStateProvider is missing');return value}
