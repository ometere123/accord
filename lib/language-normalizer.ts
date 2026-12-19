/**
 * Conservative, reviewable normalization for common French and Nigerian
 * Pidgin commercial phrases. Source records are never replaced: callers keep
 * the original lines for evidence and use this derived text only for parsing.
 * Anything outside this small tested vocabulary must remain unresolved.
 */
export function normalizeAgreementLanguage(text:string):string{
 return text
  .replace(/₦/g,'NGN')
  .replace(/\bFournisseur\s*:/gi,'Supplier:')
  .replace(/\bAcheteur\s*:/gi,'Buyer:')
  .replace(/(?:Émetteur|Emetteur)\s*:/gi,'Issuer:')
  .replace(/\b(?:Commande|Bon de commande)\s*:?\s*(?=PO-)/gi,'Purchase: ')
  .replace(/à\s*(?=NGN\s*[\d])/gi,'at ')
  .replace(/\bchacun(?:e)?s?\b/gi,'each')
  .replace(/\bRemise\s+(?:de\s+)?(\d+)\s*%/gi,'$1% discount')
  .replace(/\b(\d+)\s*%\s+(?:de\s+)?remise\b/gi,'$1% discount')
  .replace(/\bLivraison\s+gratuite\b/gi,'free delivery')
  .replace(/\bLivraison\s+sans\s+frais\b/gi,'free delivery')
  .replace(/\bAucun\s+frais\s+de\s+livraison\b/gi,'free delivery')
  .replace(/\bGarantie\s+(?:de\s+)?(\d+)\s+mois\b/gi,'$1-month warranty')
  .replace(/\b(?:Remise|Rabais)\s+NGN\s*([\d,]+)/gi,'Discount NGN $1')
  .replace(/\bLivraison\s+NGN\s*([\d,]+)/gi,'Delivery NGN $1')
  .replace(/\bTaxe\s+NGN\s*([\d,]+)/gi,'Tax NGN $1')
  .replace(/\b(?:Total\s+à\s+payer|Montant\s+total)\s+NGN\s*([\d,]+)/gi,'TOTAL DUE NGN $1')
  .replace(/\bGarantie\s+(\d+)\s+mois\b/gi,'Warranty $1 months')
  .replace(/\b(?:frais de livraison|delivery fee)\s+(?:de\s+|of\s+)?NGN\s*([\d,]+)/gi,'freight fee NGN $1')
  .replace(/\bI\s+accept\s+NGN\s*([\d,]+)\s+(?:de\s+)?(?:frais de livraison|delivery fee)\b/gi,'I accept NGN $1 freight')
  .replace(/\bI\s+no\s+(?:agree|gree|accept)(?:\s+am)?\b/gi,'I reject')
  .replace(/\bI\s+no\s+want\b/gi,'I reject')
  .replace(/\bJe\s+n['’]accepte\s+pas\b/gi,'I reject')
  .replace(/\bJe\s+refuse\b/gi,'I reject')
  .replace(/\bJe\s+ne\s+suis\s+pas\s+d['’]accord\b/gi,'I reject')
  .replace(/\bJ['’]accepte\b/gi,'I accept')
  .replace(/\bI\s+accept\s+(?:les\s+)?frais\s+de\s+livraison\s+(?:de\s+)?NGN\s*([\d,]+)/gi,'I accept NGN $1 freight')
  .replace(/\bI\s+accept\s+NGN\s*([\d,]+)\s+(?:de\s+)?frais\s+de\s+livraison\b/gi,'I accept NGN $1 freight')
  .replace(/\bI\s+accept\s+(?:les\s+)?freight\s+fee\s+NGN\s*([\d,]+)/gi,'I accept NGN $1 freight')
  .replace(/\bI\s+accept\s+freight\s+fee\s+NGN\s*([\d,]+)/gi,'I accept NGN $1 freight')
  .replace(/\b(?:delivery|freight)\s+fee\s+(?:na|is|at)\s+NGN\s*([\d,]+)/gi,'freight fee NGN $1')
  .replace(/\b(?:Buyer:\s*I\s+accept|Buyer:\s*I\s+gree)\s+freight\s+fee\s+NGN\s*([\d,]+)/gi,'Buyer: I accept NGN $1 freight')
  .replace(/\bJe\s+confirme\b/gi,'Confirmed')
  .replace(/\bsous\s+réserve\s+de\b/gi,'subject to')
  .replace(/\bI\s+gree\b/gi,'I accept')
  .replace(/\bI\s+no\s+accept\b/gi,'I reject')
  .replace(/\bno\s+charge\s+delivery\b/gi,'free delivery')
  .replace(/\bdelivery\s+no\s+(?:cost|charge|fee)\b/gi,'free delivery')
  .replace(/\bdelivery\s+free\b/gi,'free delivery')
  .replace(/\bdiscount\s+dey\b/gi,'discount')
  .replace(/\bwarranty\s+na\s+(\d+)\s+months?\b/gi,'Warranty $1 months')
  .replace(/\bna\s+(?=NGN\s*[\d])/gi,'at ')
  .replace(/\bTOTAL\s+(?:TO\s+PAY|AMOUNT\s+DUE)\s+NGN\s*([\d,]+)/gi,'TOTAL DUE NGN $1')
  .replace(/[ \t]+/g,' ');
}
