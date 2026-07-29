# Broker 61 — Customer Onboarding Field Visibility Flowchart

```mermaid
flowchart TD
    START([🚀 Start KYC Onboarding]) --> BD_SEC

    %% ─────────────────────────────────────────────────────────
    %% SECTION 1 — BASIC DETAILS
    %% ─────────────────────────────────────────────────────────
    BD_SEC([📋 BASIC DETAILS])

    BD_SEC --> IM
    IM[Individual / Minor]:::fieldNode --> IM_ACT[/DEFAULT = Individual\nHIDE field/]:::hideNode

    BD_SEC --> BOID
    BOID[BOID]:::fieldNode --> BOID_Q{Demat = True?}
    BOID_Q -- Yes --> BOID_SHOW[/SHOW – ask input/]:::showNode
    BOID_Q -- No --> BOID_HIDE[/HIDE – new KYC, skip/]:::hideNode

    BD_SEC --> CC
    CC[Country Code]:::fieldNode --> CC_ACT[/DEFAULT = +977 Nepal\nHIDE field/]:::hideNode

    BD_SEC --> MOB
    MOB[Mobile Number]:::fieldNode --> MOB_Q{Record from Sign Up?}
    MOB_Q -- Yes --> MOB_AUTO[/Auto-fill from Sign Up\nHIDE input/]:::hideNode
    MOB_Q -- No --> MOB_SHOW[/SHOW – ask 10-digit input/]:::showNode

    BD_SEC --> EMAIL
    EMAIL[Email Address]:::fieldNode --> EMAIL_Q{Record from Sign Up?}
    EMAIL_Q -- Yes --> EMAIL_AUTO[/Auto-fill from Sign Up\nHIDE input/]:::hideNode
    EMAIL_Q -- No --> EMAIL_SHOW[/SHOW – ask valid email/]:::showNode

    BD_SEC --> IDT
    IDT[ID Type]:::fieldNode --> IDT_ACT[/DEFAULT = Citizenship\nASK upload / take picture/]:::showNode

    IDT_ACT --> PID_SEC

    %% ─────────────────────────────────────────────────────────
    %% SECTION 2 — PRIMARY ID DETAILS  (OCR from Citizenship)
    %% ─────────────────────────────────────────────────────────
    PID_SEC([🪪 PRIMARY ID DETAILS])

    PID_SEC --> OCR([OCR Processes Citizenship\nConverts Devanagari → English])

    OCR --> FNAME
    FNAME[Full Name]:::fieldNode --> FNAME_Q{OCR value present?}
    FNAME_Q -- Yes --> FNAME_HIDE[/Auto-fill + HIDE/]:::hideNode
    FNAME_Q -- No --> FNAME_SHOW[/SHOW – ask input/]:::showNode

    OCR --> PA_SEC([📍 Permanent Address])

    PA_SEC --> PA_COUNTRY
    PA_COUNTRY[Country]:::fieldNode --> PA_COUNTRY_ACT[/DEFAULT = Nepal\nALWAYS HIDE/]:::hideNode

    PA_SEC --> PA_PROV
    PA_PROV[Province]:::fieldNode --> PA_PROV_Q{OCR value present?}
    PA_PROV_Q -- Yes --> PA_PROV_HIDE[/Auto-fill + HIDE/]:::hideNode
    PA_PROV_Q -- No --> PA_PROV_SHOW[/SHOW – ask input/]:::showNode

    PA_SEC --> PA_DIST
    PA_DIST[District]:::fieldNode --> PA_DIST_Q{OCR value present?}
    PA_DIST_Q -- Yes --> PA_DIST_HIDE[/Auto-fill + HIDE/]:::hideNode
    PA_DIST_Q -- No --> PA_DIST_SHOW[/SHOW – ask input/]:::showNode

    PA_SEC --> PA_VDC
    PA_VDC[VDC / Municipality]:::fieldNode --> PA_VDC_Q{OCR value present?}
    PA_VDC_Q -- Yes --> PA_VDC_HIDE[/Auto-fill + HIDE/]:::hideNode
    PA_VDC_Q -- No --> PA_VDC_SHOW[/SHOW/]:::showNode

    PA_SEC --> PA_TOLE
    PA_TOLE[Tole]:::fieldNode --> PA_TOLE_Q{OCR value present?}
    PA_TOLE_Q -- Yes --> PA_TOLE_HIDE[/Auto-fill + HIDE/]:::hideNode
    PA_TOLE_Q -- No --> PA_TOLE_SHOW[/SHOW/]:::showNode

    PA_SEC --> PA_WARD
    PA_WARD[Ward No]:::fieldNode --> PA_WARD_Q{OCR value present?}
    PA_WARD_Q -- Yes --> PA_WARD_HIDE[/Auto-fill + HIDE/]:::hideNode
    PA_WARD_Q -- No --> PA_WARD_SHOW[/SHOW/]:::showNode

    OCR --> DOB
    DOB[Date of Birth]:::fieldNode --> DOB_Q{OCR value present?}
    DOB_Q -- Yes --> DOB_HIDE[/Auto-fill + HIDE/]:::hideNode
    DOB_Q -- No --> DOB_SHOW[/SHOW – date picker/]:::showNode

    OCR --> FNAME2
    FNAME2[Father's Name]:::fieldNode --> FNAME2_Q{OCR value present?}
    FNAME2_Q -- Yes --> FNAME2_HIDE[/Auto-fill + HIDE/]:::hideNode
    FNAME2_Q -- No --> FNAME2_SHOW[/SHOW/]:::showNode

    OCR --> MNAME
    MNAME[Mother's Name]:::fieldNode --> MNAME_ACT[/ALWAYS SHOW in form/]:::showNode

    OCR --> GENDER
    GENDER[Gender]:::fieldNode --> GENDER_Q{OCR value present?}
    GENDER_Q -- Yes --> GENDER_HIDE[/Auto-fill + HIDE/]:::hideNode
    GENDER_Q -- No --> GENDER_SHOW[/SHOW/]:::showNode

    OCR --> CITNO
    CITNO[Citizenship No]:::fieldNode --> CITNO_Q{OCR value present?}
    CITNO_Q -- Yes --> CITNO_HIDE[/Auto-fill + HIDE/]:::hideNode
    CITNO_Q -- No --> CITNO_SHOW[/SHOW/]:::showNode

    OCR --> CITDIST
    CITDIST[Citizenship Issued District]:::fieldNode --> CITDIST_Q{OCR value present?}
    CITDIST_Q -- Yes --> CITDIST_HIDE[/Auto-fill + HIDE/]:::hideNode
    CITDIST_Q -- No --> CITDIST_SHOW[/SHOW/]:::showNode

    OCR --> CITDATE
    CITDATE[Citizenship Issued Date]:::fieldNode --> CITDATE_Q{OCR value present?}
    CITDATE_Q -- Yes --> CITDATE_HIDE[/Auto-fill + HIDE/]:::hideNode
    CITDATE_Q -- No --> CITDATE_SHOW[/SHOW/]:::showNode

    CITDATE_HIDE --> ADD_SEC
    CITDATE_SHOW --> ADD_SEC

    %% ─────────────────────────────────────────────────────────
    %% SECTION 3 — ADDITIONAL DETAILS
    %% ─────────────────────────────────────────────────────────
    ADD_SEC([📝 ADDITIONAL DETAILS])

    ADD_SEC --> SAMEADDR
    SAMEADDR[Current = Permanent Address?]:::fieldNode --> SAMEADDR_ACT[/AUTO-CHECKED = True\nHIDE checkbox/]:::hideNode

    SAMEADDR_ACT --> ADDR_Q{Current address\nsame as permanent?}

    ADDR_Q -- Yes\n same --> ADDR_HIDE[/HIDE all current address fields/]:::hideNode

    ADDR_Q -- No\n different --> NEPAL_Q{Inside Nepal?}

    NEPAL_Q -- Yes --> CA_IN([Current Address – Inside Nepal])
    CA_IN --> CA_IN_COUNTRY[Country]:::fieldNode --> CA_IN_COUNTRY_ACT[/DEFAULT = Nepal\nHIDE/]:::hideNode
    CA_IN --> CA_IN_PROV[State / Province]:::fieldNode --> CA_IN_PROV_ACT[/SHOW – Map Picker/]:::showNode
    CA_IN --> CA_IN_DIST[District]:::fieldNode --> CA_IN_DIST_ACT[/SHOW – Map Picker/]:::showNode
    CA_IN --> CA_IN_VDC[VDC / Municipality]:::fieldNode --> CA_IN_VDC_ACT[/SHOW – Map Picker/]:::showNode
    CA_IN --> CA_IN_TOLE[Tole]:::fieldNode --> CA_IN_TOLE_ACT[/SHOW – Map Picker/]:::showNode
    CA_IN --> CA_IN_WARD[Ward No]:::fieldNode --> CA_IN_WARD_ACT[/SHOW – Map Picker/]:::showNode

    NEPAL_Q -- No --> CA_OUT([Current Address – Outside Nepal])
    CA_OUT --> CA_OUT_PROV[State / Province]:::fieldNode --> CA_OUT_PROV_ACT[/SHOW – Map Picker/]:::showNode
    CA_OUT --> CA_OUT_ZIP[ZIP Code]:::fieldNode --> CA_OUT_ZIP_ACT[/SHOW – Map Picker/]:::showNode
    CA_OUT --> CA_OUT_CITY[City]:::fieldNode --> CA_OUT_CITY_ACT[/SHOW – Map Picker/]:::showNode
    CA_OUT --> CA_OUT_STREET[Street Address]:::fieldNode --> CA_OUT_STREET_ACT[/SHOW – Map Picker/]:::showNode

    CA_IN_WARD_ACT --> MINOR_Q
    CA_OUT_STREET_ACT --> MINOR_Q
    ADDR_HIDE --> MINOR_Q

    ADD_SEC --> NID
    NID[NID Number]:::fieldNode --> NID_ACT[/SHOW – ask upload / take picture/]:::showNode

    ADD_SEC --> SIG
    SIG[Signature]:::fieldNode --> SIG_ACT[/SHOW – upload or draw/]:::showNode

    ADD_SEC --> THUMB
    THUMB[Thumbprint]:::fieldNode --> THUMB_ACT[/AUTO – extracted from Citizenship\nNot asked from user/]:::hideNode

    MINOR_Q{Is Minor = True?}
    MINOR_Q -- Yes --> BC_SHOW[/SHOW – Birth Certificate upload/]:::showNode
    MINOR_Q -- No --> BC_HIDE[/HIDE Birth Certificate/]:::hideNode

    BC_SHOW --> FP_SEC
    BC_HIDE --> FP_SEC

    %% ─────────────────────────────────────────────────────────
    %% SECTION 4 — FULL PROFILE
    %% ─────────────────────────────────────────────────────────
    FP_SEC([👤 FULL PROFILE])

    FP_SEC --> SEC_NUM
    SEC_NUM[Secondary Number]:::fieldNode --> SEC_NUM_ACT[/ALWAYS SHOW/]:::showNode

    FP_SEC --> GRAND
    GRAND[Grandfather's Name]:::fieldNode --> GRAND_ACT[/ALWAYS SHOW/]:::showNode

    FP_SEC --> MARITAL
    MARITAL[Marital Status]:::fieldNode --> MARITAL_ACT[/DEFAULT = Single\nHIDE/]:::hideNode

    MARITAL_ACT --> MARITAL_Q{Marital Status =\nMarried or Separated?}
    MARITAL_Q -- Yes --> SPOUSE_SHOW[/SHOW – Spouse Name/]:::showNode
    MARITAL_Q -- No --> SPOUSE_HIDE[/HIDE – Spouse Name/]:::hideNode

    FP_SEC --> OCC
    OCC[Occupation]:::fieldNode --> OCC_ACT[/SHOW – dropdown/]:::showNode

    OCC_ACT --> OCC_Q{Occupation ≠\nHousewife / Retired?}
    OCC_Q -- Yes, employed --> EMP_FIELDS([Show Employment Fields])
    EMP_FIELDS --> ORG[Organization Name]:::fieldNode --> ORG_ACT[/SHOW – manual input/]:::showNode
    EMP_FIELDS --> DESIG[Designation]:::fieldNode --> DESIG_ACT[/SHOW – dropdown/]:::showNode
    EMP_FIELDS --> ORG_ADDR[Address]:::fieldNode --> ORG_ADDR_ACT[/SHOW – manual input/]:::showNode
    OCC_Q -- No, inactive --> EMP_HIDE[/HIDE employment fields/]:::hideNode

    FP_SEC --> BIZ_TYPE
    BIZ_TYPE[Business Type]:::fieldNode --> BIZ_TYPE_ACT[/SHOW – dropdown/]:::showNode

    FP_SEC --> SRC_INC
    SRC_INC[Source of Income]:::fieldNode --> SRC_INC_ACT[/SHOW – dropdown/]:::showNode

    FP_SEC --> EST_TXN
    EST_TXN[Estimated Annual Transaction]:::fieldNode --> EST_TXN_ACT[/DEFAULT = ≤500,000 NPR\nHIDE/]:::hideNode

    EST_TXN_ACT --> TXN_Q{Transaction > 500,000 NPR?}
    TXN_Q -- Yes --> PAN_HIDE2[/HIDE PAN No\nDo not ask/]:::hideNode
    TXN_Q -- No --> PAN_HIDE[/HIDE PAN No/]:::hideNode

    FP_SEC --> INV
    INV[Involvement in Investment Co.]:::fieldNode --> INV_ACT[/DEFAULT = False\nHIDE toggle/]:::hideNode

    INV_ACT --> INV_Q{Involvement = True?}
    INV_Q -- Yes --> INV_SHOW([Show Investment Co. Fields])
    INV_SHOW --> INV_NAME[Name of Company]:::fieldNode --> INV_NAME_ACT[/SHOW/]:::showNode
    INV_SHOW --> INV_DESIG[Designation at Co.]:::fieldNode --> INV_DESIG_ACT[/SHOW/]:::showNode
    INV_Q -- No --> INV_HIDE[/HIDE investment fields/]:::hideNode

    FP_SEC --> NOM
    NOM[Add Nominee?]:::fieldNode --> NOM_ACT[/DEFAULT = No\nHIDE toggle/]:::hideNode

    FP_SEC --> BANK_SEC([🏦 Bank Details])
    BANK_SEC --> BANK_NAME[Bank Name]:::fieldNode --> BANK_NAME_ACT[/Ask to scan QR\nno manual input/]:::showNode
    BANK_SEC --> BRANCH[Branch]:::fieldNode --> BRANCH_ACT[/HIDE – HQ handles all/]:::hideNode
    BANK_SEC --> ACNO[A/C No]:::fieldNode --> ACNO_ACT[/AUTO – from scanned QR\nHIDE input/]:::hideNode

    ACNO_ACT --> SD_SEC

    %% ─────────────────────────────────────────────────────────
    %% SECTION 5 — SELF DECLARATION
    %% ─────────────────────────────────────────────────────────
    SD_SEC([📜 SELF DECLARATION])

    SD_SEC --> PEP[Politically Exposed Person]:::fieldNode --> PEP_ACT[/SHOW – yes/no toggle/]:::showNode
    SD_SEC --> USP[US Person]:::fieldNode --> USP_ACT[/SHOW – yes/no toggle/]:::showNode
    SD_SEC --> NRN[Are you NRN?]:::fieldNode --> NRN_ACT[/SHOW – default No\nyes/no toggle/]:::showNode
    SD_SEC --> FWP[Foreign Work Permit Holder?]:::fieldNode --> FWP_ACT[/SHOW – default No\nyes/no toggle/]:::showNode

    FWP_ACT --> END([✅ KYC Submission])

    %% ─────────────────────────────────────────────────────────
    %% STYLES
    %% ─────────────────────────────────────────────────────────
    classDef fieldNode fill:#dbeafe,stroke:#3b82f6,color:#1e3a5f
    classDef hideNode  fill:#fee2e2,stroke:#ef4444,color:#7f1d1d
    classDef showNode  fill:#dcfce7,stroke:#22c55e,color:#14532d
```

---

## Legend

| Color | Meaning |
|-------|---------|
| 🔵 Blue box | Field name |
| 🔴 Red action | Field is **HIDDEN** (default value used or auto-filled) |
| 🟢 Green action | Field is **SHOWN** to the user |
| Diamond | Decision / condition gate |

---

## Summary Table — Field Actions by Section

### Basic Details
| Field | Action |
|-------|--------|
| Individual/Minor | **HIDE** – default = Individual |
| BOID | **HIDE** – new KYC flow (show only if Demat=True) |
| Country Code | **HIDE** – default = +977 Nepal |
| Mobile Number | Auto-fill from Sign Up; **SHOW** only if no record |
| Email Address | Auto-fill from Sign Up; **SHOW** only if no record |
| ID Type | **SHOW** – default Citizenship, ask upload/photo |

### Primary ID Details (OCR from Citizenship)
| Field | Action |
|-------|--------|
| Full Name | **HIDE if OCR value**; show if not |
| Permanent Country | **ALWAYS HIDE** – default Nepal |
| Province, District, VDC, Tole, Ward No | **HIDE if OCR value**; show if not |
| Date of Birth | **HIDE if OCR value**; show if not |
| Father's Name | **HIDE if OCR value**; show if not |
| Mother's Name | **ALWAYS SHOW** |
| Gender, Citizenship No, Issued District, Issued Date | **HIDE if OCR value**; show if not |

### Additional Details
| Field | Action |
|-------|--------|
| Current = Permanent checkbox | **HIDE** – auto-checked |
| Current Address (Inside Nepal) fields | **HIDE** if same as permanent; **SHOW via Map** if different |
| Current Address (Outside Nepal) fields | **SHOW** only if outside Nepal |
| NID Number | **SHOW** – ask upload/photo |
| Signature | **SHOW** – ask upload or draw |
| Thumbprint | **HIDE** – auto-extracted from citizenship |
| Birth Certificate | **HIDE** unless Minor=True |

### Full Profile
| Field | Action |
|-------|--------|
| Secondary Number, Grandfather's Name | **ALWAYS SHOW** |
| Marital Status | **HIDE** – default = Single |
| Spouse Name | **HIDE** unless Married/Separated |
| Occupation | **SHOW** – dropdown |
| Org Name, Designation, Address | **SHOW** unless Occupation = Housewife/Retired |
| Business Type, Source of Income | **SHOW** – dropdowns |
| Estimated Annual Transaction | **HIDE** – default ≤500,000 NPR |
| PAN No | **HIDE** – do not ask |
| Investment Co. Toggle | **HIDE** – default = False |
| Company Name, Investment Designation | **HIDE** unless Involvement=True |
| Add Nominee | **HIDE** – default = No |
| Bank Name | **SHOW** – scan QR (no manual) |
| Branch | **HIDE** – HQ handles all |
| A/C No | **HIDE** – auto from QR |

### Self Declaration
| Field | Action |
|-------|--------|
| Politically Exposed | **SHOW** – yes/no toggle |
| US Person | **SHOW** – yes/no toggle |
| Are you NRN? | **SHOW** – default No |
| Foreign Work Permit Holder? | **SHOW** – default No |
