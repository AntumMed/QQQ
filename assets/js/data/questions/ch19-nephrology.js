/* Chapter 19 — Disorders of Kidney and Urinary Tract (original questions) */
PMM.addQuestions(19, [
  {
    exam: 'Both', topic: 'Nephrotic syndrome — first episode',
    stem: `<p>A 4-year-old boy has had swelling around his eyes for 1 week, now involving his legs and scrotum. Blood pressure is 98/60 mm Hg. Urinalysis shows 4+ protein without hematuria; spot urine protein : creatinine ratio is 5.8 mg/mg. Serum albumin is 1.8 g/dL, cholesterol 380 mg/dL, creatinine 0.3 mg/dL, and C3 normal.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Renal biopsy`, `Oral prednisolone 60 mg/m²/day`, `IV albumin and furosemide only`, `Oral cyclophosphamide`, `Start an ACE inhibitor alone`],
    ans: 1,
    exp: `<p>Nephrotic-range proteinuria (UPCR &gt; 2 mg/mg), hypoalbuminemia (&lt; 2.5–3 g/dL) and edema in a child aged 1–12 years with <b>normal blood pressure, no hematuria, normal renal function and normal complement</b> is typical of <b>idiopathic nephrotic syndrome (minimal change disease)</b>. Start <b>prednisolone 60 mg/m²/day (max 60 mg) for 4–6 weeks</b>, then <b>40 mg/m² on alternate days for 4–6 weeks</b> (KDIGO 2021 / IPNA). <b>Biopsy is not needed</b> before steroids in typical cases; it is indicated for age &lt; 1 year or &gt; 12 years, persistent hypertension, gross hematuria, low C3, renal failure, or steroid resistance.</p>`,
    app: `Typical age + normal BP, C3, creatinine and no hematuria → treat as minimal change with steroids; atypical features → biopsy.`,
    hy: [
      `Complications: infections (SBP — pneumococcus), thrombosis (renal vein), hypovolemia, hyperlipidemia.`,
      `Screen for latent TB and treat infections before steroids in endemic areas.`,
      `~80–90% of children are steroid-sensitive.`
    ],
    obj: `Typical childhood nephrotic syndrome is treated with prednisolone without biopsy.`,
    ref: `KDIGO 2021 Glomerular Diseases guideline; IPNA 2023 Clinical Practice Recommendations for steroid-sensitive nephrotic syndrome; Nelson 21e, Part XXII — Nephrotic Syndrome; Ghai, Ch 16`
  },
  {
    exam: 'PG', topic: 'Steroid-resistant nephrotic syndrome',
    stem: `<p>According to the IPNA 2020 recommendations, steroid-resistant nephrotic syndrome is defined as the lack of complete remission after how long of standard-dose daily prednisolone?</p>`,
    opts: [`2 weeks`, `4 weeks`, `8 weeks`, `12 weeks`],
    ans: 1,
    exp: `<p>The <b>International Pediatric Nephrology Association (IPNA, 2020)</b> defines <b>steroid resistance</b> as <b>lack of complete remission within 4 weeks</b> of daily prednisone/prednisolone at standard dose (60 mg/m²/day). A <b>confirmation period</b> of 2 weeks follows (continued oral steroids ± 3 IV methylprednisolone pulses); remission in this period is "late response". Older definitions (and older editions of textbooks) used 8 weeks. SRNS warrants <b>kidney biopsy and genetic testing</b>, and treatment with calcineurin inhibitors plus RAAS blockade.</p>`,
    app: `Learn the current definitions: remission (UPCR ≤ 0.2 or dipstick negative/trace for 3 days), relapse, frequent relapses, steroid dependence and resistance.`,
    hy: [
      `Complete remission: UPCR ≤ 0.2 mg/mg (≤ 200 mg/g) or dipstick negative/trace on 3 consecutive days.`,
      `Frequent relapses: ≥ 2 relapses in the first 6 months or ≥ 3 (IPNA)/≥ 4 in any 12 months.`,
      `Steroid dependence: 2 consecutive relapses during steroid therapy or within 15 days of stopping.`
    ],
    obj: `IPNA 2020 defines steroid resistance as no complete remission after 4 weeks of standard-dose prednisolone.`,
    ref: `IPNA Clinical Practice Recommendations for the Diagnosis and Management of Children with SRNS (Pediatr Nephrol 2020)`
  },
  {
    exam: 'USMLE', topic: 'Post-streptococcal glomerulonephritis',
    stem: `<p>A 7-year-old boy has had cola-colored urine and puffy eyelids for 2 days. Three weeks ago he had impetigo on his legs. Blood pressure is 138/92 mm Hg. Urinalysis shows RBC casts and 1+ protein. Serum creatinine is mildly elevated, C3 is low and C4 is normal. ASO titer is normal, but anti-DNase B is elevated.</p><p>What is the most appropriate management?</p>`,
    opts: [`High-dose prednisolone`, `Renal biopsy`, `Salt and fluid restriction with a loop diuretic, and monitoring`, `Plasmapheresis`, `Cyclophosphamide`],
    ans: 2,
    exp: `<p><b>Post-streptococcal glomerulonephritis</b> follows streptococcal pharyngitis (1–2 weeks) or <b>skin infection (3–6 weeks)</b> and presents with <b>nephritic syndrome</b>: hematuria with RBC casts, edema, <b>hypertension</b> and variable azotemia, with <b>low C3 and normal C4</b>. After skin infection, <b>anti-DNase B</b> is more sensitive than ASO. Management is <b>supportive</b>: sodium and fluid restriction, <b>loop diuretics</b> for edema and hypertension (add vasodilators if needed), and antibiotics only for persisting streptococcal infection. C3 normalizes within <b>6–8 weeks</b>; persistent low C3 should prompt biopsy (e.g., C3 glomerulopathy, MPGN, lupus).</p>`,
    app: `Nephritic + recent strep + low C3 normalizing by 8 weeks = PSGN → supportive. Hypertensive encephalopathy is the main acute danger.`,
    hy: [
      `Microscopic hematuria can persist up to 1–2 years.`,
      `IgA nephropathy: hematuria 1–2 days after URI with normal C3.`,
      `Low C3 + low C4 → lupus nephritis, MPGN type 1.`
    ],
    obj: `PSGN is managed supportively with salt/fluid restriction and diuretics; C3 normalizes by 6–8 weeks.`,
    ref: `Nelson 21e, Part XXII — Acute Poststreptococcal Glomerulonephritis; Ghai Essential Pediatrics, Ch 16`
  },
  {
    exam: 'USMLE', topic: 'Hemolytic uremic syndrome',
    stem: `<p>A 3-year-old girl had bloody diarrhea after a family barbecue 7 days ago. The diarrhea has improved, but she is now pale, lethargic and has passed little urine in 24 hours. Hemoglobin is 7.2 g/dL with schistocytes on the smear, platelets 42,000/µL, LDH elevated, creatinine 2.8 mg/dL. Coagulation studies are normal and DAT is negative.</p><p>Which is the most appropriate management?</p>`,
    opts: [`IV ciprofloxacin`, `Loperamide to reduce stool losses`, `Supportive care with careful fluid and electrolyte management, transfusion as needed and dialysis if indicated`, `Platelet transfusion to keep platelets above 100,000/µL`, `High-dose IV methylprednisolone`],
    ans: 2,
    exp: `<p>The triad of <b>microangiopathic hemolytic anemia (schistocytes), thrombocytopenia and acute kidney injury</b> after bloody diarrhea is <b>STEC-HUS</b>, usually <b>E. coli O157:H7</b> producing Shiga toxin. It is the most common cause of AKI in young children. Treatment is <b>supportive</b>: fluid and electrolyte management, RBC transfusion for severe anemia, antihypertensives and <b>dialysis</b> when needed. <b>Antibiotics and antimotility agents should be avoided</b> during STEC diarrhea (may increase toxin release and HUS risk). Platelet transfusion is avoided unless bleeding or for procedures. Eculizumab is used for atypical (complement-mediated) HUS.</p>`,
    app: `MAHA + low platelets + AKI after bloody diarrhea = STEC-HUS → supportive; no antibiotics/antimotility.`,
    hy: [
      `Normal PT/aPTT distinguishes HUS from DIC.`,
      `Atypical HUS: no diarrhea, complement dysregulation (factor H), relapsing — eculizumab.`,
      `S. pneumoniae–associated HUS: positive DAT/T-antigen exposure; avoid plasma.`
    ],
    obj: `STEC-HUS is managed supportively; avoid antibiotics and antimotility drugs.`,
    ref: `Nelson 21e, Part XXII — Hemolytic-Uremic Syndrome; Ghai Essential Pediatrics, Ch 16`
  },
  {
    exam: 'USMLE', topic: 'First febrile UTI — imaging',
    stem: `<p>An 8-month-old girl had fever of 39.5°C and irritability. A catheter urine sample showed pyuria and grew &gt; 50,000 CFU/mL of <i>E. coli</i>. She improved within 48 hours on oral cefixime. This is her first UTI and she has no other medical problems.</p><p>Which imaging study is recommended now?</p>`,
    opts: [`Voiding cystourethrogram (VCUG)`, `Renal and bladder ultrasonography`, `DMSA scan`, `CT abdomen`, `No imaging is required`],
    ans: 1,
    exp: `<p>The AAP guideline (2011, reaffirmed 2016) for febrile UTI in children 2–24 months recommends <b>renal and bladder ultrasonography (RBUS)</b> after the first febrile UTI. <b>VCUG is not routinely recommended after a first febrile UTI</b>; it is indicated if the RBUS shows hydronephrosis, scarring or other findings suggesting high-grade vesicoureteral reflux or obstructive uropathy, or after a <b>recurrent febrile UTI</b>. Oral antibiotics are as effective as IV in well-appearing infants. Diagnosis requires both pyuria and ≥ 50,000 CFU/mL of a single uropathogen from a catheter/SPA specimen.</p>`,
    app: `First febrile UTI (2–24 mo) → RBUS; VCUG only if RBUS abnormal or recurrent febrile UTI.`,
    hy: [
      `Bag specimens are acceptable only to rule out UTI (negative result), not to diagnose it.`,
      `Treat for 7–14 days.`,
      `Continuous antibiotic prophylaxis is not routinely recommended for VUR grades I–IV after a single UTI.`
    ],
    obj: `After a first febrile UTI in infants, renal-bladder ultrasound is recommended; VCUG is reserved for abnormal ultrasound or recurrence.`,
    ref: `AAP Clinical Practice Guideline: Urinary Tract Infection (2011, reaffirmed 2016); Nelson 21e, Part XXIII — Urinary Tract Infections`
  },
  {
    exam: 'PG', topic: 'Posterior urethral valves',
    stem: `<p>A male newborn has antenatally detected bilateral hydronephrosis with a thick-walled distended bladder and oligohydramnios. He has a palpable bladder and a poor urinary stream after birth. Which investigation confirms the most likely diagnosis?</p>`,
    opts: [`DMSA scan`, `Micturating (voiding) cystourethrogram`, `IV urogram`, `Renal biopsy`],
    ans: 1,
    exp: `<p><b>Posterior urethral valves</b> are the <b>most common cause of lower urinary tract obstruction in male infants</b>. Antenatal clues: bilateral hydroureteronephrosis, a distended thick-walled bladder ("keyhole sign") and oligohydramnios (→ pulmonary hypoplasia). Diagnosis: <b>voiding cystourethrogram</b> showing a dilated, elongated posterior urethra. Initial management: bladder catheterization, then <b>endoscopic valve ablation</b>. Long-term risk of CKD and bladder dysfunction.</p>`,
    app: `Male + bilateral hydronephrosis + thick bladder → PUV → VCUG.`,
    hy: [
      `PUJ obstruction: most common cause of antenatal hydronephrosis (usually unilateral).`,
      `Prune belly syndrome: deficient abdominal muscles, urinary tract dilation, cryptorchidism.`,
      `Potter sequence: oligohydramnios → pulmonary hypoplasia, limb deformities, flat facies.`
    ],
    obj: `Posterior urethral valves are diagnosed by VCUG and are the commonest cause of urinary obstruction in male infants.`,
    ref: `Ghai Essential Pediatrics, Ch 16; Nelson 21e, Part XXIII — Obstruction of the Urinary Tract`
  },
  {
    exam: 'USMLE', topic: 'IgA nephropathy',
    stem: `<p>A 12-year-old boy notices red urine the same day he develops a sore throat and fever. He has had two similar episodes over the past year, each resolving in a few days. Blood pressure is normal. Urinalysis between episodes shows microscopic hematuria. Serum C3 and C4 are normal.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Post-streptococcal glomerulonephritis`, `IgA nephropathy`, `Membranous nephropathy`, `Minimal change disease`, `Alport syndrome`],
    ans: 1,
    exp: `<p><b>IgA nephropathy</b> — the most common glomerulonephritis worldwide — classically presents with <b>episodes of macroscopic hematuria within 1–2 days of an upper respiratory infection</b> ("synpharyngitic"), with persistent microscopic hematuria between episodes and <b>normal complement</b>. Biopsy shows mesangial IgA deposits. Prognosis depends on proteinuria, hypertension and renal function; treat with RAAS blockade for proteinuria.</p><p><b>PSGN</b> follows infection by <b>1–3 weeks</b> and has <b>low C3</b>. <b>Alport syndrome</b> has hematuria with hearing loss and eye findings.</p>`,
    app: `Time between infection and hematuria: 1–2 days → IgA nephropathy; 1–3 weeks → PSGN.`,
    hy: [
      `IgA vasculitis (HSP) nephritis is histologically similar to IgA nephropathy.`,
      `Gross hematuria episodes themselves carry a relatively good prognosis.`,
      `Poor prognostic factors: persistent proteinuria &gt; 1 g/day, hypertension, reduced GFR.`
    ],
    obj: `IgA nephropathy causes recurrent gross hematuria 1–2 days after URI with normal complement.`,
    ref: `Nelson 21e, Part XXII — IgA Nephropathy (Berger Disease); Ghai Essential Pediatrics, Ch 16`
  },
  {
    exam: 'PG', topic: 'Alport syndrome',
    stem: `<p>A 10-year-old boy has persistent microscopic hematuria and progressive proteinuria. Audiometry shows bilateral high-frequency sensorineural hearing loss and eye examination reveals anterior lenticonus. His maternal uncle required dialysis at age 25. Mutation in which gene is most likely?</p>`,
    opts: [`COL4A5`, `PKD1`, `NPHS1`, `WT1`],
    ans: 0,
    exp: `<p><b>Alport syndrome</b> is a hereditary type IV collagen disorder affecting glomerular basement membrane, cochlea and lens. About 80% are <b>X-linked (COL4A5)</b>; autosomal forms involve COL4A3/COL4A4. Features: persistent hematuria progressing to proteinuria and <b>CKD</b> (males), <b>bilateral sensorineural hearing loss</b>, <b>anterior lenticonus</b> and retinal flecks. Electron microscopy shows thinning, thickening and splitting ("basket-weave") of the GBM. ACE inhibitors slow progression.</p>`,
    app: `Hematuria + hearing loss + eye findings + family history of renal failure in males → Alport (COL4A5).`,
    hy: [
      `Thin basement membrane disease: benign familial hematuria (heterozygous COL4A3/4).`,
      `After transplant, anti-GBM disease can develop against the "new" collagen.`,
      `NPHS1 → congenital nephrotic syndrome (Finnish type, nephrin).`
    ],
    obj: `X-linked Alport syndrome (COL4A5) causes hematuria, sensorineural deafness, anterior lenticonus and progressive CKD.`,
    ref: `Ghai Essential Pediatrics, Ch 16; Nelson 21e, Part XXII — Alport Syndrome`
  },
  {
    exam: 'USMLE', topic: 'Pediatric hypertension — AAP 2017',
    stem: `<p>A 14-year-old boy with obesity has blood pressures of 136/84, 134/82 and 138/86 mm Hg measured by auscultation on three separate visits over 2 months.</p><p>According to the 2017 AAP guideline, how is his blood pressure classified?</p>`,
    opts: [`Normal`, `Elevated blood pressure`, `Stage 1 hypertension`, `Stage 2 hypertension`, `White-coat hypertension`],
    ans: 2,
    exp: `<p>For adolescents <b>≥ 13 years</b>, the AAP 2017 guideline uses adult-aligned thresholds: <b>normal &lt; 120/&lt; 80</b>; <b>elevated 120–129/&lt; 80</b>; <b>stage 1 hypertension 130–139/80–89</b>; <b>stage 2 ≥ 140/90</b>. His readings (134–138/82–86) on <b>three separate occasions</b> are <b>stage 1 hypertension</b>. For children &lt; 13 years, percentiles are used (stage 1: ≥ 95th percentile to &lt; 95th + 12 mm Hg). Next steps: ambulatory BP monitoring to confirm, evaluation for causes and target-organ damage (echo), lifestyle modification, and medication if persistent.</p>`,
    app: `Age ≥ 13 → use fixed adult cut-offs; &lt; 13 → percentiles. Require repeated readings before diagnosing.`,
    hy: [
      `Most common cause of hypertension in young children: renal parenchymal disease; in adolescents: primary hypertension (obesity).`,
      `Measure BP annually from age 3 (every visit if risk factors).`,
      `First-line drugs: ACE inhibitor/ARB, long-acting CCB, thiazide.`
    ],
    obj: `For adolescents ≥ 13 years, BP 130–139/80–89 mm Hg on repeated measurement is stage 1 hypertension (AAP 2017).`,
    ref: `AAP Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents (2017); Nelson 21e, Part XIX — Systemic Hypertension`
  },
  {
    exam: 'PG', topic: 'Distal renal tubular acidosis',
    stem: `<p>A 2-year-old child with failure to thrive has a normal anion gap metabolic acidosis, hypokalemia, urine pH of 7.0 despite acidosis, and nephrocalcinosis on ultrasound. What is the most likely diagnosis?</p>`,
    opts: [`Proximal (type 2) RTA`, `Distal (type 1) RTA`, `Type 4 RTA`, `Bartter syndrome`],
    ans: 1,
    exp: `<p><b>Distal (type 1) RTA</b> is a failure of α-intercalated cells to secrete H⁺, so the urine <b>cannot be acidified below pH 5.5</b> despite systemic acidosis. Features: <b>normal anion gap metabolic acidosis</b>, <b>hypokalemia</b>, hypercalciuria with <b>nephrocalcinosis/stones</b>, rickets and failure to thrive. Urine anion gap is positive. Some forms are associated with sensorineural deafness. Treatment: alkali (citrate) therapy.</p><p><b>Proximal RTA</b>: bicarbonate wasting, urine can be acidified (pH &lt; 5.5) once serum HCO₃ falls; often part of Fanconi syndrome. <b>Type 4</b>: hyperkalemia (hypoaldosteronism). <b>Bartter</b>: metabolic alkalosis.</p>`,
    app: `NAGMA + urine pH &gt; 5.5 + nephrocalcinosis + low K → distal RTA.`,
    hy: [
      `Proximal RTA: Fanconi syndrome (glycosuria, phosphaturia, aminoaciduria), cystinosis.`,
      `Type 4 RTA: hyperkalemia; CAH, obstructive uropathy.`,
      `Distal RTA needs relatively small alkali doses; proximal needs large doses.`
    ],
    obj: `Distal RTA presents with NAGMA, hypokalemia, inability to acidify urine and nephrocalcinosis.`,
    ref: `Ghai Essential Pediatrics, Ch 16; Nelson 21e, Part XXII — Renal Tubular Acidosis`
  }
]);
