'use client';
import {createContext,useContext} from 'react';
import {createLibrary,defineComponent,action,useTriggerAction} from '@openuidev/react-lang';
import {z} from 'zod/v4';
import type {Review} from './domain';

export const ReviewContext=createContext<Review|null>(null);
const money=(amount:number|null)=>amount===null?'Unresolved':`NGN ${amount.toLocaleString('en-US')}`;

const Summary=defineComponent({
 name:'ReviewSummary',description:'Show verified current review totals and status. Provide reviewId and revision only.',
 props:z.object({reviewId:z.string(),revision:z.number()}),
 component:function ReviewSummary({props}){const review=useContext(ReviewContext);if(!review||review.revision!==props.revision)return null;return <div className="generated-card"><strong>Verified review summary</strong><p>{review.status==='CHECKED'?'Checked':'Review required'} · Agreed {money(review.agreed)} · Invoiced {money(review.invoiced)} · Difference {money(review.supportedDelta)}</p></div>}
});
const Evidence=defineComponent({
 name:'EvidencePair',description:'Inspect source evidence for one current difference ID.',
 props:z.object({differenceId:z.string(),action:action().optional()}),
 component:function EvidencePair({props}){const review=useContext(ReviewContext),trigger=useTriggerAction();if(!review?.issues.some(x=>x.id===props.differenceId))return null;return <button className="generated-card interactive" onClick={()=>trigger('Inspect evidence',undefined,props.action)}>Inspect sources for {props.differenceId}</button>}
});
const Breakdown=defineComponent({
 name:'PriceBreakdown',description:'Select an independently calculated supported monetary issue by current ID.',
 props:z.object({differenceId:z.string(),action:action().optional()}),
 component:function PriceBreakdown({props}){const review=useContext(ReviewContext),trigger=useTriggerAction();const issue=review?.issues.find(x=>x.id===props.differenceId&&x.status==='supported'&&x.delta!==null);if(!issue||review?.status!=='CHECKED')return null;return <button className="generated-card interactive" onClick={()=>trigger('Select monetary issue',undefined,props.action)}>Select {issue.key} · {money(issue.delta)} for correction</button>}
});
const Terms=defineComponent({
 name:'TermsComparison',description:'Select a supported nonmonetary issue by current ID.',
 props:z.object({differenceId:z.string(),action:action().optional()}),
 component:function TermsComparison({props}){const review=useContext(ReviewContext),trigger=useTriggerAction();const issue=review?.issues.find(x=>x.id===props.differenceId&&x.status==='supported'&&x.delta===null);if(!issue||review?.status!=='CHECKED')return null;return <button className="generated-card interactive" onClick={()=>trigger('Select term issue',undefined,props.action)}>Select {issue.key} term for correction</button>}
});
const Clarify=defineComponent({
 name:'ClarificationPanel',description:'Inspect an unresolved amendment without making a monetary claim.',
 props:z.object({unresolvedId:z.string(),action:action().optional()}),
 component:function ClarificationPanel({props}){const review=useContext(ReviewContext),trigger=useTriggerAction();if(!review?.issues.some(x=>x.id===props.unresolvedId&&x.status==='unresolved'))return null;return <button className="generated-card interactive" onClick={()=>trigger('Inspect unresolved issue',undefined,props.action)}>Clarify {props.unresolvedId}</button>}
});
const Composer=defineComponent({
 name:'DisputeComposer',description:'Offer the app-validated current review create draft action.',
 props:z.object({reviewId:z.string(),action:action().optional()}),
 component:function DisputeComposer({props}){const review=useContext(ReviewContext),trigger=useTriggerAction();if(!review||review.status!=='CHECKED'||!review.issues.some(x=>x.status==='supported'))return null;return <button className="generated-card interactive" onClick={()=>trigger('Create correction draft',undefined,props.action)}>Create correction draft</button>}
});
const Match=defineComponent({
 name:'MatchSummary',description:'Show ready for review only when the verified current review is a clean match.',
 props:z.object({reviewId:z.string()}),
 component:function MatchSummary(){const review=useContext(ReviewContext);if(!review||review.status!=='CHECKED'||review.supportedDelta!==0||review.issues.length)return null;return <div className="generated-card">Ready for review · verified clean match</div>}
});
const Stack=defineComponent({name:'Stack',description:'A vertical review workspace. Arrange sections for the case.',props:z.object({items:z.array(z.union([Summary.ref,Evidence.ref,Breakdown.ref,Terms.ref,Clarify.ref,Composer.ref,Match.ref]))}),component:({props,renderNode})=><div className="generated-stack">{renderNode(props.items)}</div>});
export const library=createLibrary({root:'Stack',components:[Stack,Summary,Evidence,Breakdown,Terms,Clarify,Composer,Match]});
