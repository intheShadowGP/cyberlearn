# Third-party risk assessment – Merovia Insurance (fictional company)

## 1. Third-party inventory

The supplier register, kept by the procurement department and reviewed every quarter, lists 86 suppliers and service providers. Each line states the service provided, the internal owner and the data or systems concerned.

| Supplier | Service provided | Internal owner | Data concerned | Criticality |
| --- | --- | --- | --- | --- |
| Cloudane hosting | Hosting of the contract management system | Chief information officer | Personal data of 400,000 policyholders | Critical |
| Gestia | Outsourced claims handling | Claims director | Personal and health data | Critical |
| Printo | Letter printing | Mail manager | Names and addresses | Standard |

## 2. Third-party criticality

The criticality criteria are the impact of a failure on the business, the substitutability of the supplier, the sensitivity of the data entrusted and the extent of its access.
A third party is critical if its outage stops an essential activity for more than 24 hours or if it processes data of more than 100,000 people, because these cases expose the company to a penalty and to customer loss. Cloudane and Gestia are critical; Printo is standard, because it is easily replaced.

## 3. Classification and requirement levels

Three tiers are defined: critical, important and standard. The requirement level is proportionate to criticality.

| Tier | Pre-contract assessment | Monitoring | Contractual requirements |
| --- | --- | --- | --- |
| Critical | Questionnaire and audit | Quarterly review | Full clauses, audit right, reversibility |
| Important | Questionnaire | Annual review | Security clauses |
| Standard | Self-declaration | Review every two years | General clauses |

## 4. Pre-contract assessment

Before any signature, a security questionnaire is sent to the supplier, and the evidence requested is its certifications (ISO 27001, SOC 2) and its latest audit report.
For critical third parties, an on-site audit completes the questionnaire. The supplier risk committee, chaired by the CISO, decides to accept or refuse and records the residual risks.

## 5. Contractual requirements

Every contract with a critical third party includes a security annex, an incident notification clause within 24 hours, an annual audit right, control of subcontracting through prior authorisation and a reversibility clause.
These clauses are required because Article 28 of the GDPR imposes a contract with the processor and because the DORA regulation and the NIS 2 directive strengthen oversight of providers. The legal department approves each contract.

## 6. Third-party access management

Provider access is named and limited to least privilege, with mandatory multi-factor authentication. It is logged and reviewed every quarter by the internal owner.
Access is removed at the end of the engagement, and at the latest 48 hours after the end of the contract, because a forgotten account is an entry point.

## 7. Protection of entrusted data

The nature of the data (personal and health data) is stated in each contract. Data is hosted in the European Union, with no transfer outside the EU without written authorisation, and encrypted at rest and in transit.
Gestia acts as a processor under the GDPR, with a processing agreement compliant with Article 28. Data is deleted within 30 days of the end of the contract.

## 8. Cascading subcontracting

The subcontractors of critical third parties are identified in the contract and subject to prior authorisation. The same security requirements are passed down by the supplier to its own subcontractors.
Cloudane relies on a data centre operator, which creates a common dependency with another supplier; this concentration risk is tracked by the committee.

## 9. Ongoing monitoring

Reviews are quarterly for critical third parties and annual for important ones, and are run by the internal owner of the supplier with the CISO.
The indicators tracked are service level, number of incidents and gaps found. Gaps lead to an action plan tracked until closure, and the risk is reassessed after any major change.

## 10. Supplier incident management

The supplier notifies any security incident within 24 hours to the security on-call, whose contacts are appended to the contract. The response procedure provides for escalation to the crisis cell.
Critical third parties provide their business continuity plan, and each incident leads to a lessons learned review shared with the supplier.

## 11. Reversibility and exit plan

An exit plan is written for each critical third party: data export formats, a 30-day return deadline, and an alternative identified on the market.
A reversibility test is carried out every year for Cloudane, to check that migration can be done within the planned deadline.

## 12. End of the relationship

At the end of the contract, access is removed within 48 hours and data is returned then destroyed, with a destruction certificate signed by the supplier within 30 days.
A relationship review is presented to the supplier risk committee in order to capitalise on lessons learned.
