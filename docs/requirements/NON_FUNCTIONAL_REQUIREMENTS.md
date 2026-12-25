# NON-FUNCTIONAL REQUIREMENTS

## Defined Requirement Categories

### Security
- **Least privilege enforcement:** No identity granted more permission than required for its function
- **Deny by default:** All actions denied unless explicitly permitted
- **Explicit scopes:** Every permission has defined scope and boundary — no implicit or global permissions
- **Strong identity:** Strong identity verification for all protected actions (Division 4)
- **Separation of duties:** Critical actions require multiple independent approvals
- **Defence in depth:** Multiple layers of security controls at each boundary
- **Encrypted sensitive data:** All sensitive data encrypted at rest and in transit
- **Immutable audit evidence:** All changes logged with tamper-evident, immutable timestamps
- **Incident response:** Documented incident response procedures with defined roles and escalation
- **Recovery verification:** Recovery procedures verified after implementation; no recovery claimed without verification

**Phase 001 documentation:** Security threat categories recorded (Division 5); numerical SLO targets deferred (per specification §24 — record measurement method and decision required instead of inventing arbitrary targets).

### Reliability
- **Failure mode identification:** Documented failure modes for critical components (deferred quantitative targets)
- **Redundancy where critical:** Redundant components for failure points identified (documentation only in Phase 001)
- **Graceful degradation:** System continues operation at reduced capability during component failure (architected, not implemented)
- **Incident post-mortems:** All incidents documented with root cause and action items (process documented)
- **SLO targets:** To be defined with measurement methods (not invented arbitrary numbers per §24)

### Availability
- **Availability targets:** To be quantified with measurement methods (not invented arbitrary numbers per §24)
- **Maintenance windows:** Documented maintenance windows with advance notification (process documented)
- **High availability design:** High availability architecture for critical components (architected, deferred from implementation)
- **RTO and RPO:** Recovery Time Objective and Recovery Point Objective to be defined with measurement methods
- **Uptime calculations:** Methodology documented; actual calculations deferred (§24)

### Performance
- **Resource utilisation monitoring:** CPU, memory, storage, and network utilisation monitored (infrastructure documented)
- **Performance baselines:** Established where possible with measurement methods documented (§24)
- **SLA targets:** To be defined with measurement methods (§24)
- **Capacity planning:** Methodology documented; actual planning deferred (§24)

### Scalability
- **Provider limitations documented:** All provider quotas and limitations recorded (per §3.4 free-first infrastructure)
- **Quota management:** Quota increase request and approval workflow documented (per §3.2 owner authority)
- **Horizontal scaling:** Scaling approach documented per component (deferred from implementation)
- **Vertical scaling:** Vertical scaling limits and procedures documented (deferred from implementation)

### Maintainability
- **Documentation completeness:** All components documented with onboarding information (Phase 001 deliverable)
- **Change impact analysis:** Change impact analysis procedure documented (per Division 21 governance)
- **Onboarding documentation:** New developer/agent onboarding documentation (Phase 001 architecture deliverable)
- **Code readability:** Code style and readability standards documented (deferred from implementation)
- **Technical debt tracking:** Technical debt identification and tracking procedure documented (deferred)

### Observability
- **Metrics collection:** Infrastructure for metrics collection documented (Division 20)
- **Log aggregation:** Log aggregation infrastructure documented (Division 20)
- **Dashboard configuration:** Dashboard configurations documented (Division 20 — access controls, data minimisation)
- **Trace distribution:** Tracing infrastructure documented (Division 20 — where applicable)
- **Alert rules:** Alert rule methodology documented (Division 20 — without inventing arbitrary SLO targets)

### Recoverability
- **Backup procedures:** Backup procedures documented (Division 20 — scheduling, scope, verification)
- **Recovery procedures:** Recovery procedures documented (Division 20 — RTO, RPO, verification)
- **Disaster recovery plan:** Disaster recovery plan documented (Division 20 — scenarios, testing schedule)
- **Snapshot procedures:** Snapshot procedures documented (Division 13 — dev spaces)
- **Recovery verification:** Recovery verification methodology documented (§24 — measurement method, not arbitrary target)

### Accessibility
- **Accessibility requirements:** To be defined with measurement methods (§24 — do not invent arbitrary targets)
- **WCAG consideration:** Accessibility standards consideration documented (without claiming compliance without verification)
- **User preference accommodation:** accommodation of user preferences documented (where applicable, per domain)

### Portability
- **Provider substitution support:** Architecture supports provider substitution (per §3.4 free-first infrastructure and §24)
- **Environment portability:** Development environments portable across deployment targets (documented in Division 13)
- **Configuration portability:** Configuration portable across environments (documented in Division 15)
- **Data portability:** Data portability considerations with classification and retention implications (documented in Division 3)

### Privacy
- **Data privacy classification:** Data classification includes privacy categories (Division 3 — data classification schema)
- **Privacy by design:** Privacy considerations documented in system architecture (Division 5 — security architecture)
- **Privacy retention:** Retention periods documented per data category (Division 3 — retention schedules)
- **Privacy export:** Export procedures documented per data category (Division 3 — export procedures)
- **Privacy compliance:** Compliance claims require professional verification (per §18 — financial/legal disclaimer and per specification §3.5)

### Data Integrity
- **Data lineage:** Data lineage tracking documented (Division 3 — lineage and provenance)
- **Provenance requirements:** Provenance metadata requirements documented (Division 3 — source, transformations, ownership changes)
- **Integrity checks:** Integrity check procedures documented (Division 20 — cryptographic checksums, etc.)
- **Consistency enforcement:** Data consistency enforcement procedures documented (Division 21 — governance)

### Cost Control
- **Cost attribution:** Cost attribution model documented (per §3.4 free-first infrastructure and §24)
- **Budget limits:** Budget limits with owner override process documented (per §3.2 owner authority)
- **Free-tier limitations:** All provider free-tier limitations documented (per §3.4)
- **Cost forecasting:** Cost forecasting methodology documented (§24 — measurement method, not arbitrary targets)
- **Cost optimisation:** Cost optimisation review procedure documented (§24 — process, not arbitrary targets)

### Compatibility
- **Backend compatibility:** Backward compatibility approach for backend services and APIs documented (deferred from implementation)
- **Frontend compatibility:** Frontend compatibility approach documented (deferred per backend-first approach)
- **Agent compatibility:** Agent software compatibility across versions documented (deferred)
- **Integration compatibility:** Integration point compatibility across version changes documented (deferred)
- **Database compatibility:** Database migration compatibility documented (deferred)

---
*Non-functional requirements established for Phase 001 — categories defined with measurement methods where numerical targets cannot yet be justified (§24)*