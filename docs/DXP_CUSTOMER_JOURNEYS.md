# Neptune Quest DXP — Customer Journeys

**Phase:** 0  
**Status:** Target design (not implemented except public enquiry → Lead)  
**Rule:** Service-specific lifecycles; shared CRM/sales/finance services.

---

## 0. Shared spine

```
Discovery (CMS/Web) → Enquiry/Lead (CRM) → Qualify → Quote (Sales)
  → Accept → Booking/Service Order → Reservations/Fulfilment
  → Payment records → Delivery → Feedback / Retention
```

Not every service uses every stage.

---

## H1. Safari / tourism

1. Discover destination/package (CMS/static today)  
2. Explore package  
3. Submit safari enquiry  
4. CRM identifies/creates Contact  
5. Lead classified safari  
6. Qualify  
7. Supplier identification (Supplier module)  
8. Availability/rates verified (**manual/authorized integration** — never invent)  
9. Quotation  
10. Proposal to customer  
11. Change requests or accept  
12. Booking  
13. Supplier reservations confirmed  
14. Payment recorded  
15. Itinerary + documents  
16. Trip  
17. Complete  
18. Feedback / referral  

**Track:** destination, dates, travelers, accommodation category, interests, transfers, supplier, confirmation, payment, completion.

**As-is:** Steps 1–3 + Lead row. Rest **Not started**.

---

## H2. Flights

Enquiry → passenger needs → authorized options (catalogue or approved process) → quote → accept → booking → ticketing reference → payment/docs → support.

**Honesty rule:** Static catalogue ≠ live inventory/pricing. UI must not imply real-time stock.

**As-is:** Catalogue pages + quote lead. Ticketing ops **Not started**.

---

## H3. Cruise

Discover → preferences → cruise lead → supplier availability verification → cabin/rates verify → quote → confirm → supplier booking → payment schedule (if contractual) → docs → pre-departure → completion/feedback.

**Never invent availability or prices.**

**As-is:** Browse + RapidAPI search path + lead. Ops lifecycle **Not started**.

---

## H4. Hotel / accommodation

Request → shortlist → verify rates → quote → confirm → reservation → supplier confirmation → payment → stay window monitor → complete.

---

## H5. Student logistics (accepted students only)

1. Discover Neptune Quest  
2. Student logistics enquiry  
3. Staff verifies institutional acceptance  
4. Student profile + case  
5. Institution/destination recorded  
6. Assess logistics needs  
7–9. Flight / accommodation / airport pickup requirements  
10. Proposal  
11. Approve services  
12. Booking + payment processes  
13. Collect travel documents  
14. Pre-departure checklist  
15. Confirm arrival arrangements  
16. Coordinate pickup  
17. Acknowledge arrival  
18. Post-arrival support  
19. Close case when agreed services done  

**Dashboard needs:** pending docs, departures, flights, accommodation, pickups, arrivals, open cases.  
**ACL:** identity documents restricted.

**As-is:** Marketing pages + enquiry→Lead. Case module **Not started**.

---

## H6. Corporate travel

Company interest → org + contacts → requirements → BD qualify → proposal → contract/terms review → account setup → employee travel requests → coordinate → invoice/pay → account review → retention.

---

## H7. Global workforce

### Employer

Discover → workforce requirements → org/contact → qualify → job order → review requirements → terms → contract/authorization checks → sourcing (when authorized) → screen → interviews → shortlist/selection → placement docs → compliance/travel if applicable → pre-departure → placement → post-placement follow-up.

### Candidate

Opportunity (authorized) → apply → profile → eligibility screen → verify quals → assessment → interview → shortlist/reject → employer decision → documentation → compliance → pre-departure → placement tracking → post-placement.

**Statuses (candidate):** New → Application Received → Screening → Assessment → Interview → Shortlisted → Employer Review → Selected → Documentation → Compliance Review → Ready for Departure → Placed → Completed / Rejected / Withdrawn.

**Safeguards:** no employment/visa guarantees; protect documents; consent/retention; separate access; compliance verification; no unauthorized job publication.

**As-is:** Marketing workforce pages. Ops module **Not started**.

---

## H8. Airport transfer

Request → pickup/drop details → datetime → passengers/luggage → assign supplier/vehicle → price/terms → approve → schedule → driver contacts → pickup confirm → close.

---

## Cross-journey: Customer 360

One Contact may participate in safari + cruise + student relative + corporate contact + employer contact over time. DXP must show consolidated timeline without duplicate person records.
