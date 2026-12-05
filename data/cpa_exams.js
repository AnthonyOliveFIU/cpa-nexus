/* ==========================================================================
   CPA Nexus — Sample CPA Exam Bank (60 AICPA-Style MCQs + 12 Interactive TBSs)
   Covers all 6 CPA Evolution Sections (FAR, AUD, REG, BAR, ISC, TCP)
   ========================================================================== */

window.CPA_EXAM_BANK = {
  mcqs: [
    /* ===================== FAR (10 MCQs) ===================== */
    {
      id: "mcq-far-01",
      section: "FAR",
      unitId: "far-conceptual-framework",
      blueprint: "Area I — Conceptual Framework & Financial Reporting",
      stem:
        "According to FASB Concepts Statement No. 8, which pair of attributes represents the two fundamental qualitative characteristics that make accounting information useful to primary users?",
      options: [
        "Comparability and timeliness",
        "Relevance and faithful representation",
        "Verifiability and neutrality",
        "Consistency and predictive value"
      ],
      answerIndex: 1,
      citation: "SFAC No. 8, Chapter 3 (QC5–QC18)",
      explanation:
        "Relevance (predictive value, confirmatory value, materiality) and Faithful Representation (completeness, neutrality, freedom from error) are the two fundamental qualitative characteristics. Comparability, verifiability, timeliness, and understandability are enhancing characteristics."
    },
    {
      id: "mcq-far-02",
      section: "FAR",
      unitId: "far-cash-flows",
      blueprint: "Area I — Statement of Cash Flows (ASC 230)",
      stem:
        "During Year 2, Apex Corp. reported Net Income of $420,000, depreciation expense of $65,000, a $18,000 gain on equipment sale, an increase in Accounts Receivable of $32,000, and a decrease in Accounts Payable of $14,000. Under the indirect method, what is Apex Corp.'s net cash provided by operating activities?",
      options: ["$421,000", "$457,000", "$485,000", "$449,000"],
      answerIndex: 0,
      citation: "ASC 230-10-45-28",
      explanation:
        "CFO = $420,000 (NI) + $65,000 (Depr) - $18,000 (Gain) - $32,000 (Increase in A/R) - $14,000 (Decrease in A/P) = $421,000."
    },
    {
      id: "mcq-far-03",
      section: "FAR",
      unitId: "far-revenue-asc606",
      blueprint: "Area III — Revenue Recognition (ASC 606)",
      stem:
        "Venture Builders signed a $4,000,000 fixed-price contract qualifying for over-time revenue recognition under ASC 606. In Year 1, Venture incurred $1,200,000 of costs and estimates $1,800,000 of additional costs to complete. How much revenue should Venture recognize in Year 1?",
      options: ["$1,200,000", "$1,600,000", "$2,400,000", "$2,666,667"],
      answerIndex: 1,
      citation: "ASC 606-10-25-27 to 30",
      explanation:
        "Total estimated cost = $1,200,000 + $1,800,000 = $3,000,000. Percentage complete = $1,200,000 / $3,000,000 = 40%. Year 1 revenue = 40% × $4,000,000 = $1,600,000."
    },
    {
      id: "mcq-far-04",
      section: "FAR",
      unitId: "far-inventory-cecl",
      blueprint: "Area II — Inventory Valuation (ASC 330)",
      stem:
        "Boreal Co. uses the LIFO cost flow assumption for an inventory item with historical cost of $52, expected selling price of $64, estimated disposal cost of $8, normal profit margin of $9, and current replacement cost of $45. At what unit amount should Boreal value this item?",
      options: ["$45", "$47", "$52", "$56"],
      answerIndex: 1,
      citation: "ASC 330-10-35-1C to 4",
      explanation:
        "Because Boreal uses LIFO, Lower of Cost or Market (LCM) applies. NRV (ceiling) = $64 - $8 = $56. Floor = $56 - $9 = $47. Replacement cost ($45) falls below the Floor ($47), so designated Market = $47. Lower of Cost ($52) or Market ($47) = $47."
    },
    {
      id: "mcq-far-05",
      section: "FAR",
      unitId: "far-ppe-impairment",
      blueprint: "Area II — Property, Plant & Equipment Impairment (ASC 360)",
      stem:
        "Harbor Mfg. holds machinery (held for use) with a carrying amount of $500,000. Estimated future undiscounted cash flows are $470,000, discounted present value of cash flows is $410,000, and current fair value is $425,000. What impairment loss must Harbor recognize?",
      options: ["$0", "$30,000", "$75,000", "$90,000"],
      answerIndex: 2,
      citation: "ASC 360-10-35-17 to 21",
      explanation:
        "Step 1 (Recoverability): Undiscounted future cash flows ($470,000) < Carrying Value ($500,000), confirming the asset is impaired. Step 2 (Measurement for held-for-use): Impairment loss = Carrying Value ($500,000) - Fair Value ($425,000) = $75,000."
    },
    {
      id: "mcq-far-06",
      section: "FAR",
      unitId: "far-investments-equity",
      blueprint: "Area II — Equity Method Investments (ASC 323)",
      stem:
        "On Jan 1, Oak Corp. acquired 30% of Pine Inc. for $450,000, giving Oak significant influence. Pine's net assets had book value of $1,200,000, and Oak's excess purchase price ($90,000) was solely attributable to depreciable equipment with a 10-year remaining life. Pine earned $200,000 net income and paid $50,000 in dividends during the year. What is Oak's Dec 31 Investment carrying balance?",
      options: ["$486,000", "$495,000", "$501,000", "$510,000"],
      answerIndex: 0,
      citation: "ASC 323-10-35-13",
      explanation:
        "Beginning balance = $450,000. Add 30% of Net Income (+$60,000). Subtract 30% of Dividends (-$15,000). Subtract annual amortization of 10-year FV excess ($90,000 / 10 = -$9,000). Ending balance = $450,000 + $60,000 - $15,000 - $9,000 = $486,000."
    },
    {
      id: "mcq-far-07",
      section: "FAR",
      unitId: "far-leases-asc842",
      blueprint: "Area III — Lessee Lease Accounting (ASC 842)",
      stem:
        "On Jan 1, Year 1, Beacon Co. signed a 5-year lease requiring $100,000 annual year-end payments. The PV of lease payments at the 6% implicit rate is $421,236. Beacon paid $12,000 in initial direct costs and received a $5,000 lease incentive at commencement. What is Beacon's initial Right-of-Use (ROU) asset balance?",
      options: ["$421,236", "$428,236", "$433,236", "$438,236"],
      answerIndex: 1,
      citation: "ASC 842-20-30-5",
      explanation:
        "Initial ROU Asset = Initial Lease Liability ($421,236) + Initial Direct Costs ($12,000) - Lease Incentives Received ($5,000) = $428,236."
    },
    {
      id: "mcq-far-08",
      section: "FAR",
      unitId: "far-bonds-equity",
      blueprint: "Area II — Bonds Payable & Effective Interest (ASC 835)",
      stem:
        "On Jan 1, Year 1, Ridgeway Corp. issued $1,000,000 of 6% bonds paying interest annually on Dec 31 for $957,876 to yield an effective rate of 7%. What is Ridgeway's bond carrying value on Dec 31, Year 1?",
      options: ["$957,876", "$964,927", "$971,245", "$1,000,000"],
      answerIndex: 1,
      citation: "ASC 835-30-35-2",
      explanation:
        "Year 1 Interest Expense = $957,876 × 7% = $67,051. Cash interest paid = $1,000,000 × 6% = $60,000. Discount amortized = $67,051 - $60,000 = $7,051. Ending Carrying Value = $957,876 + $7,051 = $964,927."
    },
    {
      id: "mcq-far-09",
      section: "FAR",
      unitId: "far-income-taxes",
      blueprint: "Area III — Accounting for Income Taxes (ASC 740)",
      stem:
        "At Dec 31, Year 1, Summit Inc. reports warranty liabilities for GAAP of $80,000 (not yet deductible for tax until paid) and accelerated tax depreciation exceeding book depreciation by $120,000. Enacted tax rates are 21% in Year 1 and 25% in future years. What noncurrent Deferred Tax Asset and Liability should Summit report at Dec 31, Year 1?",
      options: [
        "DTA $16,800 and DTL $25,200",
        "DTA $20,000 and DTL $30,000",
        "Net current DTL $8,400",
        "DTA $0 and DTL $10,000"
      ],
      answerIndex: 1,
      citation: "ASC 740-10-30-8 & ASC 740-10-45-4",
      explanation:
        "Future deductible temporary difference (Warranty $80,000) × Future enacted rate (25%) = $20,000 Noncurrent DTA. Future taxable temporary difference (Deprec. $120,000) × Future enacted rate (25%) = $30,000 Noncurrent DTL."
    },
    {
      id: "mcq-far-10",
      section: "FAR",
      unitId: "far-nfp-gov",
      blueprint: "Area II/III — Not-for-Profit Entities (ASC 958)",
      stem:
        "In Year 1, a local charity received a $150,000 cash contribution restricted for a new youth STEM lab to be built in Year 2, plus a $40,000 cash grant explicitly conditioned on matching $40,000 from other donors (right of return applies). Zero matching funds were raised in Year 1. How much Contribution Revenue does the charity recognize in Year 1?",
      options: ["$0", "$40,000", "$150,000", "$190,000"],
      answerIndex: 2,
      citation: "ASC 958-605-25-5A to 5F",
      explanation:
        "Donor-imposed purpose restrictions ($150,000) are recognized IMMEDIATELY as Contribution Revenue — With Donor Restrictions. Donor-imposed conditions ($40,000 with both a matching barrier and right of return) are recorded as a Refundable Advance liability until substantially met."
    },

    /* ===================== AUD (10 MCQs) ===================== */
    {
      id: "mcq-aud-01",
      section: "AUD",
      unitId: "aud-ethics-independence",
      blueprint: "Area I — Independence & Sarbanes-Oxley",
      stem:
        "Under the AICPA Code of Professional Conduct, which individual's direct ownership of 10 shares of an attest client's common stock would NOT impair the audit firm's independence?",
      options: [
        "A staff auditor assigned to the client's audit engagement team",
        "A tax partner in the same office who works 15 hours on the client's tax compliance",
        "A non-partner tax manager in a different office who provides zero services to the client",
        "The assurance practice office managing partner where the engagement partner practices"
      ],
      answerIndex: 2,
      citation: "AICPA ET § 1.240.010 (Covered Member Definition)",
      explanation:
        "A non-partner staff/manager in a different office who does not work on the attest engagement and is not in a position to influence the engagement is NOT a Covered Member, so an immaterial direct interest (<5% control) does not impair independence."
    },
    {
      id: "mcq-aud-02",
      section: "AUD",
      unitId: "aud-audit-risk",
      blueprint: "Area II — Audit Risk Model (AU-C 200)",
      stem:
        "An auditor assesses that the Risk of Material Misstatement (RMM) for inventory valuation has increased significantly due to new obsolete product lines, while acceptable overall Audit Risk remains constant at 5%. How must the auditor adjust Detection Risk and substantive testing?",
      options: [
        "Increase acceptable Detection Risk and move substantive testing to interim dates",
        "Decrease acceptable Detection Risk and increase the persuasiveness and extent of year-end substantive testing",
        "Increase Control Risk to compensate for higher Inherent Risk",
        "Decrease Audit Risk by expanding analytical procedures only"
      ],
      answerIndex: 1,
      citation: "AU-C 200.A41–A46",
      explanation:
        "Detection Risk moves inversely with RMM (DR = AR / RMM). Higher RMM lowers acceptable Detection Risk, forcing the auditor to adjust Nature (more reliable external/direct evidence), Timing (closer to year-end), and Extent (larger sample sizes) of substantive tests."
    },
    {
      id: "mcq-aud-03",
      section: "AUD",
      unitId: "aud-coso-internal-control",
      blueprint: "Area II — Segregation of Duties & COSO",
      stem:
        "To maintain effective segregation of duties over cash disbursements in a medium-sized entity, which three incompatible functions must be assigned to separate personnel?",
      options: [
        "Purchasing, Receiving, and Budget Forecasting",
        "Authorization of transactions, Recordkeeping, and Custody of assets",
        "Mailing checks, Bank reconciliation, and Footing the sales journal",
        "Internal audit, Board audit committee, and External confirmation"
      ],
      answerIndex: 1,
      citation: "COSO Internal Control — Integrated Framework (Control Activities)",
      explanation:
        "Incompatible duties that must be segregated follow the ARC principle: Authorization, Recordkeeping, and Custody of related assets."
    },
    {
      id: "mcq-aud-04",
      section: "AUD",
      unitId: "aud-integrated-soc",
      blueprint: "Area II/III — Service Organizations (AU-C 402)",
      stem:
        "A manufacturing audit client outsources its entire payroll processing to PayCloud Inc. Which service auditor report enables the user auditor to rely on PayCloud's internal controls to reduce the assessed Control Risk for payroll?",
      options: [
        "SOC 1 Type 1 Report",
        "SOC 1 Type 2 Report",
        "SOC 2 Type 1 Report",
        "SOC 3 General-Use Report"
      ],
      answerIndex: 1,
      citation: "AU-C 402.16 & AT-C 320",
      explanation:
        "Only a SOC 1 Type 2 report provides evidence regarding BOTH the suitability of design AND the operating effectiveness of ICFR-relevant controls over a specified period. Type 1 reports address design at a point in time only."
    },
    {
      id: "mcq-aud-05",
      section: "AUD",
      unitId: "aud-evidence-assertions",
      blueprint: "Area III — Assertions & Directional Testing (AU-C 500)",
      stem:
        "During revenue cycle testing, an auditor selects a sample of shipping bills of lading from the warehouse shipping log and traces them forward to approved sales invoices and the sales journal. Which management assertion is this procedure primarily designed to test?",
      options: ["Occurrence", "Cutoff only", "Completeness", "Classification"],
      answerIndex: 2,
      citation: "AU-C 315 / AU-C 500",
      explanation:
        "Tracing forward from source documents (bills of lading) to the accounting records (sales journal) tests Completeness (detecting unrecorded/understated sales). Vouching backward from the journal to bills of lading tests Occurrence (overstatement)."
    },
    {
      id: "mcq-aud-06",
      section: "AUD",
      unitId: "aud-substantive-procedures",
      blueprint: "Area III — Written Representations (AU-C 580)",
      stem:
        "In a nonissuer financial statement audit, how should the management written representation letter be dated, and what is the reporting consequence if the CFO refuses to sign it?",
      options: [
        "Dated the same date as the balance sheet; issue a Qualified opinion",
        "Dated the same date as the auditor's report; issue a Disclaimer of opinion (or withdraw)",
        "Dated within 60 days after report release; add an Emphasis-of-Matter paragraph",
        "Dated before interim fieldwork; issue an Adverse opinion"
      ],
      answerIndex: 1,
      citation: "AU-C 580.20 & AU-C 580.26",
      explanation:
        "Written representations cover events through the date of the auditor's report and must carry that exact date. Management refusal to provide written representations creates a pervasive scope limitation requiring a Disclaimer of opinion or withdrawal."
    },
    {
      id: "mcq-aud-07",
      section: "AUD",
      unitId: "aud-audit-sampling",
      blueprint: "Area III — Audit Sampling Risks (AU-C 530)",
      stem:
        "Which two audit sampling risks impair audit effectiveness (leading to an inappropriate audit opinion) rather than merely reducing audit efficiency?",
      options: [
        "Risk of assessing control risk too high and risk of incorrect rejection",
        "Risk of assessing control risk too low and risk of incorrect acceptance",
        "Risk of nonsampling error and risk of material misstatement",
        "Risk of over-auditing and risk of premature sign-off"
      ],
      answerIndex: 1,
      citation: "AU-C 530.05",
      explanation:
        "Effectiveness risks occur when the sample leads the auditor to mistakenly rely on defective controls (Risk of Assessing Control Risk Too Low) or mistakenly accept a materially misstated balance (Risk of Incorrect Acceptance)."
    },
    {
      id: "mcq-aud-08",
      section: "AUD",
      unitId: "aud-unmodified-reports",
      blueprint: "Area IV — Auditor's Reports (AU-C 700 / AS 3101)",
      stem:
        "Under AICPA SAS 134 (AU-C 700), which section appears immediately first (after the report title and addressee) in an unmodified auditor's report on a nonissuer's financial statements?",
      options: [
        "Management's Responsibility for the Financial Statements",
        "Auditor's Responsibility for the Audit",
        "Basis for Opinion",
        "Opinion"
      ],
      answerIndex: 3,
      citation: "AU-C 700.24",
      explanation:
        "Both AU-C 700 (nonissuers) and PCAOB AS 3101 (issuers) require the 'Opinion' section to appear first, immediately followed by 'Basis for Opinion'."
    },
    {
      id: "mcq-aud-09",
      section: "AUD",
      unitId: "aud-modified-reports",
      blueprint: "Area IV — Modifications to the Opinion (AU-C 705)",
      stem:
        "A client refused to allow the auditor to observe physical inventory (representing 38% of total assets) or inspect underlying perpetual inventory records, and alternative procedures were not feasible. Because the potential effects are both material and pervasive, which opinion must the auditor express?",
      options: [
        "Qualified opinion due to GAAP departure",
        "Adverse opinion",
        "Disclaimer of opinion",
        "Unmodified opinion with an Other-Matter paragraph"
      ],
      answerIndex: 2,
      citation: "AU-C 705.09",
      explanation:
        "Inability to obtain sufficient appropriate audit evidence (a Scope Limitation) whose possible effects are BOTH material and pervasive requires a Disclaimer of Opinion ('we do not express an opinion'). Adverse applies to pervasive known GAAP departures."
    },
    {
      id: "mcq-aud-10",
      section: "AUD",
      unitId: "aud-ssars-ssae",
      blueprint: "Area IV — SSARS Review Engagements (AR-C 90)",
      stem:
        "Which statement accurately contrasts a SSARS Compilation engagement (AR-C 80) with a SSARS Review engagement (AR-C 90) for a private company?",
      options: [
        "A Compilation requires auditor independence, whereas a Review does not",
        "A Review provides limited assurance primarily through inquiry and analytical procedures and requires independence",
        "Both a Compilation and a Review require obtaining an understanding of internal control and testing controls",
        "Neither engagement requires a written engagement letter"
      ],
      answerIndex: 1,
      citation: "AR-C 80 & AR-C 90",
      explanation:
        "A SSARS Review provides limited assurance via inquiry and analytical procedures, requires accountant independence, and requires a management representation letter. A Compilation provides zero assurance and permits lack of independence if disclosed in the compilation report."
    },

    /* ===================== REG (10 MCQs) ===================== */
    {
      id: "mcq-reg-01",
      section: "REG",
      unitId: "reg-ethics-circular230",
      blueprint: "Area I — Circular 230 & Practitioner Duties",
      stem:
        "While preparing a client's Year 2 Form 1040, a CPA discovers a material mathematical error on the client's Year 1 return prepared by a prior CPA that understated Year 1 tax by $9,000. Under Treasury Circular 230 and AICPA SSTS, what is the CPA's required duty?",
      options: [
        "Notify the IRS immediately even if the client forbids disclosure",
        "Correct the error silently by adjusting Year 2 deductions downward",
        "Promptly advise the client of the noncompliance and recommend filing an amended return, without notifying the IRS absent client consent",
        "Withdraw from the engagement before speaking with the client"
      ],
      answerIndex: 2,
      citation: "Circular 230 § 10.21 & AICPA SSTS No. 6",
      explanation:
        "Circular 230 § 10.21 and SSTS No. 6 require the practitioner to promptly inform the client of the error/omission and advise on consequences/corrective action (Form 1040-X). The CPA cannot unilaterally notify the IRS without client consent."
    },
    {
      id: "mcq-reg-02",
      section: "REG",
      unitId: "reg-contracts-agency",
      blueprint: "Area II — Business Law: UCC Article 2 Contracts",
      stem:
        "On Monday, Apex Wholesalers (a merchant) sent a signed written email to Beta Retail offering to sell 500 commercial printers at $220 each and stating the offer would remain open for 60 days. Beta gave zero consideration to hold the offer open. Under UCC Article 2, which statement is correct?",
      options: [
        "The offer is freely revocable by Apex at any time prior to acceptance due to lack of consideration",
        "The offer is an irrevocable Merchant's Firm Offer for the full 60 days",
        "The offer is enforceable only for 30 days maximum under the UCC",
        "An email cannot satisfy a signed writing under the UCC"
      ],
      answerIndex: 1,
      citation: "UCC § 2-205 (Firm Offers)",
      explanation:
        "Under UCC § 2-205, a signed writing (including authenticated electronic record) by a merchant giving assurance to hold an offer for goods open is irrevocable without consideration for the time stated, capped at 3 months (90 days)—so 60 days is fully enforceable."
    },
    {
      id: "mcq-reg-03",
      section: "REG",
      unitId: "reg-secured-bankruptcy",
      blueprint: "Area II — UCC Article 9 Secured Transactions",
      stem:
        "On March 1, First Bank lent $15,000 to Consumer Tom to purchase a grand piano for his home, took an authenticated security agreement, and never filed a UCC-1 financing statement. On March 10, Second Finance lent Tom $8,000 secured by the same piano and filed a valid UCC-1 on March 11. Who holds priority in the piano?",
      options: [
        "Second Finance, because it filed a UCC-1 first",
        "First Bank, because a PMSI in consumer goods perfects automatically upon attachment",
        "Both creditors share priority pro-rata based on loan size",
        "Neither creditor has a perfected interest without physical possession"
      ],
      answerIndex: 1,
      citation: "UCC § 9-309(1) & § 9-322",
      explanation:
        "First Bank holds a Purchase Money Security Interest (PMSI) in consumer goods, which perfects AUTOMATICALLY at attachment on March 1 without filing a UCC-1, beating Second Finance's March 11 filing."
    },
    {
      id: "mcq-reg-04",
      section: "REG",
      unitId: "reg-securities-law",
      blueprint: "Area II — Federal Securities Acts (1933 vs. 1934)",
      stem:
        "An investor purchased shares in an initial public offering registered under the Securities Act of 1933 and suffered a loss due to a material financial statement misstatement. Under Section 11 of the 1933 Act, what must the plaintiff investor prove to establish a prima facie case against the CPA?",
      options: [
        "The CPA acted with scienter (intent to deceive or recklessness)",
        "The plaintiff directly relied on the audited financial statements and was in privity with the CPA",
        "Only that the plaintiff acquired the registered security, suffered a loss, and the registration statement contained a material misstatement",
        "The CPA committed gross negligence in conducting the audit"
      ],
      answerIndex: 2,
      citation: "Securities Act of 1933, Section 11",
      explanation:
        "Under Section 11, a purchaser need NOT prove reliance, privity, negligence, or scienter—only purchase of the security, loss, and a material misstatement/omission in the registration statement. The CPA must affirmatively prove due diligence."
    },
    {
      id: "mcq-reg-05",
      section: "REG",
      unitId: "reg-individual-agi",
      blueprint: "Area IV — Individual Federal Taxation (For-AGI vs. Itemized)",
      stem:
        "Which of the following taxpayer outlays is deductible FOR Adjusted Gross Income (Above-the-Line) on Schedule 1 of Form 1040 rather than as an Itemized Deduction on Schedule A?",
      options: [
        "State and local property taxes paid on a primary residence",
        "Cash charitable contributions to a qualifying 501(c)(3) university",
        "One-half of self-employment tax paid by a sole proprietor",
        "Unreimbursed personal medical expenses exceeding 7.5% of AGI"
      ],
      answerIndex: 2,
      citation: "IRC § 62(a)(1) & § 164(f)",
      explanation:
        "One-half of self-employment tax, HSA contributions, SE health insurance, traditional IRA contributions, and qualifying student loan interest are Above-the-Line adjustments deductible For AGI regardless of whether the taxpayer itemizes."
    },
    {
      id: "mcq-reg-06",
      section: "REG",
      unitId: "reg-qbi-deduction",
      blueprint: "Area IV — Qualified Business Income Deduction (IRC § 199A)",
      stem:
        "Grant, a single taxpayer whose taxable income before QBI is $320,000 (above the statutory SSTB phaseout ceiling), owns 100% of an engineering consulting firm (not an SSTB) generating $150,000 of QBI, paying $40,000 in W-2 wages, and holding $200,000 of UBIA property. What is Grant's § 199A QBI deduction?",
      options: ["$0", "$20,000", "$25,000", "$30,000"],
      answerIndex: 1,
      citation: "IRC § 199A(b)(2) & (d)(2)",
      explanation:
        "Engineering and architecture are explicitly excluded from Specified Service Trades or Businesses (SSTBs) under § 199A(d)(2)(A). Above the phaseout threshold, Grant's QBI deduction is the lesser of 20% of QBI ($30,000) or the Wage/UBIA cap: max(50% × $40,000 = $20,000; 25% × $40,000 + 2.5% × $200,000 = $15,000) = $20,000."
    },
    {
      id: "mcq-reg-07",
      section: "REG",
      unitId: "reg-cost-recovery-property",
      blueprint: "Area III — Property Transactions: § 1031 Like-Kind Exchanges",
      stem:
        "Taylor exchanged commercial warehouse realty (Adjusted Basis $180,000, FMV $270,000, subject to a $50,000 mortgage assumed by the buyer) for another commercial building (FMV $200,000) plus $20,000 cash. What is Taylor's recognized gain and new tax basis in the replacement building under § 1031?",
      options: [
        "Recognized Gain $20,000; New Basis $180,000",
        "Recognized Gain $70,000; New Basis $180,000",
        "Recognized Gain $90,000; New Basis $200,000",
        "Recognized Gain $50,000; New Basis $160,000"
      ],
      answerIndex: 1,
      citation: "IRC § 1031(b) & (d)",
      explanation:
        "Amount Realized = $200,000 (building) + $20,000 (cash) + $50,000 (debt relieved) = $270,000. Realized Gain = $270,000 - $180,000 = $90,000. Net Boot Received = $20,000 cash + $50,000 debt relief = $70,000. Recognized Gain = min($90,000, $70,000) = $70,000. Deferred Gain = $20,000, so New Basis = $200,000 FMV - $20,000 deferred gain = $180,000."
    },
    {
      id: "mcq-reg-08",
      section: "REG",
      unitId: "reg-ccorp-351",
      blueprint: "Area V — C Corporations: § 351 Formations & DRD",
      stem:
        "Horizon C Corp. received $100,000 in dividends from Domestic Sub Inc., in which Horizon owns a 35% equity stake. Before the Dividends Received Deduction (DRD) and without any charitable deductions, Horizon's taxable income is $200,000. What is Horizon's DRD?",
      options: ["$50,000", "$65,000", "$80,000", "$100,000"],
      answerIndex: 1,
      citation: "IRC § 243(a)(1) & § 243(c)",
      explanation:
        "Ownership of 20% to <80% qualifies for the 65% DRD ($100,000 × 65% = $65,000). Because 65% of Taxable Income ($130,000) exceeds $65,000, the taxable income limitation does not restrict the deduction."
    },
    {
      id: "mcq-reg-09",
      section: "REG",
      unitId: "reg-scorp-basis",
      blueprint: "Area V — S Corporations: Shareholder Stock & Debt Basis",
      stem:
        "On Jan 1, Mia owned 50% of SunS Corp. with a stock basis of $20,000. During the year, SunS Corp. obtained a $100,000 recourse bank loan personally guaranteed by Mia, distributed $12,000 to Mia, and reported an ordinary operating loss of $60,000 (Mia's 50% share = $30,000). How much loss may Mia currently deduct on Form 1040 (before PAL/at-risk)?",
      options: ["$8,000", "$20,000", "$30,000", "$58,000"],
      answerIndex: 0,
      citation: "IRC § 1366(d) & § 1367(a)",
      explanation:
        "Third-party bank loans do NOT increase an S corp shareholder's basis even with a personal guarantee. Ordering: Beginning Basis ($20,000) - Distribution ($12,000) = $8,000 remaining basis before losses. Mia deducts $8,000 and suspends $22,000 indefinitely."
    },
    {
      id: "mcq-reg-10",
      section: "REG",
      unitId: "reg-partnership-basis",
      blueprint: "Area V — Partnerships: Liquidating Distributions (§ 732(b))",
      stem:
        "Devon is a 25% partner in Crest Partnership with an outside basis of $75,000. Crest makes a complete liquidating distribution to Devon consisting of $15,000 cash and equipment (partnership inside basis $48,000, FMV $80,000). What gain/loss does Devon recognize and what is Devon's basis in the distributed equipment?",
      options: [
        "No gain/loss; Equipment basis = $48,000",
        "No gain/loss; Equipment basis = $60,000",
        "Capital loss of $12,000; Equipment basis = $48,000",
        "Capital gain of $20,000; Equipment basis = $80,000"
      ],
      answerIndex: 1,
      citation: "IRC § 731(a) & § 732(b)",
      explanation:
        "In a liquidating distribution, cash ($15,000) reduces outside basis first ($75,000 - $15,000 = $60,000). Because property other than cash/receivables/inventory is received, NO loss is recognized, and the entire remaining outside basis ($60,000) becomes Devon's substituted basis in the equipment."
    },

    /* ===================== BAR (10 MCQs) ===================== */
    {
      id: "mcq-bar-01",
      section: "BAR",
      unitId: "bar-financial-ratios",
      blueprint: "Area I — Financial Statement Ratios",
      stem:
        "Meridian Inc. reports ending Cash $40,000, Marketable Securities $25,000, Net Accounts Receivable $95,000, Inventory $140,000, Prepaid Insurance $20,000, and Total Current Liabilities $160,000. What is Meridian's Quick (Acid-Test) Ratio?",
      options: ["0.41", "1.00", "1.88", "2.00"],
      answerIndex: 1,
      citation: "Liquidity Ratio Standards",
      explanation:
        "Quick Assets = Cash ($40,000) + Marketable Securities ($25,000) + Net A/R ($95,000) = $160,000 (excludes Inventory and Prepaids). Quick Ratio = $160,000 / $160,000 = 1.00."
    },
    {
      id: "mcq-bar-02",
      section: "BAR",
      unitId: "bar-cvp-breakeven",
      blueprint: "Area I — Cost-Volume-Profit & Breakeven Analysis",
      stem:
        "Atlas Corp. sells Product Alpha for $80/unit (variable cost $50/unit) and Product Beta for $120/unit (variable cost $60/unit) in a constant 3:1 unit sales mix (3 Alpha per 1 Beta). Annual fixed costs are $450,000. How many TOTAL combined units must Atlas sell to break even?",
      options: ["7,500 units", "10,000 units", "12,000 units", "15,000 units"],
      answerIndex: 2,
      citation: "Cost Accounting — Multi-Product CVP",
      explanation:
        "CM_Alpha = $30, CM_Beta = $60. Bundle (3 Alpha + 1 Beta = 4 units) CM = (3 × $30) + (1 × $60) = $150. Bundles needed = $450,000 / $150 = 3,000 bundles. Total units = 3,000 bundles × 4 units/bundle = 12,000 units (9,000 Alpha + 3,000 Beta)."
    },
    {
      id: "mcq-bar-03",
      section: "BAR",
      unitId: "bar-variance-analysis",
      blueprint: "Area I — Standard Costing Variances",
      stem:
        "Delta Co.'s standard calls for 4 lbs of raw material per unit at $5.00/lb. During May, Delta produced 1,000 units, purchased 4,500 lbs for $21,600 ($4.80/lb), and used 4,200 lbs in production. What are Delta's Material Price Variance (isolated at purchase) and Material Quantity Variance?",
      options: [
        "$900 Favorable Price; $1,000 Unfavorable Quantity",
        "$840 Favorable Price; $1,000 Unfavorable Quantity",
        "$900 Unfavorable Price; $2,500 Unfavorable Quantity",
        "$840 Unfavorable Price; $960 Unfavorable Quantity"
      ],
      answerIndex: 0,
      citation: "Flexible Budgeting & Standard Cost Variances",
      explanation:
        "Material Price Variance (on AQ purchased) = ($4.80 - $5.00) × 4,500 lbs = -$900 ($900 Favorable). Standard Quantity allowed = 1,000 × 4 lbs = 4,000 lbs. Material Quantity Variance = (4,200 - 4,000) × $5.00 = +$1,000 ($1,000 Unfavorable)."
    },
    {
      id: "mcq-bar-04",
      section: "BAR",
      unitId: "bar-wacc-capm",
      blueprint: "Area I — Cost of Capital (WACC & CAPM)",
      stem:
        "A firm's market-value capital structure is 40% Debt and 60% Common Equity. Bonds yield 6% pre-tax, marginal tax rate is 25%, risk-free rate is 3%, market risk premium (Rm - Rf) is 6%, and firm Beta is 1.25. What is the firm's Weighted Average Cost of Capital (WACC)?",
      options: ["8.10%", "8.70%", "9.30%", "10.50%"],
      answerIndex: 0,
      citation: "Corporate Finance — WACC & CAPM",
      explanation:
        "After-tax cost of debt = 6% × (1 - 0.25) = 4.50%. Cost of equity via CAPM = 3% + 1.25 × (6%) = 10.50%. WACC = (0.40 × 4.50%) + (0.60 × 10.50%) = 1.80% + 6.30% = 8.10%."
    },
    {
      id: "mcq-bar-05",
      section: "BAR",
      unitId: "bar-capital-budgeting",
      blueprint: "Area I — Capital Budgeting & Cash Flows",
      stem:
        "A proposed $200,000 machine depreciated straight-line over 5 years ($0 salvage) generates $90,000 in annual pre-tax cash operating savings. If the corporate tax rate is 20%, what is the annual after-tax operating cash flow?",
      options: ["$64,000", "$72,000", "$80,000", "$90,000"],
      answerIndex: 2,
      citation: "Capital Budgeting — Depreciation Tax Shield",
      explanation:
        "Annual Depreciation = $200,000 / 5 = $40,000. Annual After-Tax OCF = Cash Savings × (1 - t) + (Depreciation × t) = $90,000 × 0.80 + ($40,000 × 0.20) = $72,000 + $8,000 = $80,000."
    },
    {
      id: "mcq-bar-06",
      section: "BAR",
      unitId: "bar-business-combinations",
      blueprint: "Area II — Business Combinations (ASC 805)",
      stem:
        "Parent Co. paid $900,000 cash to acquire 75% of Sub Co. On acquisition date, the 25% Noncontrolling Interest had a fair value of $280,000, Sub's net assets had book value of $850,000, and Sub's equipment was undervalued by $150,000. Parent also paid $35,000 in external legal/advisory acquisition fees. Under ASC 805, how much Goodwill is recognized?",
      options: ["$150,000", "$180,000", "$215,000", "$330,000"],
      answerIndex: 1,
      citation: "ASC 805-30-30-1 & ASC 805-10-25-23",
      explanation:
        "Total Acquisition Value = $900,000 (Parent) + $280,000 (NCI FV) = $1,180,000. Fair Value of Identifiable Net Assets = $850,000 + $150,000 = $1,000,000. Goodwill = $1,180,000 - $1,000,000 = $180,000. Acquisition fees ($35,000) are expensed immediately."
    },
    {
      id: "mcq-bar-07",
      section: "BAR",
      unitId: "bar-consolidations-interco",
      blueprint: "Area II — Consolidated Intercompany Eliminations (ASC 810)",
      stem:
        "Parent (80% owner of Sub) sold inventory costing $60,000 to Sub for $100,000 during Year 1. By Dec 31, Year 1, Sub had resold 75% of that inventory to external customers. How much unrealized intercompany profit must be eliminated from Ending Inventory in the Year 1 consolidating worksheet?",
      options: ["$8,000", "$10,000", "$30,000", "$40,000"],
      answerIndex: 1,
      citation: "ASC 810-10-45-8",
      explanation:
        "Gross profit on transfer = $100,000 - $60,000 = $40,000 (40% GP margin). Because 25% remains in Sub's ending inventory ($25,000 at transfer price), unrealized profit eliminated = 25% × $40,000 = $10,000 (debited to COGS, credited to Ending Inventory). Note: 100% of unrealized profit is eliminated regardless of 80% ownership!"
    },
    {
      id: "mcq-bar-08",
      section: "BAR",
      unitId: "bar-derivatives-fx",
      blueprint: "Area II — Derivatives & Foreign Currency (ASC 815 / 830)",
      stem:
        "A U.S. parent translates the financial statements of a self-contained European subsidiary whose functional currency is the Euro (EUR) into the USD reporting currency. Under ASC 830, how are Balance Sheet accounts translated and where is the resulting Translation Adjustment reported?",
      options: [
        "All assets/liabilities at historical rates; adjustment in Net Income",
        "Assets/liabilities at current year-end spot rate, equity at historical rates; adjustment in OCI",
        "Monetary items at current rate, nonmonetary items at historical rate; adjustment in Net Income",
        "Revenues and expenses at year-end spot rate; adjustment in Retained Earnings"
      ],
      answerIndex: 1,
      citation: "ASC 830-30-45-3 to 12",
      explanation:
        "Moving from Functional Currency (EUR) to Reporting Currency (USD) uses the Current Rate Translation Method: assets and liabilities translate at the balance sheet spot rate, equity at historical rates, and the Cumulative Translation Adjustment (CTA) goes to Other Comprehensive Income (OCI)."
    },
    {
      id: "mcq-bar-09",
      section: "BAR",
      unitId: "bar-stock-comp-leases",
      blueprint: "Area II — Share-Based Compensation (ASC 718)",
      stem:
        "On Jan 1, Year 1, Vanguard Corp. granted 10,000 equity-classified stock options with a grant-date Black-Scholes fair value of $18/option vesting over 3 years of continuous service. By Dec 31, Year 1, market stock volatility rose and option fair value increased to $25/option. Assuming zero forfeitures, what Compensation Expense does Vanguard record in Year 1?",
      options: ["$60,000", "$83,333", "$180,000", "$250,000"],
      answerIndex: 0,
      citation: "ASC 718-10-30-2 & ASC 718-10-35-2",
      explanation:
        "Equity-classified stock options are measured ONCE at Grant-Date Fair Value ($18 × 10,000 = $180,000) and amortized straight-line over the 3-year vesting period ($180,000 / 3 = $60,000 per year). Subsequent changes in fair value are ignored."
    },
    {
      id: "mcq-bar-10",
      section: "BAR",
      unitId: "bar-gasb-gov",
      blueprint: "Area III — State & Local Government (GASB 34)",
      stem:
        "Under GASB 34's 10% and 5% Major Fund quantitative test, which categories of municipal funds are included in the 5% combined denominator AND can be required to report as separate Major Fund columns?",
      options: [
        "Governmental Funds and Internal Service Funds only",
        "Governmental Funds and Enterprise Funds only",
        "General Fund, Special Revenue Funds, and Pension Trust Funds",
        "All Governmental, Proprietary, and Fiduciary Funds"
      ],
      answerIndex: 1,
      citation: "GASB Statement No. 34, Para. 76",
      explanation:
        "The 10%/5% Major Fund criteria apply ONLY to Governmental Funds and Enterprise Funds (General Fund is always major). Internal Service Funds are combined in a single Proprietary column, and Fiduciary Funds are excluded from government-wide statements and major fund testing."
    },

    /* ===================== ISC (10 MCQs) ===================== */
    {
      id: "mcq-isc-01",
      section: "ISC",
      unitId: "isc-blueprint-architecture",
      blueprint: "Area I — IT Governance & Change Management",
      stem:
        "Which segregation-of-duties control best prevents unauthorized or malicious code changes from being deployed into a company's production ERP environment?",
      options: [
        "Granting application developers read-only access to the production source-code repository and restricting production migration rights strictly to independent IT Operations staff upon CAB approval",
        "Requiring developers to review and approve their own pull requests prior to deployment",
        "Using batch hash totals on customer invoice uploads",
        "Running weekly automated penetration scans against the public marketing website"
      ],
      answerIndex: 0,
      citation: "AICPA ISC Blueprint — IT Change Management Controls",
      explanation:
        "Effective SDLC change management strictly separates Software Development (coding in dev/test), Change Approval (CAB/business owner), and Production Promotion (IT Operations/Release Engineering), ensuring developers lack write access to Production."
    },
    {
      id: "mcq-isc-02",
      section: "ISC",
      unitId: "isc-cia-triad",
      blueprint: "Area II — CIA Security Triad & Cryptography",
      stem:
        "An enterprise appends a SHA-256 hash encrypted with the Treasury CFO's private key to all outgoing electronic ACH wire instruction files. Which two CIA & security properties does this digital signature directly enforce?",
      options: [
        "Availability and Confidentiality",
        "Integrity and Non-repudiation",
        "Degaussing and Network Segmentation",
        "Redundancy and Availability"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-53 & Cryptography Principles",
      explanation:
        "A digital signature (digest encrypted by sender's private key) proves the file was not altered in transit (Integrity) and guarantees the sender cannot deny signing it (Authentication & Non-repudiation). It does NOT encrypt the payload for Confidentiality."
    },
    {
      id: "mcq-isc-03",
      section: "ISC",
      unitId: "isc-nist-identify-tiers",
      blueprint: "Area II — NIST Cybersecurity Framework (CSF)",
      stem:
        "In the NIST Cybersecurity Framework, what is the primary management purpose of comparing an entity's 'Current Profile' against its 'Target Profile'?",
      options: [
        "To obtain mandatory federal Tier 4 certification before IPO registration",
        "To identify cybersecurity outcome gaps and prioritize risk-informed remediation investments",
        "To replace financial statement internal controls over financial reporting",
        "To measure hardware depreciation across cloud regions"
      ],
      answerIndex: 1,
      citation: "NIST Cybersecurity Framework (Profiles Section)",
      explanation:
        "Comparing the Current Profile (current security posture) to the Target Profile (desired outcomes aligned to risk appetite and mission) reveals actionable gaps used to prioritize security roadmap budgets."
    },
    {
      id: "mcq-isc-04",
      section: "ISC",
      unitId: "isc-nist-respond-recover",
      blueprint: "Area II — Incident Response Lifecycle",
      stem:
        "An organization's SIEM raises an alert confirming an active ransomware binary encrypting files on a finance file server. According to NIST SP 800-61 incident response best practices, what immediate technical action should occur first during Containment?",
      options: [
        "Reformat the server hard drive immediately and discard memory dumps",
        "Isolate the compromised server from the network while preserving volatile forensic evidence",
        "Notify the public press prior to validating incident scope",
        "Restore backups onto the same network segment without patching the initial entry vector"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-61 Rev. 2 (Containment, Eradication & Recovery)",
      explanation:
        "Immediate network isolation (containment) stops lateral spread across the network while keeping volatile RAM/log evidence intact before root-cause eradication and clean restoration."
    },
    {
      id: "mcq-isc-05",
      section: "ISC",
      unitId: "isc-cis-controls",
      blueprint: "Area II — CIS Critical Security Controls v8",
      stem:
        "Why do CIS Controls #1 (Inventory and Control of Enterprise Assets) and #2 (Inventory and Control of Software Assets) appear first in CIS Critical Security Controls v8?",
      options: [
        "Because asset inventories satisfy SOC 1 Type 1 financial statement assertions automatically",
        "Because an organization cannot effectively configure, monitor, authenticate, or patch hardware and software assets it does not know exist",
        "Because CIS Controls #1 and #2 only apply to Tier 4 government defense contractors",
        "Because they eliminate the need for TLS encryption"
      ],
      answerIndex: 1,
      citation: "CIS Critical Security Controls v8",
      explanation:
        "Complete, actively maintained inventories of unauthorized and authorized hardware/software assets form the foundational prerequisite for vulnerability management, secure configuration, and access control."
    },
    {
      id: "mcq-isc-06",
      section: "ISC",
      unitId: "isc-threats-mitigation",
      blueprint: "Area II — Cyber Threats & Preventive Technical Controls",
      stem:
        "Which secure coding control directly prevents SQL Injection (SQLi) vulnerabilities in a web-based customer portal?",
      options: [
        "Deploying RAID-5 storage arrays",
        "Using parameterized queries (prepared statements) with strict input type validation",
        "Requiring monthly password rotation without MFA",
        "Switching from HTTPS to HTTP inside the corporate DMZ"
      ],
      answerIndex: 1,
      citation: "OWASP Top 10 / NIST Secure Software Development",
      explanation:
        "Parameterized queries strictly separate executable SQL code structure from user-supplied literal parameters, neutralizing embedded SQL commands."
    },
    {
      id: "mcq-isc-07",
      section: "ISC",
      unitId: "isc-data-normalization",
      blueprint: "Area I — Relational Database Normalization",
      stem:
        "A normalized table `OrderLine(OrderID, ItemID, Quantity, VendorID, VendorPhone)` has a composite Primary Key `(OrderID, ItemID)`. Notice `VendorID` depends on `ItemID` (only part of the composite key), and `VendorPhone` depends on `VendorID` (a non-key attribute). Which two normal forms are violated?",
      options: [
        "First Normal Form (1NF) only",
        "Second Normal Form (partial dependency) and Third Normal Form (transitive dependency)",
        "Referential integrity only",
        "Zero normal forms are violated because all attributes are atomic"
      ],
      answerIndex: 1,
      citation: "Relational Database Theory — 1NF, 2NF, 3NF",
      explanation:
        "`VendorID` depending only on `ItemID` (part of composite PK) violates 2NF (partial dependency). `VendorPhone` depending on non-key `VendorID` violates 3NF (transitive dependency)."
    },
    {
      id: "mcq-isc-08",
      section: "ISC",
      unitId: "isc-data-protection",
      blueprint: "Area II — Cryptographic Key Management & PKI",
      stem:
        "In a TLS web session handshake, why does the browser use asymmetric public-key cryptography initially and then switch to symmetric AES cryptography for transferring bulk webpage payloads?",
      options: [
        "Asymmetric encryption cannot secure small session keys",
        "Symmetric encryption is significantly faster and lower-overhead for bulk data once the shared session key is safely exchanged asymmetrically",
        "AES keys do not require confidentiality",
        "Public keys must remain secret on the user's device"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-52 TLS Guidelines",
      explanation:
        "Hybrid cryptosystems combine asymmetric cryptography's safe key exchange/authentication over untrusted networks with symmetric AES's high computational throughput for bulk data encryption."
    },
    {
      id: "mcq-isc-09",
      section: "ISC",
      unitId: "isc-bcdr-resilience",
      blueprint: "Area I/II — Business Continuity & Disaster Recovery",
      stem:
        "A brokerage firm sets a policy requiring core trading engines to resume full execution within 30 minutes of a regional data center failure, with no more than 5 minutes of recent trade history lost. What do 30 minutes and 5 minutes represent respectively?",
      options: [
        "30 min = RPO; 5 min = RTO",
        "30 min = RTO; 5 min = RPO",
        "30 min = MTD; 5 min = ALE",
        "30 min = MTTP; 5 min = SLA"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-34 Contingency Planning",
      explanation:
        "Recovery Time Objective (RTO = 30 min) is the maximum acceptable downtime duration to restore service. Recovery Point Objective (RPO = 5 min) is the maximum tolerable age of lost data determined by backup/replication frequency."
    },
    {
      id: "mcq-isc-10",
      section: "ISC",
      unitId: "isc-soc-engagements",
      blueprint: "Area III — AICPA SOC 1, 2 & 3 Engagements",
      stem:
        "Under the AICPA Trust Services Criteria for a SOC 2 engagement, which criteria category MUST be included in every SOC 2 report, while the remaining four categories are optional based on service commitments?",
      options: ["Privacy", "Processing Integrity", "Security (Common Criteria)", "Confidentiality"],
      answerIndex: 2,
      citation: "AICPA Trust Services Criteria (TSP Section 100)",
      explanation:
        "Security (Common Criteria) is mandatory in every SOC 2 and SOC 3 engagement. Availability, Processing Integrity, Confidentiality, and Privacy may be added selectively depending on scope."
    },

    /* ===================== TCP (10 MCQs) ===================== */
    {
      id: "mcq-tcp-01",
      section: "TCP",
      unitId: "tcp-blueprint-strategy",
      blueprint: "Area I — Individual Tax Planning & NIIT (IRC § 1411)",
      stem:
        "Elena and Marcus file MFJ with Modified AGI of $290,000, consisting of $230,000 in active wages and $60,000 in taxable interest and qualified dividends. Their NIIT MFJ threshold is $250,000. What is their 3.8% Net Investment Income Tax (NIIT)?",
      options: ["$0", "$1,520", "$2,280", "$11,020"],
      answerIndex: 1,
      citation: "IRC § 1411",
      explanation:
        "NIIT = 3.8% × LESSER of (1) Net Investment Income ($60,000) OR (2) MAGI over $250,000 MFJ threshold ($290,000 - $250,000 = $40,000). NIIT = 3.8% × $40,000 = $1,520."
    },
    {
      id: "mcq-tcp-02",
      section: "TCP",
      unitId: "tcp-compensation-iso",
      blueprint: "Area I — Equity Compensation: ISOs (IRC § 422)",
      stem:
        "Two years and four months ago, Jordan was granted 1,000 Incentive Stock Options (ISOs) at a $20/share strike price. Jordan exercised all 1,000 ISOs 14 months ago when stock FMV was $55/share, and sold all shares today for $75/share. For regular tax purposes today, what income does Jordan recognize?",
      options: [
        "$35,000 ordinary income and $20,000 LTCG",
        "$55,000 ordinary income",
        "$55,000 Long-Term Capital Gain",
        "$20,000 Long-Term Capital Gain"
      ],
      answerIndex: 2,
      citation: "IRC § 421(a) & § 422(a)",
      explanation:
        "Jordan met BOTH ISO qualifying holding periods (>2 years from grant AND >1 year from exercise). For regular tax, zero ordinary wage income is ever recognized; the entire ($75 - $20) × 1,000 = $55,000 spread is taxed as Long-Term Capital Gain! (Note: $35,000 was an AMT adjustment in the year of exercise)."
    },
    {
      id: "mcq-tcp-03",
      section: "TCP",
      unitId: "tcp-retirement-planning",
      blueprint: "Area I — Retirement Planning: Self-Employed SEP-IRA",
      stem:
        "Dana is a sole proprietor whose Schedule C net profit is $108,000 and whose self-employment tax is $15,260 (deductible half = $7,630). Assuming no other employees, what is Dana's maximum deductible SEP-IRA contribution (using the 20% effective self-employed rate)?",
      options: ["$20,074", "$21,600", "$25,093", "$27,000"],
      answerIndex: 0,
      citation: "IRC § 404(a)(8) & IRS Pub 560",
      explanation:
        "Net self-employment earnings base = $108,000 - $7,630 (1/2 SE tax) = $100,370. Effective owner SEP limit = 20% × $100,370 = $20,074 (because 25% of [Net SE - SEP] solves to 0.25/1.25 = 20%)."
    },
    {
      id: "mcq-tcp-04",
      section: "TCP",
      unitId: "tcp-amt-planning",
      blueprint: "Area I — Alternative Minimum Tax (Form 6251)",
      stem:
        "When reconciling Regular Taxable Income to Alternative Minimum Taxable Income (AMTI), which item is a permanent exclusion preference added back to AMTI that NEVER generates a future Minimum Tax Credit (MTC) carryforward?",
      options: [
        "Incentive Stock Option (ISO) bargain element upon exercise",
        "Private activity municipal bond interest exempt from regular tax",
        "MACRS vs. ADS depreciation timing difference on business equipment",
        "Completed-contract long-term construction timing deferral"
      ],
      answerIndex: 1,
      citation: "IRC § 53(d)(1)(B) & § 57(a)(5)",
      explanation:
        "Private activity municipal bond interest (not issued for essential gov purposes) is an exclusion preference that increases AMTI permanently and never reverses, so it does not generate an MTC carryforward. Deferral items (ISO spread, MACRS depreciation) do create MTC."
    },
    {
      id: "mcq-tcp-05",
      section: "TCP",
      unitId: "tcp-passive-loss",
      blueprint: "Area I — Passive Activity Losses (IRC § 469(i))",
      stem:
        "Nadia actively participates in a rental residential property that she owns 100% and suffers a $22,000 net rental loss this year. Her Modified AGI before the rental loss is $124,000 (single). Assuming sufficient tax and at-risk basis, how much of the rental loss may Nadia deduct against her W-2 salary?",
      options: ["$0", "$12,000", "$13,000", "$22,000"],
      answerIndex: 2,
      citation: "IRC § 469(i)(3)",
      explanation:
        "Max $25,000 active-participation rental allowance is reduced by 50% of MAGI exceeding $100,000: Reduction = 0.50 × ($124,000 - $100,000) = $12,000. Remaining cap = $25,000 - $12,000 = $13,000. Nadia deducts $13,000 now and suspends $9,000."
    },
    {
      id: "mcq-tcp-06",
      section: "TCP",
      unitId: "tcp-gift-estate-trusts",
      blueprint: "Area I — Wealth Transfer & Fiduciary Taxation",
      stem:
        "During the current year (assuming an $18,000 annual gift tax exclusion), wealthy donor Arthur paid $42,000 directly to a university for his granddaughter's graduate tuition AND gave his granddaughter $18,000 cash for living expenses. What total Taxable Gift (before lifetime exemption) must Arthur report on Form 709?",
      options: ["$0", "$18,000", "$24,000", "$42,000"],
      answerIndex: 0,
      citation: "IRC § 2503(b) & § 2503(e)",
      explanation:
        "Direct tuition payments paid straight to the educational institution qualify for the UNLIMITED § 2503(e) educational exclusion, leaving the full $18,000 annual gift exclusion intact to cover the $18,000 cash gift ($0 taxable gift)."
    },
    {
      id: "mcq-tcp-07",
      section: "TCP",
      unitId: "tcp-1031-property",
      blueprint: "Area IV — Related-Party Loss Rules (IRC § 267)",
      stem:
        "Marcus sold investment land with an adjusted basis of $90,000 to his wholly-owned C corporation (100% owned) for its fair market value of $70,000. One year later, the corporation sold the land to an unrelated third party for $85,000. What gain or loss does the C corporation recognize on the $85,000 resale?",
      options: [
        "$15,000 capital gain",
        "$5,000 capital loss",
        "$0 recognized gain or loss",
        "$20,000 capital gain"
      ],
      answerIndex: 2,
      citation: "IRC § 267(a)(1) & § 267(d)",
      explanation:
        "Marcus's $20,000 loss on sale to his controlled corporation is disallowed under § 267(a)(1). Under § 267(d), the buyer corporation's $15,000 subsequent gain ($85,000 - $70,000 basis) is offset by the previously disallowed $20,000 loss—yielding $0 gain recognized (and unused $5,000 loss disappears permanently)."
    },
    {
      id: "mcq-tcp-08",
      section: "TCP",
      unitId: "tcp-351-reorgs",
      blueprint: "Area II/III — Corporate Formation Liabilities (§ 357(c))",
      stem:
        "In a valid § 351 incorporation, Priya transfers a warehouse (Adjusted Basis $110,000, FMV $250,000) subject to a $145,000 business mortgage assumed by NewCorp solely in exchange for 100% of NewCorp common stock. What gain does Priya recognize and what is her stock basis?",
      options: [
        "Recognized Gain $0; Stock Basis $0",
        "Recognized Gain $35,000; Stock Basis $0",
        "Recognized Gain $140,000; Stock Basis $110,000",
        "Recognized Gain $35,000; Stock Basis $35,000"
      ],
      answerIndex: 1,
      citation: "IRC § 357(c) & § 358(a)",
      explanation:
        "Because the liability assumed ($145,000) exceeds the adjusted basis of assets transferred ($110,000), Priya recognizes gain under § 357(c) equal to $145,000 - $110,000 = $35,000. Stock Basis = Basis given ($110,000) - Debt assumed ($145,000) + Gain recognized ($35,000) = $0."
    },
    {
      id: "mcq-tcp-09",
      section: "TCP",
      unitId: "tcp-redemptions-entity",
      blueprint: "Area III — Stock Redemptions & Attribution (IRC §§ 302 / 318)",
      stem:
        "OakCorp has 100 voting shares outstanding: Father owns 40 shares, Daughter owns 30 shares, and Father's Sister owns 30 shares. OakCorp redeems all 40 of Father's shares. After the redemption, considering § 318 family attribution, what percentage of OakCorp voting stock does Father constructively own?",
      options: ["0%", "40%", "50%", "100%"],
      answerIndex: 2,
      citation: "IRC § 318(a)(1) & § 302(b)",
      explanation:
        "After redeeming Father's 40 shares, 60 shares remain outstanding (30 owned by Daughter, 30 by Father's Sister). Under § 318(a)(1), a taxpayer constructively owns shares owned by Spouse, Children, Parents, and Grandchildren — NEVER siblings! Thus Father owns Daughter's 30 shares / 60 total shares = 50% constructively (failing <50% vote for § 302(b)(2)!)."
    },
    {
      id: "mcq-tcp-10",
      section: "TCP",
      unitId: "tcp-international-gilti",
      blueprint: "Area II — International Tax Compliance (GILTI § 951A)",
      stem:
        "USCorp (a domestic C corporation) owns 100% of ForeignCo, a CFC with $400,000 of Net Tested Income and $1,000,000 in Qualified Business Asset Investment (QBAI), zero tested interest expense, and zero foreign taxes paid. Ignoring FX and § 250 modifications, what is USCorp's gross GILTI inclusion under § 951A before the § 250 deduction?",
      options: ["$100,000", "$150,000", "$300,000", "$400,000"],
      answerIndex: 2,
      citation: "IRC § 951A(b)(1)–(2)",
      explanation:
        "Net Deemed Tangible Income Return = 10% × QBAI ($1,000,000) = $100,000. Gross GILTI inclusion = Net CFC Tested Income ($400,000) - $100,000 = $300,000. (As a C Corp, USCorp then receives a 50% § 250 deduction = $150,000 net taxable)."
    }
  ],

  /* ===================== 12 INTERACTIVE TASK-BASED SIMULATIONS (2 PER SECTION) ===================== */
  tbs: [
    /* --- FAR TBS 1: Journal Entry (ASC 842 Lease Commencement) --- */
    {
      id: "tbs-far-01",
      section: "FAR",
      title: "TBS-FAR-01: ASC 842 Finance Lease Initial Recognition",
      blueprint: "Area III — Leases (ASC 842)",
      kind: "journal",
      exhibits: [
        "On Jan 1, Year 1, Harbor Logistics signed a noncancelable 6-year equipment lease with title transferring to Harbor at lease end.",
        "Present Value of the 6 annual lease payments at the 7% implicit rate equals $381,320.",
        "Harbor paid $8,500 in Initial Direct Costs (IDC) incremental to lease execution and received a $3,500 cash reimbursement (lease incentive) from the lessor on Jan 1.",
        "Prepare the single net Jan 1, Year 1 journal entry on Harbor's books (Net Cash outflow = $8,500 IDC - $3,500 incentive = $5,000 Cash Credit)."
      ],
      accounts: [
        "Right-of-Use Asset — Finance Lease",
        "Lease Liability",
        "Cash",
        "Rent Expense",
        "Prepaid Lease Expense",
        "Lease Incentive Income"
      ],
      rows: [
        { label: "Line 1 — Asset Recognition (Debit)", expectedAccount: "Right-of-Use Asset — Finance Lease", expectedDebit: 386320, expectedCredit: 0 },
        { label: "Line 2 — Obligation Recorded (Credit)", expectedAccount: "Lease Liability", expectedDebit: 0, expectedCredit: 381320 },
        { label: "Line 3 — Net Closing Cash Outflow (Credit)", expectedAccount: "Cash", expectedDebit: 0, expectedCredit: 5000 }
      ],
      explanation:
        "Under ASC 842-20-30-5: Lease Liability = PV of lease payments ($381,320). ROU Asset = Lease Liability ($381,320) + IDC ($8,500) - Lease Incentive ($3,500) = $386,320. Net Cash paid at commencement = $8,500 - $3,500 = $5,000 Credit."
    },
    /* --- FAR TBS 2: Schedule (ASC 740 Deferred Tax Computation) --- */
    {
      id: "tbs-far-02",
      section: "FAR",
      title: "TBS-FAR-02: ASC 740 Income Tax Provision & Deferred Taxes",
      blueprint: "Area III — Accounting for Income Taxes",
      kind: "schedule",
      exhibits: [
        "Year 1 Pretax Financial (GAAP) Income = $500,000.",
        "Municipal bond interest (permanent difference) = $20,000.",
        "MACRS tax depreciation exceeded GAAP depreciation by $60,000 in Year 1 (reverses evenly in Years 2–4).",
        "Warranty expense accrued for GAAP was $40,000; cash warranty claims paid in Year 1 totaled $15,000 (ending warranty liability = $25,000).",
        "Enacted corporate tax rate is 25% for Year 1 and all future years. Beginning Year 1 DTA and DTL balances were $0."
      ],
      rows: [
        { label: "Current Year Taxable Income ($)", expected: 445000, tolerance: 0 },
        { label: "Current Income Tax Payable ($)", expected: 111250, tolerance: 0 },
        { label: "Ending Noncurrent Deferred Tax Asset ($)", expected: 6250, tolerance: 0 },
        { label: "Ending Noncurrent Deferred Tax Liability ($)", expected: 15000, tolerance: 0 },
        { label: "Total GAAP Income Tax Expense ($)", expected: 120000, tolerance: 0 }
      ],
      explanation:
        "Taxable Income = $500,000 - $20,000 (Muni) - $60,000 (Excess Tax Depr) + $25,000 (Net Excess GAAP Warranty Accrual) = $445,000. Current Tax = 25% × $445,000 = $111,250. Ending DTA = 25% × $25,000 = $6,250. Ending DTL = 25% × $60,000 = $15,000. Total Tax Expense = $111,250 + $15,000 - $6,250 = $120,000 (= 25% × [$500k - $20k])."
    },

    /* --- AUD TBS 1: Journal Entry (Audit Proposed Adjusting Entry — Cutoff & Bad Debt) --- */
    {
      id: "tbs-aud-01",
      section: "AUD",
      title: "TBS-AUD-01: Proposed Audit Adjusting Journal Entries (Cutoff & CECL)",
      blueprint: "Area III — Substantive Procedures & Revenue Cutoff",
      kind: "journal",
      exhibits: [
        "During Year 2 revenue cutoff testing, you discover Invoice #8841 for $45,000 (FOB Destination) shipped Dec 31 and arrived Jan 3, Year 3 was improperly recorded in Year 2 Sales & A/R. (Ignore COGS entry for this schedule).",
        "In addition, review of the Year 2 A/R aging schedule indicates Allowance for Credit Losses requires a $12,000 upward adjustment for uncollectible accounts.",
        "Prepare the four adjusting journal entry lines to correct revenue cutoff and the credit loss allowance."
      ],
      accounts: [
        "Sales Revenue",
        "Accounts Receivable",
        "Credit Loss Expense",
        "Allowance for Credit Losses",
        "Deferred Revenue",
        "Retained Earnings"
      ],
      rows: [
        { label: "Cutoff Adjustment — Reverse Revenue (Debit)", expectedAccount: "Sales Revenue", expectedDebit: 45000, expectedCredit: 0 },
        { label: "Cutoff Adjustment — Reduce Receivable (Credit)", expectedAccount: "Accounts Receivable", expectedDebit: 0, expectedCredit: 45000 },
        { label: "Allowance Adjustment — Recognize Loss (Debit)", expectedAccount: "Credit Loss Expense", expectedDebit: 12000, expectedCredit: 0 },
        { label: "Allowance Adjustment — Increase Valuation Allow. (Credit)", expectedAccount: "Allowance for Credit Losses", expectedDebit: 0, expectedCredit: 12000 }
      ],
      explanation:
        "FOB Destination transfers title and control upon customer delivery (Jan 3, Year 3), so Year 2 Sales Revenue and Accounts Receivable must be reversed by $45,000. Under ASC 326, increasing expected credit losses debits Credit Loss Expense ($12,000) and credits Allowance for Credit Losses ($12,000)."
    },
    /* --- AUD TBS 2: Schedule (Substantive Ratio Projection & Sample Evaluation) --- */
    {
      id: "tbs-aud-02",
      section: "AUD",
      title: "TBS-AUD-02: Substantive Ratio Estimation Sample Evaluation (AU-C 530)",
      blueprint: "Area III — Audit Sampling & Misstatement Projection",
      kind: "schedule",
      exhibits: [
        "Total Population Book Value of Accounts Receivable (2,000 accounts) = $4,000,000. Tolerable Misstatement = $160,000.",
        "Auditors examined 100% of 10 key items individually totaling $1,000,000 book value and found $12,000 of known overstatement.",
        "From the remaining $3,000,000 population stratum, auditors drew a sample with Sample Book Value = $300,000 and audited fair value = $285,000.",
        "Compute the misstatement inside the sample, the projected misstatement for the sampled stratum using Ratio Projection, and total combined known + projected overstatement (no allowance for sampling risk)."
      ],
      rows: [
        { label: "Remaining Stratum Book Value Tested by Sampling ($)", expected: 3000000, tolerance: 0 },
        { label: "Sample Misstatement in $300k Sample ($)", expected: 15000, tolerance: 0 },
        { label: "Projected Misstatement for Remaining Stratum ($)", expected: 150000, tolerance: 0 },
        { label: "Total Combined Known + Projected Misstatement ($)", expected: 162000, tolerance: 0 }
      ],
      explanation:
        "Remaining Stratum BV = $4,000,000 - $1,000,000 = $3,000,000. Sample Misstatement = $300,000 - $285,000 = $15,000 (5% error rate). Projected Misstatement = $15,000 × ($3,000,000 / $300,000) = $150,000. Total Combined Misstatement = $150,000 + $12,000 (known in 100% stratum) = $162,000 (> $160,000 Tolerable Misstatement -> request client adjustment!)."
    },

    /* --- REG TBS 1: Schedule (Individual Form 1040 AGI & Itemized Schedule) --- */
    {
      id: "tbs-reg-01",
      section: "REG",
      title: "TBS-REG-01: Individual Form 1040 Gross Income, AGI & Schedule A",
      blueprint: "Area IV — Federal Taxation of Individuals",
      kind: "schedule",
      exhibits: [
        "Marcus (Single, age 40) had: W-2 wages $110,000; Municipal bond interest $3,500; Corporate bond interest $4,000; Life insurance death benefit from late uncle $50,000.",
        "Marcus contributed $4,000 to his HSA (fully eligible) and paid $2,000 in qualifying student loan interest (below MAGI phaseout).",
        "Itemized outlays paid: State income taxes $7,200; Property taxes $5,500; Cash donation to Red Cross $6,000; Unreimbursed medical bills $10,800."
      ],
      rows: [
        { label: "Total Taxable Gross Income ($)", expected: 114000, tolerance: 0 },
        { label: "Adjusted Gross Income / AGI ($)", expected: 108000, tolerance: 0 },
        { label: "Deductible SALT Tax After Cap ($)", expected: 10000, tolerance: 0 },
        { label: "Deductible Medical Expenses (>7.5% AGI) ($)", expected: 2700, tolerance: 0 },
        { label: "Total Schedule A Itemized Deductions ($)", expected: 18700, tolerance: 0 }
      ],
      explanation:
        "Gross Income = $110,000 (W-2) + $4,000 (Corp Interest) = $114,000 (Muni interest & life insurance death benefits are excluded). AGI = $114,000 - $4,000 (HSA) - $2,000 (Student Loan) = $108,000. SALT = min($7,200 + $5,500 = $12,700, $10,000 cap) = $10,000. Medical = $10,800 - (7.5% × $108,000 = $8,100) = $2,700. Total Itemized = $10,000 + $2,700 + $6,000 (Red Cross) = $18,700."
    },
    /* --- REG TBS 2: Schedule (C Corp Schedule M-1 & Taxable Income) --- */
    {
      id: "tbs-reg-02",
      section: "REG",
      title: "TBS-REG-02: C Corporation Schedule M-1 Reconciliation (Form 1120)",
      blueprint: "Area V — Federal Taxation of Entities",
      kind: "schedule",
      exhibits: [
        "Ridgeway C Corp. reported GAAP Book Net Income (after tax) of $320,000.",
        "Federal income tax expense recorded per books = $84,000.",
        "Books included $12,000 of tax-exempt municipal bond interest income and $10,000 of 50%-limited business meal expenses ($5,000 nondeductible).",
        "Net capital losses per books totaled $9,000 (zero capital gains during the year).",
        "Tax depreciation (MACRS) exceeded book depreciation by $22,000."
      ],
      rows: [
        { label: "Positive M-1 Addback for Federal Tax Expense ($)", expected: 84000, tolerance: 0 },
        { label: "Positive M-1 Addback for Nondeductible Meals ($)", expected: 5000, tolerance: 0 },
        { label: "Positive M-1 Addback for Excess Capital Loss ($)", expected: 9000, tolerance: 0 },
        { label: "Total Subtractions from Book Income (Muni + Depr) ($)", expected: 34000, tolerance: 0 },
        { label: "Final C Corporation Taxable Income ($)", expected: 384000, tolerance: 0 }
      ],
      explanation:
        "Start with Book NI ($320,000). Add back Federal Tax Expense (+$84,000), 50% nondeductible meals (+$5,000), and excess net capital losses disallowed against ordinary income (+$9,000) -> $418,000. Subtract tax-exempt muni interest (-$12,000) and excess MACRS depreciation (-$22,000) = -$34,000. Final Taxable Income = $418,000 - $34,000 = $384,000."
    },

    /* --- BAR TBS 1: Journal Entry (ASC 805 Acquisition Accounting) --- */
    {
      id: "tbs-bar-01",
      section: "BAR",
      title: "TBS-BAR-01: ASC 805 Merger Acquisition Journal Entry & Transaction Costs",
      blueprint: "Area II — Business Combinations (ASC 805)",
      kind: "journal",
      exhibits: [
        "On July 1, Apex Corp. acquired 100% of Target Inc.'s net assets in a statutory merger by paying $750,000 cash.",
        "Target's identifiable net assets had Fair Value of $640,000 ($520,000 Equipment/Working Capital Fair Value + $120,000 Identifiable Customer List Intangible).",
        "Separately on July 1, Apex paid $25,000 cash to outside attorneys and valuation advisors to close the merger."
      ],
      accounts: [
        "Identifiable Net Assets (Equipment & WC)",
        "Customer List Intangible",
        "Goodwill",
        "Merger Transaction Expense",
        "Cash",
        "Additional Paid-In Capital"
      ],
      rows: [
        { label: "Recognize Net Working Assets at FV (Debit)", expectedAccount: "Identifiable Net Assets (Equipment & WC)", expectedDebit: 520000, expectedCredit: 0 },
        { label: "Recognize Identifiable Intangible at FV (Debit)", expectedAccount: "Customer List Intangible", expectedDebit: 120000, expectedCredit: 0 },
        { label: "Recognize Excess Purchase Goodwill (Debit)", expectedAccount: "Goodwill", expectedDebit: 110000, expectedCredit: 0 },
        { label: "Expense Legal & Advisory Closing Fees (Debit)", expectedAccount: "Merger Transaction Expense", expectedDebit: 25000, expectedCredit: 0 },
        { label: "Total Cash Outlay ($750k Purchase + $25k Fees) (Credit)", expectedAccount: "Cash", expectedDebit: 0, expectedCredit: 775000 }
      ],
      explanation:
        "Under ASC 805, identifiable net assets ($520,000 + $120,000 = $640,000) are recorded at acquisition-date fair value. Goodwill = $750,000 - $640,000 = $110,000. All $25,000 of direct legal/advisory transaction fees must be expensed immediately (never capitalized into Goodwill)."
    },
    /* --- BAR TBS 2: Schedule (Capital Budgeting NPV & Incremental OCF) --- */
    {
      id: "tbs-bar-02",
      section: "BAR",
      title: "TBS-BAR-02: Capital Budgeting Incremental Cash Flows & NPV",
      blueprint: "Area I — Financial Management & Capital Budgeting",
      kind: "schedule",
      exhibits: [
        "Horizon Mfg. evaluates a 3-year automation upgrade: Equipment CapEx = $300,000 (depreciated straight-line to $0 over 3 years) plus $30,000 initial Working Capital investment at t = 0.",
        "Annual pre-tax operating cash inflows = $160,000 in each of Years 1, 2, and 3.",
        "At end of Year 3, the $30,000 Working Capital is fully recovered tax-free (assume $0 salvage on equipment). Corporate tax rate = 20%; WACC discount rate = 10%.",
        "Use exact 10% discount factors: PVF(Y1) = 0.9091, PVF(Y2) = 0.8264, PVF(Y3) = 0.7513 (PVIFA 3yr 10% = 2.4869)."
      ],
      rows: [
        { label: "Initial Outlay at t = 0 (positive outflow $) ", expected: 330000, tolerance: 0 },
        { label: "Annual Depreciation Tax Shield ($)", expected: 20000, tolerance: 0 },
        { label: "Annual After-Tax Operating Cash Flow (Y1 & Y2) ($)", expected: 148000, tolerance: 0 },
        { label: "Total Terminal Year 3 Cash Flow ($)", expected: 178000, tolerance: 0 },
        { label: "Project Net Present Value / NPV ($)", expected: 60600, tolerance: 250 }
      ],
      explanation:
        "Initial Outlay = $300k CapEx + $30k NWC = $330,000. Annual Depr = $100,000 -> Tax Shield = $100k × 20% = $20,000. Annual OCF = ($160k × 0.80) + $20k = $148,000. Year 3 Total CF = $148,000 + $30,000 NWC recovery = $178,000. PV(Inflows) = ($148,000 × 2.4869) + ($30,000 × 0.7513) = $368,061 + $22,539 = $390,600. NPV = $390,600 - $330,000 = +$60,600."
    },

    /* --- ISC TBS 1: Schedule (ALE Quantitative Cyber Risk & Control ROI) --- */
    {
      id: "tbs-isc-01",
      section: "ISC",
      title: "TBS-ISC-01: Quantitative Risk Analysis (SLE / ALE) & Control Evaluation",
      blueprint: "Area II — Information Security Risk Management",
      kind: "schedule",
      exhibits: [
        "An enterprise payroll database cluster carries an Asset Value (AV) of $800,000.",
        "Currently (Baseline without DLP), a data exfiltration incident has an Exposure Factor (EF) of 30% and occurs once every 2 years (ARO = 0.50).",
        "Management proposes deploying a new automated Data Loss Prevention (DLP) & Zero-Trust gateway costing $45,000 annually, which reduces post-control EF to 10% and post-control ARO to 0.25."
      ],
      rows: [
        { label: "Baseline Single Loss Expectancy / SLE ($)", expected: 240000, tolerance: 0 },
        { label: "Baseline Annualized Loss Expectancy / ALE ($)", expected: 120000, tolerance: 0 },
        { label: "Post-Control Annualized Loss Expectancy ($)", expected: 20000, tolerance: 0 },
        { label: "Net Annual Economic Benefit of DLP Control ($)", expected: 55000, tolerance: 0 }
      ],
      explanation:
        "Baseline SLE = $800,000 × 30% = $240,000. Baseline ALE = $240,000 × 0.50 = $120,000. Post-Control SLE = $800,000 × 10% = $80,000; Post-Control ALE = $80,000 × 0.25 = $20,000. Gross ALE Reduction = $120,000 - $20,000 = $100,000. Net Benefit = $100,000 - $45,000 control cost = +$55,000/yr."
    },
    /* --- ISC TBS 2: Schedule (SOC 2 Incident Response & RTO/RPO SLA Compliance) --- */
    {
      id: "tbs-isc-02",
      section: "ISC",
      title: "TBS-ISC-02: BCDR SLA Audit & Recovery Compliance Metrics",
      blueprint: "Area I/III — Business Continuity & SOC 2 Availability",
      kind: "schedule",
      exhibits: [
        "CloudLedger (a SOC 2 Availability & Security service organization) has a contractual Customer SLA target of 99.90% monthly uptime in a 30-day month (43,200 total minutes).",
        "CloudLedger's DR policy sets RTO = 30 minutes and RPO = 10 minutes (continuous snapshots every 10 minutes).",
        "On the 14th, a storage outage stopped processing at 02:10 UTC; latest clean snapshot was at 02:02 UTC; failover restored live operations at 02:35 UTC (total 25 outage minutes; zero other outages all month)."
      ],
      rows: [
        { label: "Maximum Allowed Monthly Downtime Under 99.90% SLA (minutes)", expected: 43.2, tolerance: 0.1 },
        { label: "Actual Recovery Time Observed / Actual RTO (minutes)", expected: 25, tolerance: 0 },
        { label: "Actual Data Loss Window Observed / Actual RPO (minutes)", expected: 8, tolerance: 0 },
        { label: "Actual Monthly Availability Achieved (%)", expected: 99.94, tolerance: 0.01 }
      ],
      explanation:
        "Allowed downtime under 99.90% SLA = 0.10% × 43,200 min = 43.2 minutes. Actual RTO = 02:35 - 02:10 = 25 minutes (compliant <= 30m). Actual RPO = 02:10 - 02:02 = 8 minutes (compliant <= 10m). Actual Availability = (43,200 - 25) / 43,200 = 99.942% (>= 99.90%)."
    },

    /* --- TCP TBS 1: Journal/Schedule -> Schedule (Individual AMT Form 6251 & Passive Loss) --- */
    {
      id: "tbs-tcp-01",
      section: "TCP",
      title: "TBS-TCP-01: Individual Alternative Minimum Tax (Form 6251) Schedule",
      blueprint: "Area I — Individual AMT Compliance & Planning",
      kind: "schedule",
      exhibits: [
        "Sophia (Single) reports Regular Taxable Income of $210,000 after deducting $14,600 Standard Deduction (she did NOT itemize).",
        "During the year, she exercised 2,000 Incentive Stock Options (ISOs) with Strike Price $15 and exercise-date FMV $45 (none sold in current year).",
        "She also received $8,000 in tax-exempt interest from private activity municipal bonds.",
        "Assume Single AMT Exemption = $85,700, AMT Exemption Phaseout Threshold = $609,350, and 26% AMT rate applies up to $232,600 (28% above)."
      ],
      rows: [
        { label: "Standard Deduction AMT Addback ($)", expected: 14600, tolerance: 0 },
        { label: "ISO Exercise Bargain Spread AMT Adjustment ($)", expected: 60000, tolerance: 0 },
        { label: "Alternative Minimum Taxable Income / AMTI ($)", expected: 292600, tolerance: 0 },
        { label: "AMTI Exemption Base Net of AMTI (AMTI - $85,700) ($)", expected: 206900, tolerance: 0 },
        { label: "Tentative Minimum Tax / TMT at 26% ($)", expected: 53794, tolerance: 0 }
      ],
      explanation:
        "Standard deduction ($14,600) is always added back for AMT. ISO bargain spread = 2,000 × ($45 - $15) = +$60,000. Private activity muni interest = +$8,000. AMTI = $210,000 + $14,600 + $60,000 + $8,000 = $292,600. Since $292,600 < $609,350, full $85,700 exemption applies -> Taxable AMT Base = $292,600 - $85,700 = $206,900 (< $232,600 bracket breakpoint) -> TMT = 26% × $206,900 = $53,794."
    },
    /* --- TCP TBS 2: Schedule (Partnership Outside Basis & § 752 Debt Allocation) --- */
    {
      id: "tbs-tcp-02",
      section: "TCP",
      title: "TBS-TCP-02: Partnership Formation, § 752 Liabilities & Year-End Basis",
      blueprint: "Area II/III — Entity Tax Compliance & Partnership Basis",
      kind: "schedule",
      exhibits: [
        "On Jan 1, Elena contributes a commercial building (Adjusted Basis $140,000, FMV $300,000) subject to an $80,000 nonrecourse mortgage assumed by Horizon GP in exchange for a 50% capital and profits interest.",
        "During Year 1, Horizon GP earned $120,000 in ordinary business income, earned $10,000 in tax-exempt municipal bond interest, paid off $20,000 of the nonrecourse mortgage (ending nonrecourse debt = $60,000), and distributed $25,000 cash to Elena."
      ],
      rows: [
        { label: "Elena's Initial § 752 Net Debt Relief / (Assumption) Effect ($)", expected: -40000, tolerance: 0 },
        { label: "Elena's Jan 1 Initial Outside Basis ($)", expected: 100000, tolerance: 0 },
        { label: "Elena's Share of Ordinary + Tax-Exempt Income ($)", expected: 65000, tolerance: 0 },
        { label: "Elena's Share of Year 1 Debt Paydown (Deemed Distribution) ($)", expected: 10000, tolerance: 0 },
        { label: "Elena's Dec 31 Ending Outside Basis ($)", expected: 130000, tolerance: 0 }
      ],
      explanation:
        "Jan 1 Formation: Elena gave up $80,000 debt (-$80k) and assumed 50% share of $80,000 nonrecourse debt (+$40k) -> Net Debt Relief = -$40,000. Initial Outside Basis = $140,000 - $40,000 = $100,000 (no § 731 gain). Year 1 Rollforward: +$60,000 (50% Ord Inc) + $5,000 (50% Tax-Exempt) - $25,000 (Cash Dist) - $10,000 (50% of $20k Debt Paydown) = $130,000."
    }
  ]
};
