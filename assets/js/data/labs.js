/*
 * Reference values shown in the "Lab Values" panel (exam-style, conventional
 * units with SI where commonly tested). Pediatric ranges vary with age and
 * laboratory — these are the values used for question interpretation.
 */
(function () {
  'use strict';
  PMM.labs = [
    {
      group: 'Serum chemistry',
      rows: [
        ['Sodium', '135–145 mEq/L'],
        ['Potassium', '3.5–5.0 mEq/L (neonate up to 6.0)'],
        ['Chloride', '98–107 mEq/L'],
        ['Bicarbonate', '22–28 mEq/L (infants 20–24)'],
        ['Urea nitrogen (BUN)', '5–18 mg/dL'],
        ['Creatinine', 'Infant 0.2–0.4; child 0.3–0.7; adolescent 0.5–1.0 mg/dL'],
        ['Glucose, fasting', '70–100 mg/dL (neonate: treat if < 45–50 mg/dL)'],
        ['Calcium, total', '8.8–10.8 mg/dL (neonate 7.6–10.4)'],
        ['Calcium, ionized', '4.4–5.4 mg/dL (1.1–1.35 mmol/L)'],
        ['Phosphorus', 'Child 4.0–6.5; adolescent 2.7–4.5 mg/dL'],
        ['Magnesium', '1.6–2.6 mg/dL'],
        ['Albumin', '3.5–5.5 g/dL'],
        ['Alkaline phosphatase', 'Child up to ~400 U/L (higher in growth spurts)'],
        ['ALT / AST', '< 40 U/L'],
        ['Bilirubin, total / direct', '0.1–1.0 / < 0.3 mg/dL (direct > 1.0 mg/dL is abnormal in neonates)'],
        ['Ammonia', 'Child < 50 µmol/L; neonate < 100 µmol/L'],
        ['Lactate', '0.5–2.2 mmol/L'],
        ['Osmolality', '275–295 mOsm/kg']
      ]
    },
    {
      group: 'Hematology',
      rows: [
        ['Hemoglobin', 'Newborn 14–22; 2 mo nadir 9–11; child 11.5–15.5 g/dL'],
        ['Hematocrit', 'Newborn 45–65%; child 35–45%'],
        ['MCV', 'Child 70–86 fL (age-adjusted: lower limit ≈ 70 + age in years)'],
        ['Reticulocytes', '0.5–1.5% (newborn 3–7%)'],
        ['WBC', 'Newborn 9–30; child 5–15.5 × 10³/µL'],
        ['Platelets', '150–450 × 10³/µL'],
        ['Ferritin', '7–140 ng/mL (< 12–15 = iron deficiency)'],
        ['PT / INR', '11–14 s / 0.8–1.2'],
        ['aPTT', '25–35 s'],
        ['ESR', '0–10 mm/h'],
        ['CRP', '< 1 mg/dL (< 10 mg/L)']
      ]
    },
    {
      group: 'Blood gas (arterial)',
      rows: [
        ['pH', '7.35–7.45'],
        ['PaCO₂', '35–45 mm Hg'],
        ['PaO₂', '80–100 mm Hg (term newborn 60–90)'],
        ['Base excess', '−2 to +2 mEq/L']
      ]
    },
    {
      group: 'Cerebrospinal fluid',
      rows: [
        ['Cells', 'Child 0–5/µL lymphocytes; neonate up to ~20/µL'],
        ['Protein', 'Child 15–45 mg/dL; term neonate up to 120 mg/dL'],
        ['Glucose', '≥ 60% of serum glucose (child 40–80 mg/dL)'],
        ['Opening pressure', '10–20 cm H₂O']
      ]
    },
    {
      group: 'Endocrine',
      rows: [
        ['TSH', '0.5–5.0 µU/mL (newborn screen: elevated if > 20–40)'],
        ['Free T4', '0.8–2.0 ng/dL'],
        ['17-OH progesterone (term)', '< 200 ng/dL after day 2'],
        ['Cortisol (8 AM)', '5–23 µg/dL'],
        ['HbA1c', '< 5.7% (diabetes ≥ 6.5%)']
      ]
    },
    {
      group: 'Urine',
      rows: [
        ['Specific gravity', '1.003–1.030'],
        ['Protein : creatinine ratio', '< 0.2 mg/mg (nephrotic > 2.0)'],
        ['Urine output', 'Infant 2 mL/kg/h; child 1 mL/kg/h; oliguria < 1 mL/kg/h (infant) / < 0.5 mL/kg/h (child)']
      ]
    },
    {
      group: 'Vital signs (awake)',
      rows: [
        ['Newborn', 'HR 100–160 · RR 30–60'],
        ['Infant (1–12 mo)', 'HR 100–160 · RR 30–50'],
        ['Toddler (1–3 y)', 'HR 90–150 · RR 24–40'],
        ['Preschool (3–5 y)', 'HR 80–140 · RR 22–34'],
        ['School age (6–12 y)', 'HR 70–120 · RR 18–30'],
        ['Adolescent', 'HR 60–100 · RR 12–20'],
        ['Hypotension (1–10 y)', 'SBP < 70 + (2 × age in years) mm Hg']
      ]
    },
    {
      group: 'WHO fast-breathing thresholds (IMNCI)',
      rows: [
        ['< 2 months', '≥ 60 breaths/min'],
        ['2–12 months', '≥ 50 breaths/min'],
        ['1–5 years', '≥ 40 breaths/min']
      ]
    }
  ];
})();
