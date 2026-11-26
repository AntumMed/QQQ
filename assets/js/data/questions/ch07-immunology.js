/* Chapter 7 — Diseases of Immune System (original questions) */
PMM.addQuestions(7, [
  {
    exam: 'USMLE', topic: 'X-linked agammaglobulinemia',
    stem: `<p>A 2-year-old boy has had pneumococcal pneumonia twice, recurrent otitis media and one episode of <i>Haemophilus influenzae</i> sinusitis since age 8 months. He has had no problems with viral infections or thrush. Examination shows very small tonsils and no palpable lymph nodes. His maternal uncle died of meningitis in childhood. Serum IgG, IgA and IgM are all markedly reduced.</p><p>Which additional finding is most likely?</p>`,
    opts: [`Absent CD19+ B cells in peripheral blood`, `Absent thymic shadow on chest radiograph`, `Abnormal dihydrorhodamine test`, `Low CD4+ T-cell count with normal B cells`, `Thrombocytopenia with small platelets`],
    ans: 0,
    exp: `<p>Recurrent infections with <b>encapsulated bacteria starting after 6 months</b> (when maternal IgG wanes), absent tonsils and lymph nodes, very low immunoglobulins and an affected maternal male relative indicate <b>X-linked (Bruton) agammaglobulinemia</b>. A mutation in <b>Bruton tyrosine kinase (BTK)</b> blocks pre-B to B-cell maturation, so <b>circulating B cells (CD19/CD20) are absent</b>. T-cell function is normal (no unusual viral or fungal infections). Treatment: lifelong immunoglobulin replacement; avoid live vaccines (especially oral polio).</p>`,
    app: `Pattern recognition: bacterial (encapsulated) → antibody defect; viral/fungal/opportunistic → T-cell defect; catalase-positive and fungi → phagocyte defect; Neisseria → terminal complement.`,
    hy: [
      `Onset after 6 months is typical of antibody defects (maternal IgG protection).`,
      `Enteroviral meningoencephalitis and Giardia are characteristic in XLA.`,
      `CVID: B cells present but fail to make antibodies; later onset.`
    ],
    obj: `XLA (BTK mutation) presents after 6 months with encapsulated bacterial infections and absent B cells.`,
    ref: `Nelson 21e, Part XIII — Primary Defects of Antibody Production; Ghai Essential Pediatrics, Ch 9`
  },
  {
    exam: 'USMLE', topic: 'Chronic granulomatous disease',
    stem: `<p>A 5-year-old boy has had a <i>Staphylococcus aureus</i> liver abscess, recurrent suppurative cervical lymphadenitis and <i>Aspergillus</i> pneumonia. A <i>Serratia marcescens</i> osteomyelitis was treated last year. Immunoglobulin levels and lymphocyte subsets are normal.</p><p>Which test is most likely to confirm the diagnosis?</p>`,
    opts: [`Flow cytometry for CD18`, `Dihydrorhodamine 123 (DHR) flow cytometry`, `CH50 assay`, `Sweat chloride test`, `HIV PCR`],
    ans: 1,
    exp: `<p>Recurrent infections with <b>catalase-positive organisms</b> (S. aureus, Serratia, Burkholderia cepacia, Nocardia) and <b>Aspergillus</b>, with abscesses and granulomas, indicate <b>chronic granulomatous disease (CGD)</b> — defective <b>NADPH oxidase</b> so phagocytes cannot generate a respiratory burst. Most cases are X-linked (CYBB). The test of choice is the <b>DHR flow cytometry assay</b> (abnormal oxidation); the older test was nitroblue tetrazolium (NBT), which stays colorless in CGD.</p><p>Prophylaxis: TMP-SMX, itraconazole and interferon-γ; HSCT is curative.</p>`,
    app: `Catalase-positive bacteria + fungi + abscesses = CGD → DHR test.`,
    hy: [
      `Catalase-positive organisms destroy their own H₂O₂, leaving CGD phagocytes without an oxidant source.`,
      `CD18 (LAD-1): delayed cord separation, no pus.`,
      `Chédiak–Higashi: partial albinism, giant granules, neuropathy (LYST).`
    ],
    obj: `CGD (NADPH oxidase defect) presents with catalase-positive bacterial and fungal infections and is diagnosed by DHR testing.`,
    ref: `Nelson 21e, Part XIII — Disorders of Phagocyte Function; Ghai Essential Pediatrics, Ch 9`
  },
  {
    exam: 'PG', topic: 'DiGeorge syndrome',
    stem: `<p>A newborn with hypocalcemic seizures on day 3 of life has a cardiac lesion detected on echocardiography and an absent thymic shadow on chest X-ray. Which cardiac lesion is most characteristic of this syndrome?</p>`,
    opts: [`Coarctation of the aorta`, `Atrioventricular septal defect`, `Truncus arteriosus`, `Supravalvular aortic stenosis`],
    ans: 2,
    exp: `<p>Neonatal <b>hypocalcemia</b> (parathyroid hypoplasia), <b>absent thymus</b> (T-cell deficiency) and a <b>conotruncal heart defect</b> indicate <b>22q11.2 deletion (DiGeorge/velocardiofacial) syndrome</b>, caused by abnormal development of the third and fourth pharyngeal pouches. Characteristic cardiac lesions: <b>interrupted aortic arch type B, truncus arteriosus</b>, tetralogy of Fallot and right aortic arch.</p><p>"CATCH-22": Cardiac defects, Abnormal facies, Thymic hypoplasia, Cleft palate, Hypocalcemia.</p>`,
    app: `Hypocalcemia + absent thymus + conotruncal defect = 22q11.2 deletion → confirm with FISH/microarray.`,
    hy: [
      `Complete DiGeorge (athymic) needs thymus transplantation.`,
      `Use irradiated, CMV-negative blood products until T-cell function is known.`,
      `Psychiatric illness (schizophrenia) is more common in adolescents/adults with 22q11.2 deletion.`
    ],
    obj: `22q11.2 deletion syndrome features hypocalcemia, thymic hypoplasia and conotruncal defects such as truncus arteriosus.`,
    ref: `Ghai Essential Pediatrics, Ch 9 & 22; Nelson 21e, Part XIII — Primary Defects of Cellular Immunity`
  },
  {
    exam: 'USMLE', topic: 'Severe combined immunodeficiency',
    stem: `<p>A 5-month-old boy has failure to thrive, chronic diarrhea and persistent oral thrush. He is admitted with hypoxemia and diffuse interstitial infiltrates; bronchoalveolar lavage shows <i>Pneumocystis jirovecii</i>. Absolute lymphocyte count is 600/µL. Chest radiograph shows no thymic shadow. HIV PCR is negative. He received the rotavirus vaccine at 2 and 4 months and has had diarrhea since.</p><p>What is the definitive treatment for this condition?</p>`,
    opts: [`Lifelong IV immunoglobulin`, `Thymus transplantation`, `Hematopoietic stem cell transplantation`, `Interferon-γ therapy`, `Prophylactic TMP-SMX alone`],
    ans: 2,
    exp: `<p>Early-onset FTT, chronic diarrhea (here also vaccine-strain rotavirus), thrush and <b>Pneumocystis pneumonia</b> with <b>lymphopenia</b> and an <b>absent thymic shadow</b> indicate <b>severe combined immunodeficiency (SCID)</b>. The most common form is X-linked (IL2RG, common γ chain); adenosine deaminase deficiency is a common autosomal recessive form. <b>Hematopoietic stem cell transplantation</b> — ideally before 3.5 months and before infections — is curative. Gene therapy and enzyme replacement (PEG-ADA) are options for ADA-SCID.</p><p>Interim care: IVIG, TMP-SMX prophylaxis, antifungals, avoid all <b>live vaccines</b>, and use irradiated, CMV-negative blood.</p>`,
    app: `Opportunistic infections in infancy + lymphopenia → SCID → HSCT.`,
    hy: [
      `Newborn screening by TREC (T-cell receptor excision circles) identifies SCID before infections.`,
      `Lymphopenia in an infant (&lt; 3000/µL) is a red flag.`,
      `Live vaccines (rotavirus, BCG, OPV, MMR, varicella) are contraindicated.`
    ],
    obj: `SCID presents with opportunistic infections, FTT and lymphopenia; HSCT is the definitive treatment.`,
    ref: `Nelson 21e, Part XIII — Immunodeficiencies Affecting Cellular and Humoral Immunity; Ghai Essential Pediatrics, Ch 9`
  },
  {
    exam: 'PG', topic: 'Wiskott–Aldrich syndrome',
    stem: `<p>A 1-year-old boy has eczema, recurrent otitis media and bloody diarrhea. Platelet count is 35,000/µL with a low mean platelet volume. Which is the most likely diagnosis?</p>`,
    opts: [`Immune thrombocytopenic purpura`, `Wiskott–Aldrich syndrome`, `Bernard–Soulier syndrome`, `Hyper-IgE (Job) syndrome`],
    ans: 1,
    exp: `<p><b>Wiskott–Aldrich syndrome</b> is an X-linked disorder (WAS gene) with the triad <b>eczema, thrombocytopenia with small platelets, and recurrent infections</b> (especially encapsulated bacteria). Typical immunoglobulins: low IgM, normal IgG, high IgA and IgE. Risks: autoimmunity and lymphoma. HSCT is curative.</p><p>ITP has normal or large platelets. Bernard–Soulier has giant platelets. Hyper-IgE syndrome has eczema-like dermatitis with "cold" staphylococcal abscesses and retained primary teeth but normal platelets.</p>`,
    app: `Eczema + small platelets + infections in a boy = WAS ("WATER": Wiskott–Aldrich, Thrombocytopenia, Eczema, Recurrent infections).`,
    hy: [
      `Small platelets (low MPV) are a key clue.`,
      `Bleeding is a common presenting problem (petechiae, bloody diarrhea).`,
      `Splenectomy raises platelet count but increases infection risk.`
    ],
    obj: `Wiskott–Aldrich syndrome: eczema, thrombocytopenia with small platelets and recurrent infections in a boy.`,
    ref: `Ghai Essential Pediatrics, Ch 9; Nelson 21e, Part XIII — Immunodeficiencies Affecting Cellular and Humoral Immunity`
  },
  {
    exam: 'USMLE', topic: 'Leukocyte adhesion deficiency',
    stem: `<p>A 5-week-old infant is evaluated because the umbilical cord has not separated. The umbilical stump is red and indurated, but there is no pus. White cell count is 48,000/µL with 80% neutrophils. Blood cultures are negative.</p><p>Which defect is most likely?</p>`,
    opts: [`Deficiency of NADPH oxidase`, `Absence of the CD18 β2-integrin subunit`, `Mutation in the LYST gene`, `Deficiency of complement C5–C9`, `Absence of the thymus`],
    ans: 1,
    exp: `<p><b>Delayed umbilical cord separation (&gt; 3 weeks)</b>, <b>omphalitis without pus</b> and marked <b>neutrophilia</b> are classic for <b>leukocyte adhesion deficiency type 1</b>. Absence of the <b>CD18</b> β2-integrin subunit (LFA-1) prevents neutrophil adhesion and migration out of vessels, so neutrophils stay in the blood (leukocytosis) and cannot form pus. Patients have severe periodontitis and poor wound healing; HSCT is curative.</p>`,
    app: `"No pus, lots of neutrophils, cord won't fall off" = LAD-1 (CD18).`,
    hy: [
      `Normal cord separation: about 7–15 days.`,
      `Terminal complement (C5–C9) deficiency → recurrent Neisseria infections.`,
      `LYST → Chédiak–Higashi (giant granules, albinism).`
    ],
    obj: `LAD-1 (CD18 deficiency) presents with delayed cord separation, omphalitis without pus and neutrophilia.`,
    ref: `Nelson 21e, Part XIII — Leukocyte Adhesion Deficiency; Ghai Essential Pediatrics, Ch 9`
  },
  {
    exam: 'Both', topic: 'Kawasaki disease',
    stem: `<p>A 3-year-old boy has had fever above 39°C for 6 days despite antipyretics. He has bilateral non-exudative conjunctival injection, cracked red lips, a "strawberry" tongue, a polymorphous truncal rash, and edema of the hands and feet. A single 2-cm cervical lymph node is palpable. ESR is 70 mm/h, CRP 12 mg/dL, platelets 480,000/µL.</p><p>Which is the most appropriate treatment?</p>`,
    opts: [`Oral amoxicillin`, `High-dose oral prednisolone alone`, `IV ceftriaxone and vancomycin`, `Supportive care and repeat assessment in 48 hours`, `IV immunoglobulin 2 g/kg with aspirin`],
    ans: 4,
    exp: `<p>Fever ≥ 5 days with ≥ 4 of 5 principal criteria (conjunctivitis, oral mucosal changes, rash, extremity changes, cervical lymphadenopathy ≥ 1.5 cm) defines <b>Kawasaki disease</b>. Treatment is a <b>single infusion of IVIG 2 g/kg over 10–12 hours</b>, ideally within <b>10 days of fever onset</b>, together with <b>aspirin</b> (moderate or high dose until afebrile, then low dose 3–5 mg/kg/day until echocardiography is normal at 6–8 weeks). IVIG lowers coronary artery aneurysm risk from ~25% to about 4%.</p><p>The <b>AHA 2024 scientific statement</b> defines high-risk patients (age ≤ 6 months or coronary z-score ≥ 2.5 at diagnosis) who may benefit from <b>adjunctive corticosteroids or infliximab</b> with initial IVIG, and recommends follow-up echocardiography at about 1 week.</p>`,
    app: `Count the criteria and days of fever. If KD is diagnosed, give IVIG + aspirin and obtain an echocardiogram.`,
    hy: [
      `Incomplete KD: fever ≥ 5 days with 2–3 criteria + supportive labs/echo — still treat.`,
      `IVIG resistance: persistent fever ≥ 36 h after IVIG → second IVIG, steroids or infliximab.`,
      `Aspirin + influenza/varicella → Reye syndrome risk; give inactivated influenza vaccine; delay live vaccines 11 months after IVIG.`,
      `Thrombocytosis typically appears in the second week.`
    ],
    obj: `Kawasaki disease is treated with IVIG 2 g/kg and aspirin, with adjunctive steroids or infliximab considered in high-risk patients (AHA 2024).`,
    ref: `AHA Scientific Statement: Update on Diagnosis and Management of Kawasaki Disease (Circulation 2024); Nelson 21e, Part XV — Kawasaki Disease; Ghai, Ch 21`
  },
  {
    exam: 'PG', topic: 'Oligoarticular JIA',
    stem: `<p>A 3-year-old girl has had painless swelling of the right knee for 2 months. She walks with a slight limp in the morning. ANA is positive; rheumatoid factor is negative. Which complication must be specifically screened for at regular intervals?</p>`,
    opts: [`Macrophage activation syndrome`, `Chronic anterior uveitis`, `Aortic regurgitation`, `Amyloidosis of the kidney`],
    ans: 1,
    exp: `<p><b>Oligoarticular JIA</b> (≤ 4 joints in the first 6 months), the most common JIA subtype, typically affects young girls with large-joint (knee) involvement. <b>ANA-positive</b> patients have the highest risk of <b>chronic, asymptomatic anterior uveitis</b> (iridocyclitis), which can cause band keratopathy, cataracts, glaucoma and blindness. Regular <b>slit-lamp screening every 3 months</b> is required in high-risk patients.</p><p><b>Macrophage activation syndrome</b> is the life-threatening complication of <b>systemic-onset JIA</b> (quotidian fever, evanescent salmon rash, serositis, hepatosplenomegaly).</p>`,
    app: `Young girl + ANA+ + oligoarthritis → think "eyes"; systemic JIA → think "MAS".`,
    hy: [
      `JIA: arthritis onset &lt; 16 years lasting ≥ 6 weeks.`,
      `Treatment: NSAIDs, intra-articular corticosteroids, methotrexate; biologics for refractory disease.`,
      `MAS: falling ESR, falling platelets, high ferritin, high triglycerides, low fibrinogen.`
    ],
    obj: `ANA-positive oligoarticular JIA requires regular slit-lamp screening for asymptomatic anterior uveitis.`,
    ref: `Nelson 21e, Part XV — Juvenile Idiopathic Arthritis; Ghai Essential Pediatrics, Ch 21`
  },
  {
    exam: 'USMLE', topic: 'IgA vasculitis (HSP)',
    stem: `<p>A 6-year-old boy has a palpable purpuric rash on his buttocks and legs, knee and ankle pain, and colicky abdominal pain that began 1 week after an upper respiratory infection. Platelet count and coagulation studies are normal. Urinalysis shows microscopic hematuria without proteinuria. Blood pressure is normal.</p><p>Which gastrointestinal complication is most important to watch for?</p>`,
    opts: [`Toxic megacolon`, `Ileo-ileal intussusception`, `Acute pancreatitis`, `Hirschsprung-associated enterocolitis`, `Gastric outlet obstruction`],
    ans: 1,
    exp: `<p><b>IgA vasculitis (Henoch–Schönlein purpura)</b> — the most common childhood vasculitis — presents with <b>palpable purpura with normal platelets</b>, arthritis/arthralgia, abdominal pain and renal involvement (IgA nephritis). Bowel wall edema and hemorrhage can act as a lead point for <b>intussusception</b>, which in HSP is typically <b>ileo-ileal</b> (so it may be missed on enema; ultrasound is preferred).</p><p>Management is supportive (hydration, NSAIDs if no renal disease); corticosteroids are used for severe abdominal pain. Monitor urinalysis and BP for 6–12 months for nephritis.</p>`,
    app: `HSP + worsening abdominal pain → ultrasound for intussusception (ileo-ileal).`,
    hy: [
      `Palpable purpura + normal platelets in a child = HSP until proven otherwise.`,
      `Long-term prognosis depends on renal involvement.`,
      `Skin biopsy: leukocytoclastic vasculitis with IgA deposits.`
    ],
    obj: `HSP can cause ileo-ileal intussusception and requires renal follow-up.`,
    ref: `Nelson 21e, Part XV — IgA Vasculitis (Henoch–Schönlein Purpura); Ghai Essential Pediatrics, Ch 21`
  },
  {
    exam: 'PG', topic: 'Selective IgA deficiency',
    stem: `<p>A child with recurrent sinopulmonary infections and giardiasis develops anaphylaxis during his first blood transfusion. What is the most likely underlying immunodeficiency?</p>`,
    opts: [`X-linked agammaglobulinemia`, `Selective IgA deficiency`, `Common variable immunodeficiency`, `Hyper-IgM syndrome`],
    ans: 1,
    exp: `<p><b>Selective IgA deficiency</b> is the <b>most common primary immunodeficiency</b>. Most patients are asymptomatic; some have recurrent sinopulmonary and GI infections (Giardia), atopy, celiac disease and autoimmunity. Patients may form <b>anti-IgA antibodies</b>, causing <b>anaphylaxis to blood products</b> containing IgA — use washed RBCs or products from IgA-deficient donors.</p><p>Note for celiac testing: tTG-IgA is falsely negative in IgA deficiency — measure total IgA or use IgG-based tests.</p>`,
    app: `"Transfusion anaphylaxis + infections" → IgA deficiency.`,
    hy: [
      `IVIG is not routinely used (contains IgA traces; IgG levels normal).`,
      `Associated with celiac disease, SLE, JIA, thyroiditis.`,
      `Serum IgA &lt; 7 mg/dL with normal IgG/IgM after age 4 years.`
    ],
    obj: `Selective IgA deficiency is the most common primary immunodeficiency and can cause transfusion anaphylaxis.`,
    ref: `Ghai Essential Pediatrics, Ch 9; Nelson 21e, Part XIII — Primary Defects of Antibody Production`
  }
]);
