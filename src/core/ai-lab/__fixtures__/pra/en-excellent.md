# IT disaster recovery plan – Kérialys (fictional payroll software company)

## 1. Technical scope

This plan covers the production environments hosted in two data centres (Paris and Lyon) and in the cloud, in order to restore the online payroll service used by 1,200 customers.
The systems covered are the payroll application, the customer database, the directory, the network, DNS and email. Development environments are out of scope, because they are rebuilt from source code.
The scenarios addressed are ransomware encrypting production, the loss of a data centre and the corruption of a database.

## 2. Critical assets

| Asset | Criticality | Owner |
| --- | --- | --- |
| Payroll application | Critical | Product director |
| Customer database | Critical | Data manager |
| Corporate directory | Critical | Infrastructure manager |
| Email | Important | Infrastructure manager |

Customers' payroll data is identified as the most critical data of the company.

## 3. Application dependencies

The payroll application depends on the database, on the directory for authentication, on DNS and on an external e-signature service provided by a supplier.
The dependency map, maintained by the infrastructure team, shows these links in a diagram kept up to date. Foundation services (directory, DNS, network) must be available before any application.

## 4. Backup strategy

Data is backed up every day for systems and every hour for the customer database, with a retention of 35 days, in order to go back before a late-detected corruption.
The 3-2-1 rule is applied: three copies, on two different media, including one off-site copy. An immutable offline copy is kept in another data centre and disconnected from the production network.
The customer database is also replicated continuously to the secondary site, which allows an RPO shorter than the backup interval.

## 5. Backup protection

Backups are encrypted before leaving the site, because off-site copies are hosted by a third party.
Access control relies on named rights limited to four administrators. The backup infrastructure is independent from the production directory, with dedicated accounts, so that a compromised account cannot delete it.
Administration is carried out from a hardened workstation on a separate administration network. An emergency isolation procedure allows the backup system to be disconnected if an attack is suspected.

## 6. Restoration procedures

A step-by-step restoration sheet exists for every critical application. Restoration is done from trusted sources: official images and signed binaries.
Before return to service, an antivirus check and a configuration check are carried out, because backups may contain the compromise vector.
The operations team, on call, owns the restoration under the lead of the infrastructure manager.

## 7. Restart order

Recovery follows a four-phase sequence, justified by dependencies:
1. Network, DNS and directory, because every application depends on them.
2. Customer database, before the application that uses it.
3. Payroll application, prioritised because of its criticality.
4. Email and secondary services.

## 8. Recovery objectives (RTO and RPO)

The objectives are approved by management and by the product director.

| Application | RTO | RPO |
| --- | --- | --- |
| Payroll application | 4 hours | 15 minutes |
| Customer database | 4 hours | 15 minutes |
| Corporate directory | 2 hours | 24 hours |
| Email | 24 hours | 24 hours |

The 15-minute RPO is achieved through continuous database replication, and the RTO was measured during the last restoration test.

## 9. Integrity and validation of restored data

Each backup is checked with a hash, and a readability test is run every month, in order to detect silent corruption.
After restoration, business teams run a functional acceptance on a sample of customer files. A malware scan is run before return to production.

## 10. Restoration tests

A real restoration test is run every quarter for a different application, and a full exercise simulating the loss of a data centre is carried out every year.
Each test is documented in a report comparing the measured duration with the RTO; gaps lead to corrective actions tracked by the infrastructure manager.

## 11. Return to normal

The end of the recovery is decided by the crisis cell when all critical services run from nominal production and the business acceptance is validated.
The failback to the main site is planned outside peak hours. Customers are informed of the end of the incident, then a lessons learned review is held within 30 days.

## 12. Responsibilities

The chief executive decides on the activation of the plan. The infrastructure manager leads the technical recovery, with the operations and security teams.
Every role has a designated deputy, and an on call rota runs 24 hours a day. The crisis directory is updated every quarter and available offline.
