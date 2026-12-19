// Safe synthetic outputs captured from the prior live Gemini verification.
// They are rendered directly; this module never calls a provider.
export const monetaryRecording=`root = Stack([summary, priceDiscount, priceDelivery, termsWarranty, dispute])
summary = ReviewSummary("rev-1", 4)
priceDiscount = PriceBreakdown("discount", @ToAssistant("select:discount"))
priceDelivery = PriceBreakdown("delivery", @ToAssistant("select:delivery"))
termsWarranty = TermsComparison("warranty", @ToAssistant("select:warranty"))
dispute = DisputeComposer("rev-1", @ToAssistant("draft"))`;
export const ambiguityRecording=`root = Stack([summary, item1, item2, item3, composer])
summary = ReviewSummary("rev-01", 1)
item1 = PriceBreakdown("discount", @ToAssistant("select:discount"))
item2 = TermsComparison("warranty", @ToAssistant("select:warranty"))
item3 = ClarificationPanel("delivery", @ToAssistant("inspect:delivery"))
composer = DisputeComposer("rev-01", @ToAssistant("draft"))`;
