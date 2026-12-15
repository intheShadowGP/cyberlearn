# Information Security Policy – Verlaine Optics (fictional company)

## 1. Objectives and scope

This policy aims to protect the confidentiality, integrity and availability of company information, because an outage of the online shop longer than four hours causes a direct loss of revenue.
It applies to all 380 employees, to temporary staff and to the contractors who access the information system, as well as to the 14 stores, the head office and the online platform.
The scope covers workstations, servers, the network, business applications and services hosted by third parties.
The policy is approved by executive management, which commits to providing the necessary resources, and it is signed by the chief executive.
It is based on the ANSSI cyber hygiene guide and on Article 32 of the GDPR.

## 2. Governance and responsibilities

The chief information security officer (CISO) drives the policy and reports to the chief executive, in order to stay independent from the IT department.
A security committee brings together executive management, the IT director, the legal department and the data protection officer every quarter.
The chief executive arbitrates residual risks; the IT department applies technical measures; each department head is responsible for compliance in their team.
The policy is reviewed every year by the security committee and approved by executive management.

## 3. Information classification

Information is classified into four levels, because handling rules depend on sensitivity.

| Level | Assignment criterion | Handling rule |
| --- | --- | --- |
| Public | No impact if disclosed | Free distribution |
| Internal | Limited embarrassment if disclosed | Internal use only |
| Confidential | Financial or legal impact | Encryption and named access |
| Secret | Major strategic impact | Encrypted storage, marking and traceability |

The information owner, appointed by the department head, assigns the level and marks the document. Personal data is at least confidential under the GDPR.

## 4. Identity and access management

Every access follows the least privilege and need to know principles, in order to limit the impact of a compromised account.
Multi-factor authentication is mandatory for all remote access and for all administration accounts.
Passwords are at least 14 characters long.
Access rights are reviewed every six months by application owners, and the accounts of leavers are disabled within 24 hours of their departure.
Privileged accounts are separate from standard accounts and logged.

## 5. Asset management

The IT department maintains an inventory of all equipment, software and services, reviewed every quarter, so that the really exposed estate is known.
Each asset has an appointed owner and a criticality rated on the impact of an outage.
The lifecycle is tracked until secure disposal, and end of life equipment is removed from the network within 30 days of the end of support.

## 6. Risk management

Risks are analysed with the EBIOS Risk Manager method, because it is recommended by ANSSI and suited to our size.
The CISO identifies threats and vulnerabilities, then assesses the likelihood and severity of each scenario on a scale from 1 to 4.
Treatment consists of reducing, accepting, transferring or avoiding each risk in a treatment plan monitored by the security committee.
Residual risk is accepted in writing by the chief executive, and the risk review is annual.

## 7. Infrastructure and operations security

The network is segmented into separate zones (stores, head office, online platform, servers), in order to contain a compromise.
Configurations follow hardening baselines and critical patches are applied within 15 days, the others within 60 days.
Confidential data is encrypted at rest and in transit with TLS 1.2 at least.
Security logs are centralised and kept for 12 months to allow investigations.

## 8. Incident management

Suspicious events are detected by monitoring and reported to the CISO through a dedicated mailbox, with an on call rota run by the security team.
The response procedure provides for escalation to the crisis cell when an incident affects customer data or stops the online platform for more than one hour.
A personal data breach is notified to the supervisory authority within 72 hours, in line with the GDPR; the legal director prepares the notification.
Every major incident leads to a lessons learned review within 30 days, in order to fix the causes.

## 9. Supplier relationships

Every contract with a supplier that processes data includes a security annex, because the supplier's security conditions ours.
Critical suppliers are inventoried and assessed by questionnaire before signature, then every year.
Their access is named, time-limited and removed at the end of the contract, and the contract provides for data reversibility.

## 10. Continuity and backups

A continuity plan and a recovery plan are maintained for the critical activities identified by an impact analysis.
Critical data is backed up every day with an offline copy, and a restoration test is carried out every quarter.
Recovery objectives are an RTO of 4 hours for the online platform and an RPO of 24 hours.

## 11. Awareness and training

All new hires take an awareness session in their first week, and all staff take an annual session.
Phishing simulations are run every quarter; the click rate must stay below 5%.
Administrators and executives receive specific training. Every employee signs the acceptable use charter.

## 12. Control, compliance and continuous improvement

The CISO presents indicators to the security committee every quarter (patch rate, incidents, simulation results).
An internal audit is carried out every year, and gaps lead to a corrective action plan tracked until closure.
Executive management conducts an annual review, which decides on the update of the policy.
