# Real Case 001: European Commission Cloud Incident

**Date:** 12 December 2026

**Entry:** Real Case 001

## Description

On 24 March 2026, the European Commission detected a cyberattack affecting cloud infrastructure that hosted its public web presence on the Europa.eu platform. The Commission contained the incident without disrupting the availability of the Europa websites. Its early findings indicated that data may have been taken from the affected websites; the investigation into the full impact was ongoing when the Commission published its statement. The Commission said that its internal systems were not affected. [European Commission statement, 27 March 2026](https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_748/IP_26_748_EN.pdf).

## Tool(s) used

No cybersecurity tools were used for this journal entry. Sources reviewed: the European Commission’s statement and [CERT-EU’s incident analysis](https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain).

## The 5 W’s

- **Who:** The actor responsible for the compromise of the Commission’s cloud environment has not been conclusively identified in the cited public reports. CERT-EU assessed with high confidence that initial access came through the Trivy supply-chain compromise, which Aqua Security attributed to TeamPCP. This does not by itself establish who carried out every later action.
- **What:** An AWS cloud account associated with the Europa.eu web hosting platform was compromised, and data was exfiltrated. CERT-EU reported that the published dataset was about 91.7 GB compressed and included personal data. The Commission said its internal systems were not affected.
- **When:** CERT-EU’s timeline places the initial access on 19 March 2026. The Commission detected the incident on 24 March, disclosed it publicly on 27 March, and CERT-EU reported that the dataset was published on 28 March.
- **Where:** Cloud infrastructure hosting the Commission’s public web presence on the Europa.eu platform. The cited public reports do not establish the physical location of the affected cloud resources.
- **Why:** The motive has not been established in the cited reports. CERT-EU reported that a data extortion group published the exfiltrated dataset; this does not confirm the original actor’s motive.

## Additional notes

The incident affected the cloud environment supporting public websites, but the Commission said its internal systems were not affected. CERT-EU reported that no websites were taken offline and no service interruptions were observed. The Commission said its investigation was ongoing, so the full impact should be treated as unresolved in this entry.

## Sources

1. European Commission, [“Commission responds to cyber-attack on its Europa web platform,” 27 March 2026](https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_748/IP_26_748_EN.pdf).
2. CERT-EU, [“European Commission cloud breach: a supply-chain compromise,” 2 April 2026](https://cert.europa.eu/blog/european-commission-cloud-breach-trivy-supply-chain).
