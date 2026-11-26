/* Chapter 15 — Tumors of Infancy and Childhood (original questions) */
PMM.addQuestions(15, [
  {
    exam: 'USMLE', topic: 'ALL — prognostic factors',
    stem: `<p>Which of the following features at diagnosis of B-cell acute lymphoblastic leukemia indicates a POOR prognosis?</p>`,
    opts: [`Age 4 years`, `White cell count 8,000/µL`, `Hyperdiploidy (&gt; 50 chromosomes)`, `Age 6 months with KMT2A (MLL) rearrangement`, `ETV6-RUNX1 [t(12;21)] fusion`],
    ans: 3,
    exp: `<p><b>Favorable</b> prognostic factors in ALL: age <b>1–10 years</b>, WBC <b>&lt; 50,000/µL</b>, B-cell lineage, <b>hyperdiploidy</b>, <b>t(12;21) ETV6-RUNX1</b>, rapid response to induction and negative minimal residual disease (MRD). <b>Unfavorable</b>: age <b>&lt; 1 year</b> (especially with <b>KMT2A/MLL rearrangement</b>), age &gt; 10 years, WBC ≥ 50,000/µL, hypodiploidy, t(9;22) BCR-ABL (Ph+), Ph-like ALL, T-cell with high WBC, CNS involvement and positive MRD at end of induction.</p>`,
    app: `Learn ALL prognosis as two lists. MRD after induction is now the most powerful single predictor.`,
    hy: [
      `ALL is the most common childhood cancer; peak age 2–5 years.`,
      `Overall cure rate ~90% in high-income countries.`,
      `Down syndrome increases risk of both ALL and AML (AML-M7 in &lt; 4 years).`
    ],
    obj: `Infant ALL with KMT2A rearrangement carries a poor prognosis; age 1–10, low WBC, hyperdiploidy and t(12;21) are favorable.`,
    ref: `Nelson 21e, Part XXI — The Leukemias; Ghai Essential Pediatrics, Ch 20`
  },
  {
    exam: 'USMLE', topic: 'Tumor lysis syndrome',
    stem: `<p>A 9-year-old boy with newly diagnosed T-cell ALL, a mediastinal mass and a white cell count of 210,000/µL begins induction chemotherapy. Twenty-four hours later his urine output falls.</p><p>Which pattern of laboratory abnormalities is most likely?</p>`,
    opts: [`Hypokalemia, hypophosphatemia, hypercalcemia, low uric acid`, `Hyperkalemia, hyperphosphatemia, hypocalcemia, hyperuricemia`, `Hyponatremia, hypokalemia, metabolic alkalosis`, `Hyperkalemia, hypophosphatemia, hypercalcemia`, `Normal electrolytes with isolated hyperbilirubinemia`],
    ans: 1,
    exp: `<p><b>Tumor lysis syndrome</b> follows rapid destruction of tumor cells (high-burden, fast-growing tumors: <b>T-ALL with high WBC, Burkitt lymphoma</b>). Released intracellular contents cause <b>hyperkalemia, hyperphosphatemia, hyperuricemia</b> and secondary <b>hypocalcemia</b> (calcium–phosphate precipitation), leading to AKI and arrhythmias. Prevention: <b>hyperhydration</b> (2–3 L/m²/day), <b>allopurinol</b> or <b>rasburicase</b> (for high risk; contraindicated in G6PD deficiency), close electrolyte monitoring; dialysis if needed. Urinary alkalinization is no longer recommended.</p>`,
    app: `"Everything inside the cell goes up" (K, PO₄, urate); calcium goes down because phosphate binds it.`,
    hy: [
      `Highest-risk tumors: Burkitt lymphoma, T-ALL/lymphoblastic lymphoma, AML with hyperleukocytosis.`,
      `Rasburicase converts uric acid to allantoin — check G6PD first.`,
      `TLS may also occur spontaneously before treatment.`
    ],
    obj: `Tumor lysis syndrome causes hyperkalemia, hyperphosphatemia, hyperuricemia and hypocalcemia.`,
    ref: `Nelson 21e, Part XXI — Oncologic Emergencies; Ghai Essential Pediatrics, Ch 20`
  },
  {
    exam: 'USMLE', topic: 'Neuroblastoma',
    stem: `<p>A 2-year-old boy has a firm, irregular abdominal mass that crosses the midline, weight loss and bilateral periorbital ecchymoses ("raccoon eyes"). He also has rapid, chaotic eye movements and myoclonic jerks. CT shows a calcified suprarenal mass encasing the aorta.</p><p>Which test is most useful in the initial evaluation?</p>`,
    opts: [`Serum α-fetoprotein`, `Urine homovanillic acid (HVA) and vanillylmandelic acid (VMA)`, `Serum β-hCG`, `Urine 5-HIAA`, `Serum lactate dehydrogenase alone`],
    ans: 1,
    exp: `<p><b>Neuroblastoma</b> — the most common extracranial solid tumor of childhood and most common cancer in infancy — arises from neural crest cells (adrenal medulla, sympathetic chain). Clues: <b>irregular mass crossing the midline</b>, <b>calcifications</b>, vessel <b>encasement</b>, <b>periorbital ecchymoses</b> (orbital metastases), "blueberry muffin" skin nodules in infants and <b>opsoclonus–myoclonus–ataxia</b> (paraneoplastic). <b>Urinary catecholamine metabolites (HVA, VMA)</b> are elevated in &gt; 90%. Diagnosis by biopsy; staging includes MIBG scan and bone marrow. <b>MYCN amplification</b> indicates poor prognosis.</p>`,
    app: `Abdominal mass in a young child: crosses midline + calcified + sick child → neuroblastoma; does not cross midline + well child + hematuria/HTN → Wilms.`,
    hy: [
      `Stage MS (4S): infants &lt; 18 months with liver/skin/marrow spread — often spontaneous regression.`,
      `Horner syndrome with a cervical/thoracic mass suggests neuroblastoma.`,
      `Hyperdiploidy is favorable in neuroblastoma; MYCN amplification is unfavorable.`
    ],
    obj: `Neuroblastoma presents as a calcified mass crossing the midline with raised urinary HVA/VMA.`,
    ref: `Nelson 21e, Part XXI — Neuroblastoma; Ghai Essential Pediatrics, Ch 20`
  },
  {
    exam: 'USMLE', topic: 'Beckwith–Wiedemann surveillance',
    stem: `<p>A 6-month-old girl with macroglossia, an umbilical hernia, ear-lobe creases and hemihypertrophy of the left leg is diagnosed with Beckwith–Wiedemann syndrome. She had neonatal hypoglycemia.</p><p>Which tumor surveillance is most appropriate?</p>`,
    opts: [`Annual chest radiograph`, `Abdominal ultrasonography every 3 months and serum AFP`, `Brain MRI every 6 months`, `Urine VMA every month`, `No surveillance is needed`],
    ans: 1,
    exp: `<p><b>Beckwith–Wiedemann syndrome</b> (overgrowth, 11p15 imprinting defect) carries an increased risk of embryonal tumors, mainly <b>Wilms tumor</b> and <b>hepatoblastoma</b>. Recommended surveillance: <b>abdominal (renal and liver) ultrasound every 3 months until about 7–8 years</b>, and <b>serum α-fetoprotein every 3 months until about 4 years</b> (for hepatoblastoma). Isolated hemihypertrophy also warrants similar screening.</p>`,
    app: `Overgrowth syndromes → Wilms and hepatoblastoma → frequent ultrasound ± AFP.`,
    hy: [
      `WAGR (11p13 deletion, WT1): Wilms, Aniridia, Genitourinary anomalies, Range of developmental delays.`,
      `Denys–Drash (WT1 mutation): Wilms, nephropathy, gonadal dysgenesis.`,
      `Wilms tumor: well child, smooth flank mass not crossing midline, hematuria, hypertension.`
    ],
    obj: `Children with Beckwith–Wiedemann syndrome need 3-monthly abdominal ultrasound (Wilms, hepatoblastoma) and AFP.`,
    ref: `Nelson 21e, Part XXI — Wilms Tumor; AACR Childhood Cancer Predisposition surveillance recommendations`
  },
  {
    exam: 'PG', topic: 'Retinoblastoma',
    stem: `<p>A 14-month-old child has a white pupillary reflex in both eyes. Which statement about bilateral retinoblastoma is correct?</p>`,
    opts: [`It is caused by a somatic mutation and is never inherited`, `It is caused by a germline RB1 mutation and carries a risk of second cancers such as osteosarcoma`, `It is associated with mutation of the WT1 gene on chromosome 11`, `It usually presents after 10 years of age`],
    ans: 1,
    exp: `<p><b>Retinoblastoma</b> is the most common primary intraocular malignancy of childhood and most commonly presents with <b>leukocoria</b> (also strabismus). It follows Knudson's <b>two-hit hypothesis</b> on the <b>RB1 gene (13q14)</b>. <b>Bilateral or multifocal</b> disease implies a <b>germline mutation</b> (heritable, autosomal dominant with high penetrance), earlier presentation, and lifelong risk of <b>second primary tumors</b> — especially <b>osteosarcoma</b> and soft-tissue sarcomas (higher after radiation) and pinealoblastoma ("trilateral retinoblastoma").</p>`,
    app: `Bilateral = germline = heritable = second cancers. Unilateral is usually sporadic (but ~15% are germline).`,
    hy: [
      `Every infant with leukocoria needs urgent ophthalmology referral (dilated fundus exam).`,
      `Calcification on ultrasound/CT is characteristic.`,
      `Avoid CT (radiation) in germline carriers when possible — use MRI.`
    ],
    obj: `Bilateral retinoblastoma reflects a germline RB1 mutation with a high risk of second cancers such as osteosarcoma.`,
    ref: `Ghai Essential Pediatrics, Ch 20 & 24; Nelson 21e, Part XXI — Retinoblastoma`
  },
  {
    exam: 'USMLE', topic: 'Posterior fossa tumors',
    stem: `<p>A 7-year-old girl has had morning headaches and vomiting for 4 weeks and now walks with a wide-based gait and has dysmetria of the left arm. Fundoscopy shows papilledema. MRI shows a well-circumscribed cystic mass with an enhancing mural nodule in the left cerebellar hemisphere.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Medulloblastoma`, `Ependymoma`, `Pilocytic astrocytoma`, `Diffuse intrinsic pontine glioma`, `Craniopharyngioma`],
    ans: 2,
    exp: `<p>A <b>cystic cerebellar hemispheric tumor with a mural nodule</b> in a child is classic for <b>pilocytic astrocytoma</b> (WHO grade 1) — the most common pediatric brain tumor overall. Histology: Rosenthal fibers; associated with NF1 and BRAF alterations. <b>Complete surgical resection is often curative</b>. Hemispheric tumors cause ipsilateral limb ataxia; midline (vermis) tumors cause truncal ataxia.</p><p><b>Medulloblastoma</b>: solid midline (vermis) mass, most common malignant pediatric brain tumor, can seed the CSF ("drop metastases"). <b>Ependymoma</b>: fourth ventricle floor. <b>DIPG</b>: cranial nerve palsies with long tracts signs, pons.</p>`,
    app: `Posterior fossa tumor location and appearance: cystic + hemisphere → pilocytic; solid + vermis → medulloblastoma; fourth ventricle → ependymoma; pons → DIPG.`,
    hy: [
      `Brain tumors are the most common solid tumors of childhood.`,
      `Morning headache with vomiting = raised ICP until proven otherwise.`,
      `Medulloblastoma: Homer Wright rosettes; ependymoma: perivascular pseudorosettes.`
    ],
    obj: `A cystic cerebellar mass with a mural nodule in a child is a pilocytic astrocytoma.`,
    ref: `Nelson 21e, Part XXI — Brain Tumors in Childhood; Ghai Essential Pediatrics, Ch 20`
  },
  {
    exam: 'USMLE', topic: 'Craniopharyngioma',
    stem: `<p>A 10-year-old boy has headaches, has been bumping into door frames and has stopped growing over the past 2 years. He drinks large amounts of water and urinates frequently at night. Visual field testing shows bitemporal hemianopia. CT shows a calcified cystic suprasellar mass.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Pituitary adenoma`, `Craniopharyngioma`, `Germinoma of the pineal region`, `Optic glioma`, `Medulloblastoma`],
    ans: 1,
    exp: `<p><b>Craniopharyngioma</b> arises from remnants of <b>Rathke's pouch</b> and is the most common supratentorial non-glial tumor in children. Features: <b>bitemporal hemianopia</b> (optic chiasm compression), <b>growth failure</b> (GH deficiency), <b>central diabetes insipidus</b>, other pituitary deficits and headache. Imaging: <b>calcified, cystic suprasellar mass</b>; cyst fluid resembles "machinery oil". Benign histologically but locally aggressive; treated with surgery ± radiotherapy, with lifelong endocrine replacement.</p>`,
    app: `Suprasellar + calcified + cystic + endocrine deficits + bitemporal field loss = craniopharyngioma.`,
    hy: [
      `Pituitary adenomas are rare in prepubertal children.`,
      `Germinomas: suprasellar or pineal; DI, Parinaud syndrome (pineal); raised β-hCG/AFP for non-germinomatous tumors.`,
      `Optic pathway glioma: associated with NF1.`
    ],
    obj: `Craniopharyngioma presents with growth failure, diabetes insipidus and bitemporal hemianopia with a calcified suprasellar cyst.`,
    ref: `Nelson 21e, Part XXI — Brain Tumors in Childhood; Ghai Essential Pediatrics, Ch 20`
  },
  {
    exam: 'PG', topic: 'Bone tumors',
    stem: `<p>A 13-year-old boy has pain and swelling of the mid-shaft of the femur with fever and weight loss. X-ray shows a diaphyseal lytic lesion with a lamellated "onion-peel" periosteal reaction. Which translocation is characteristic of this tumor?</p>`,
    opts: [`t(8;14)`, `t(11;22)`, `t(9;22)`, `t(15;17)`],
    ans: 1,
    exp: `<p><b>Ewing sarcoma</b>: <b>diaphyseal</b> lesion of long bones or flat bones (pelvis), <b>onion-skin periosteal reaction</b>, systemic symptoms (fever, raised ESR — may mimic osteomyelitis), small round blue cells, CD99 positive, and <b>t(11;22) EWSR1–FLI1</b>. Treatment: chemotherapy plus surgery and/or radiotherapy (radiosensitive).</p><p><b>Osteosarcoma</b>: <b>metaphysis</b> of distal femur/proximal tibia, <b>sunburst</b> pattern and <b>Codman triangle</b>, raised ALP; associated with RB1 and TP53 (Li–Fraumeni). t(8;14) → Burkitt; t(9;22) → Ph+ ALL/CML; t(15;17) → APL.</p>`,
    app: `Diaphysis + onion skin + systemic symptoms → Ewing t(11;22). Metaphysis + sunburst → osteosarcoma.`,
    hy: [
      `Most common site of metastasis for both: lungs.`,
      `Ewing sarcoma is rare in children of African ancestry.`,
      `Night pain that wakes the child is a red flag for bone tumors.`
    ],
    obj: `Ewing sarcoma is a diaphyseal tumor with onion-skin periosteal reaction and t(11;22).`,
    ref: `Ghai Essential Pediatrics, Ch 20; Nelson 21e, Part XXI — Malignant Tumors of Bone`
  },
  {
    exam: 'USMLE', topic: 'Anterior mediastinal mass',
    stem: `<p>A 15-year-old girl has had painless enlargement of supraclavicular lymph nodes for 6 weeks, night sweats and 8% weight loss. She now has a dry cough and becomes breathless when lying flat. Chest radiograph shows a large anterior mediastinal mass. A lymph node biopsy is planned.</p><p>What is the most important consideration before the procedure?</p>`,
    opts: [`Start empirical anti-tuberculosis therapy first`, `Assess the airway (e.g., CT, spirometry) because general anesthesia may cause airway collapse`, `Perform the biopsy under deep general anesthesia with muscle relaxation`, `Give high-dose steroids for 2 weeks before any biopsy`, `Delay the biopsy until symptoms resolve`],
    ans: 1,
    exp: `<p>An adolescent with painless lymphadenopathy, <b>B symptoms</b> (fever, night sweats, &gt; 10% weight loss) and an <b>anterior mediastinal mass</b> most likely has <b>Hodgkin lymphoma</b> (or T-lymphoblastic lymphoma). A large anterior mediastinal mass with <b>orthopnea</b> risks <b>tracheal or vascular compression</b>; <b>general anesthesia and supine positioning can cause catastrophic airway collapse</b> and cardiovascular arrest. Assess the airway (CT trachea, echocardiography) and obtain tissue by the <b>least invasive route under local anesthesia/sedation</b> (peripheral node, pleural fluid, marrow) when possible. Avoid steroids before tissue diagnosis if possible, as they can obscure lymphoma diagnosis.</p>`,
    app: `Anterior mediastinal mass "4 Ts": Thymoma, Teratoma (germ cell), Thyroid, Terrible lymphoma — and remember the anesthesia risk.`,
    hy: [
      `Hodgkin lymphoma: Reed–Sternberg cells (CD15+, CD30+); bimodal age peaks; EBV association.`,
      `Superior vena cava syndrome: facial swelling, distended neck veins.`,
      `Pel-Ebstein fever and alcohol-induced node pain are classic but uncommon.`
    ],
    obj: `Children with a large anterior mediastinal mass are at risk of airway collapse under general anesthesia; assess the airway first.`,
    ref: `Nelson 21e, Part XXI — Lymphoma; Ghai Essential Pediatrics, Ch 20`
  },
  {
    exam: 'PG', topic: 'Langerhans cell histiocytosis',
    stem: `<p>A 4-year-old child has punched-out lytic lesions of the skull, seborrheic-like scalp rash, polyuria and polydipsia. Electron microscopy of the lesion shows tennis-racket–shaped cytoplasmic granules. Which marker is characteristic of the lesional cells?</p>`,
    opts: [`CD1a and CD207 (langerin)`, `CD15 and CD30`, `CD99`, `CD34 and myeloperoxidase`],
    ans: 0,
    exp: `<p><b>Langerhans cell histiocytosis</b> is a clonal myeloid neoplasm (often <b>BRAF V600E</b>). Lesional cells express <b>CD1a, S100 and CD207 (langerin)</b>, and contain <b>Birbeck granules</b> (tennis-racket shape) on electron microscopy. Presentations: single or multiple <b>lytic bone lesions</b> (skull most common, "punched-out", vertebra plana), seborrheic-like rash, <b>central diabetes insipidus</b> (pituitary stalk), proptosis, lymphadenopathy and hepatosplenomegaly. Hand–Schüller–Christian triad: skull lesions, exophthalmos, DI.</p>`,
    app: `Lytic skull lesions + DI + rash → LCH → CD1a/CD207/Birbeck granules.`,
    hy: [
      `CD15/CD30 → Hodgkin Reed–Sternberg cells.`,
      `CD99 → Ewing sarcoma.`,
      `Multisystem risk-organ involvement (liver, spleen, marrow) worsens prognosis.`
    ],
    obj: `LCH cells express CD1a and CD207 and contain Birbeck granules.`,
    ref: `Ghai Essential Pediatrics, Ch 20; Nelson 21e, Part XXI — Histiocytosis Syndromes of Childhood`
  }
]);
