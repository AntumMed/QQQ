/* Chapter 5 — Genetics and Genetic Disorders (original questions) */
PMM.addQuestions(5, [
  {
    exam: 'USMLE', topic: 'Down syndrome — newborn evaluation',
    stem: `<p>A term newborn has upslanting palpebral fissures, epicanthal folds, a flat nasal bridge, a single transverse palmar crease, a wide gap between the first and second toes and generalized hypotonia. He is feeding adequately and has no murmur. Karyotype confirms trisomy 21.</p><p>Which of the following evaluations should be performed before discharge?</p>`,
    opts: [`Echocardiography`, `Cervical spine radiographs`, `Ophthalmology slit-lamp examination`, `Thyroid ultrasound`, `Bone marrow aspiration`],
    ans: 0,
    exp: `<p>About <b>40–50% of infants with Down syndrome have congenital heart disease</b>, most characteristically <b>complete atrioventricular septal defect</b> (also VSD, ASD, PDA, tetralogy of Fallot). Many are silent at birth because pulmonary vascular resistance is still high, so <b>every newborn with Down syndrome needs an echocardiogram</b> regardless of examination findings.</p><p>Other newborn checks: CBC (transient abnormal myelopoiesis, polycythemia), newborn thyroid screen (congenital hypothyroidism), hearing screen and assessment for GI atresias (duodenal atresia, Hirschsprung). Routine cervical spine films for atlantoaxial instability are no longer recommended in asymptomatic children.</p>`,
    app: `For any syndrome, ask "what life-threatening problem can be silent at birth?" In Down syndrome, that is the heart.`,
    hy: [
      `Most specific cardiac lesion in Down syndrome: endocardial cushion defect (AVSD).`,
      `GI: duodenal atresia (double-bubble), Hirschsprung disease, annular pancreas.`,
      `Hematology: transient abnormal myelopoiesis (GATA1) in newborns; ↑ risk of AML-M7 (&lt; 4 y) and ALL.`,
      `Later: hypothyroidism, celiac disease, early-onset Alzheimer disease, obstructive sleep apnea.`
    ],
    obj: `All newborns with Down syndrome need echocardiography because AVSD is common and often clinically silent.`,
    ref: `Nelson 21e, Part IX — Down Syndrome and Other Abnormalities of Chromosome Number; Ghai Essential Pediatrics, Ch 22`
  },
  {
    exam: 'PG', topic: 'Down syndrome — recurrence risk',
    stem: `<p>A couple has a child with Down syndrome. In which of the following parental karyotypes is the recurrence risk for Down syndrome highest?</p>`,
    opts: [`Both parents have normal karyotypes`, `Mother carries a balanced Robertsonian t(14;21)`, `Father carries a balanced Robertsonian t(14;21)`, `Either parent carries a balanced t(21;21)`],
    ans: 3,
    exp: `<p>About <b>95% of Down syndrome is due to non-disjunction</b> (mostly maternal meiosis I), with a low recurrence risk (~1% or age-related risk). Translocation Down syndrome (~4%) may be inherited from a balanced carrier parent. A <b>balanced t(21;21)</b> carrier can only produce gametes that are either disomic or nullisomic for chromosome 21, so <b>every viable pregnancy has Down syndrome (100% risk)</b>. With t(14;21), the risk is ~10–15% if the mother is the carrier and ~2–5% if the father is.</p>`,
    app: `When a child has translocation Down syndrome, karyotype the parents; the specific translocation determines recurrence risk.`,
    hy: [
      `Non-disjunction: ~95%; Robertsonian translocation: ~4%; mosaicism: ~1–2% (milder phenotype).`,
      `Advanced maternal age increases the risk of non-disjunction.`,
      `Prenatal screening: first-trimester ↑ nuchal translucency, ↑ β-hCG, ↓ PAPP-A; cell-free DNA is the most sensitive screen.`
    ],
    obj: `A balanced t(21;21) carrier parent has a 100% risk of a child with Down syndrome.`,
    ref: `Ghai Essential Pediatrics, Ch 22; Nelson 21e, Part IX — Chromosomal Clinical Abnormalities`
  },
  {
    exam: 'USMLE', topic: 'Fragile X syndrome',
    stem: `<p>A 7-year-old boy is evaluated for learning difficulties and hyperactivity. He avoids eye contact, flaps his hands when excited and has a long face, prominent jaw and large protruding ears. His maternal uncle has intellectual disability. A chromosomal microarray was normal.</p><p>Which test is most appropriate to confirm the diagnosis?</p>`,
    opts: [`Standard G-banded karyotype`, `Fluorescence in situ hybridization for 22q11.2`, `Sweat chloride test`, `PCR and Southern blot analysis for FMR1 CGG repeats`, `Plasma amino acids`],
    ans: 3,
    exp: `<p>A boy with intellectual disability, ADHD/autistic features, a <b>long face, large ears and prominent jaw</b> (and <b>macroorchidism</b> after puberty), with an affected maternal relative, has <b>fragile X syndrome</b> — the most common inherited cause of intellectual disability. It is caused by <b>expansion of CGG repeats (&gt; 200) in the FMR1 gene</b> on Xq27.3 with methylation and silencing. Repeat expansions are <b>not detected by microarray or routine karyotype</b>; diagnosis requires <b>PCR plus Southern blot (methylation analysis)</b>.</p>`,
    app: `Triplet-repeat disorders need specific molecular testing; a normal microarray does not exclude them.`,
    hy: [
      `Repeats: normal &lt; 45; premutation 55–200 (fragile X–associated tremor/ataxia in older men, primary ovarian insufficiency in women); full mutation &gt; 200.`,
      `Anticipation: premutations expand when transmitted through the mother.`,
      `Other features: mitral valve prolapse, joint laxity, flat feet, seizures.`
    ],
    obj: `Fragile X is diagnosed by PCR/Southern blot for FMR1 CGG repeat expansion, not by karyotype or microarray.`,
    ref: `Nelson 21e, Part IX — Fragile X Syndrome; Ghai Essential Pediatrics, Ch 22; First Aid Step 2 CK`
  },
  {
    exam: 'PG', topic: 'Trisomy 18',
    stem: `<p>A newborn with intrauterine growth restriction has clenched fists with the index finger overlapping the third finger, rocker-bottom feet, a prominent occiput, micrognathia and a short sternum. What is the most likely diagnosis?</p>`,
    opts: [`Patau syndrome (trisomy 13)`, `Edwards syndrome (trisomy 18)`, `Down syndrome (trisomy 21)`, `Cri-du-chat syndrome (5p−)`],
    ans: 1,
    exp: `<p><b>Edwards syndrome (trisomy 18)</b>: IUGR, <b>clenched hands with overlapping fingers</b>, <b>rocker-bottom feet</b>, prominent occiput, micrognathia, low-set ears, short sternum and cardiac defects (VSD). Most die within the first year.</p><p><b>Patau (trisomy 13)</b>: holoprosencephaly, cleft lip/palate, microphthalmia, <b>postaxial polydactyly</b>, cutis aplasia of the scalp. <b>Cri-du-chat</b>: high-pitched cat-like cry, microcephaly.</p>`,
    app: `Trisomy 18 = "Election age 18": clenched fists and rocker-bottom feet. Trisomy 13 = "Puberty at 13": midline defects (cleft, holoprosencephaly) and polydactyly.`,
    hy: [
      `Trisomy 18 quad screen: ↓ AFP, ↓ β-hCG, ↓ estriol, ↓/normal inhibin A.`,
      `Rocker-bottom feet occur in both trisomy 18 and 13.`,
      `Cri-du-chat: deletion of the short arm of chromosome 5.`
    ],
    obj: `Clenched hands with overlapping fingers and rocker-bottom feet suggest trisomy 18.`,
    ref: `Ghai Essential Pediatrics, Ch 22; Nelson 21e, Part IX — Chromosomal disorders`
  },
  {
    exam: 'USMLE', topic: 'Williams syndrome',
    stem: `<p>A 3-year-old girl is evaluated for a heart murmur. She is extremely sociable and talkative with strangers, has mild developmental delay, a broad forehead, periorbital fullness, a long philtrum and wide mouth. Serum calcium is 11.8 mg/dL. A harsh systolic murmur is heard best at the right upper sternal border.</p><p>Which cardiac lesion is most likely?</p>`,
    opts: [`Bicuspid aortic valve`, `Pulmonary valve stenosis with dysplastic valve`, `Coarctation of the aorta`, `Atrioventricular septal defect`, `Supravalvular aortic stenosis`],
    ans: 4,
    exp: `<p><b>Williams syndrome</b> results from a microdeletion at <b>7q11.23</b> that includes the <b>elastin (ELN)</b> gene. Features: "elfin" facies, an <b>overly friendly, "cocktail-party" personality</b>, intellectual disability with relative strength in language, <b>hypercalcemia</b> in infancy and <b>supravalvular aortic stenosis</b> (elastin arteriopathy), often with peripheral pulmonary artery stenosis and renal artery stenosis (hypertension).</p><p>Pulmonary stenosis with a dysplastic valve → Noonan syndrome. Coarctation/bicuspid aortic valve → Turner syndrome. AVSD → Down syndrome.</p>`,
    app: `Link the syndrome to its signature heart lesion: Williams–SVAS, Noonan–PS, Turner–bicuspid AV/coarctation, Down–AVSD, DiGeorge–conotruncal, Marfan–aortic root.`,
    hy: [
      `Diagnosis: FISH or chromosomal microarray for 7q11.23 deletion.`,
      `Avoid extra vitamin D/calcium in infants with hypercalcemia.`,
      `Hypertension from renal artery stenosis can develop in childhood.`
    ],
    obj: `Williams syndrome (7q11.23, elastin) presents with elfin facies, friendliness, hypercalcemia and supravalvular aortic stenosis.`,
    ref: `Nelson 21e, Part IX — Microdeletion syndromes; Part XIX — Aortic Stenosis; Ghai Essential Pediatrics, Ch 22`
  },
  {
    exam: 'USMLE', topic: 'Prader–Willi syndrome',
    stem: `<p>A 4-year-old boy is evaluated for obesity and constant food seeking; the family locks the kitchen cupboards. As a newborn he was severely hypotonic, had a weak cry and required tube feeding for several weeks. He has almond-shaped eyes, small hands and feet, and small testes with bilateral cryptorchidism (operated).</p><p>Which genetic mechanism most commonly causes this condition?</p>`,
    opts: [`Maternal deletion of 15q11–q13`, `Paternal uniparental disomy of chromosome 15`, `Deletion of the paternally inherited 15q11–q13 region`, `CGG trinucleotide repeat expansion`, `Mutation in the UBE3A gene`],
    ans: 2,
    exp: `<p>Neonatal hypotonia and poor feeding followed by <b>hyperphagia and obesity</b> in early childhood, with hypogonadism, short stature, small hands/feet and behavioral problems, indicate <b>Prader–Willi syndrome</b>. It results from <b>loss of paternally expressed genes</b> at 15q11–q13 (an imprinting disorder). The most common mechanism (~65–75%) is a <b>deletion on the paternal chromosome 15</b>; ~20–30% have <b>maternal</b> uniparental disomy.</p><p>Maternal deletion, paternal UPD or UBE3A mutation cause <b>Angelman syndrome</b> (happy puppet, ataxia, seizures, severe speech impairment).</p>`,
    app: `"Prader–Willi: Paternal lost (deletion) or Maternal doubled (UPD)." Angelman is the mirror image.`,
    hy: [
      `First test: DNA methylation analysis of 15q11–q13 (detects deletion, UPD and imprinting defects).`,
      `Growth hormone therapy improves body composition and tone.`,
      `Morbidity mainly from obesity: type 2 diabetes, sleep apnea; strict food security needed.`
    ],
    obj: `Prader–Willi syndrome is most often due to deletion of the paternal 15q11–q13 region (imprinting).`,
    ref: `Nelson 21e, Part IX — Genomic Imprinting; Ghai Essential Pediatrics, Ch 22`
  },
  {
    exam: 'PG', topic: 'Klinefelter syndrome',
    stem: `<p>A 16-year-old tall boy with gynecomastia, sparse body hair and small, firm testes is found to have azoospermia. Which pattern of hormone levels is expected?</p>`,
    opts: [`Low testosterone, high FSH and LH`, `Low testosterone, low FSH and LH`, `High testosterone, low FSH and LH`, `Normal testosterone, low FSH, high LH`],
    ans: 0,
    exp: `<p>This is <b>Klinefelter syndrome (47,XXY)</b> — the most common cause of primary hypogonadism and infertility in males. Seminiferous tubule dysgenesis and Leydig cell failure produce <b>low testosterone with elevated FSH and LH</b> (hypergonadotropic hypogonadism). Features: tall stature with long legs (eunuchoid proportions), small firm testes, gynecomastia, learning and language difficulties, increased risk of breast cancer and autoimmune disease.</p><p>Low testosterone with low gonadotropins is hypogonadotropic hypogonadism (e.g., Kallmann syndrome).</p>`,
    app: `Decide if the gonad (primary → high FSH/LH) or the pituitary/hypothalamus (secondary → low FSH/LH) has failed.`,
    hy: [
      `Most common sex chromosome disorder in males (~1 in 600).`,
      `Testosterone replacement at puberty; fertility possible with micro-TESE and ICSI.`,
      `Turner (45,X) is the female counterpart — streak ovaries with high FSH.`
    ],
    obj: `Klinefelter syndrome causes hypergonadotropic hypogonadism: low testosterone with high FSH and LH.`,
    ref: `Nelson 21e, Part XXV — Hypofunction of the Testes; Ghai Essential Pediatrics, Ch 22`
  },
  {
    exam: 'USMLE', topic: 'Marfan syndrome',
    stem: `<p>A 15-year-old tall, thin boy is referred after a sports pre-participation examination. He has arachnodactyly, an arm span exceeding his height, pectus excavatum and a positive wrist and thumb sign. Ophthalmologic examination reveals upward and outward displacement of both lenses. His father died suddenly at age 38.</p><p>Which of the following is the most important next step?</p>`,
    opts: [`Plasma homocysteine level`, `Echocardiography to measure the aortic root`, `Karyotype`, `Spinal MRI`, `Serum IGF-1 level`],
    ans: 1,
    exp: `<p>Marfanoid habitus, <b>ectopia lentis (superotemporal)</b> and a family history of sudden death indicate <b>Marfan syndrome</b> — autosomal dominant mutation in <b>FBN1 (fibrillin-1)</b>. The major cause of death is <b>aortic root dilation leading to dissection/rupture</b>, so the most important step is an <b>echocardiogram</b> to measure aortic root dimensions (also looking for mitral valve prolapse). Management includes β-blockers or losartan, avoidance of contact and strenuous isometric sports, and prophylactic root surgery when indicated.</p><p><b>Homocystinuria</b> also causes a marfanoid habitus but with <b>downward (inferonasal) lens dislocation</b>, intellectual disability and thrombosis.</p>`,
    app: `In connective tissue disorders, the life-threatening organ is the aorta; screen it first.`,
    hy: [
      `Ghent criteria: aortic root dilation + ectopia lentis is sufficient for diagnosis.`,
      `Marfan lens: up and out; homocystinuria lens: down and in.`,
      `Loeys–Dietz (TGFBR1/2): arterial tortuosity, bifid uvula, hypertelorism.`
    ],
    obj: `Marfan syndrome requires echocardiographic assessment of the aortic root, the main cause of mortality.`,
    ref: `Nelson 21e, Part XXXI — Marfan Syndrome; Ghai Essential Pediatrics, Ch 22`
  },
  {
    exam: 'PG', topic: 'Mitochondrial inheritance',
    stem: `<p>In a pedigree, an affected woman has transmitted a disorder with variable severity to all her children (sons and daughters), whereas affected men have no affected children. Which mode of inheritance is most likely?</p>`,
    opts: [`X-linked dominant`, `Autosomal dominant with incomplete penetrance`, `Mitochondrial (maternal) inheritance`, `Genomic imprinting`],
    ans: 2,
    exp: `<p>Mitochondria (and mtDNA) are inherited almost exclusively from the <b>oocyte</b>, so an affected mother transmits the condition to <b>all her children</b>, and affected fathers transmit to <b>none</b>. Severity varies because of <b>heteroplasmy</b> (different proportions of mutant mtDNA in different cells). Examples: MELAS, MERRF, Leber hereditary optic neuropathy, Kearns–Sayre (usually sporadic deletion).</p><p>In <b>X-linked dominant</b> inheritance an affected father passes it to <b>all daughters</b> and no sons.</p>`,
    app: `Look at the affected father: no affected children at all = mitochondrial; all daughters affected = X-linked dominant.`,
    hy: [
      `MELAS: mitochondrial encephalomyopathy, lactic acidosis, stroke-like episodes.`,
      `MERRF: myoclonic epilepsy with ragged red fibers.`,
      `Ragged red fibers on muscle biopsy (Gomori trichrome) are characteristic.`
    ],
    obj: `Mitochondrial disorders pass from an affected mother to all her children and never from an affected father.`,
    ref: `Nelson 21e, Part IX — Patterns of Genetic Transmission; Ghai Essential Pediatrics, Ch 22`
  },
  {
    exam: 'USMLE', topic: 'Achondroplasia',
    stem: `<p>A newborn has a large head with frontal bossing, a depressed nasal bridge, short proximal limbs (rhizomelia) and trident-shaped hands. Both parents are of average height; the father is 46 years old.</p><p>Which of the following best explains this child's condition?</p>`,
    opts: [`Autosomal recessive inheritance from carrier parents`, `A new gain-of-function mutation in FGFR3 associated with advanced paternal age`, `Loss-of-function mutation in COL1A1`, `Maternal uniparental disomy`, `Trinucleotide repeat expansion`],
    ans: 1,
    exp: `<p><b>Achondroplasia</b>, the most common skeletal dysplasia, is caused by an <b>activating (gain-of-function) mutation in FGFR3</b>, which inhibits chondrocyte proliferation in the growth plate. It is <b>autosomal dominant</b>, but about <b>80% of cases are de novo</b>, associated with <b>advanced paternal age</b>. Intelligence is normal.</p><p>Key complications: <b>foramen magnum stenosis</b> (central apnea, sudden death in infancy — screen with MRI/sleep study), hydrocephalus, obstructive sleep apnea, recurrent otitis media, thoracolumbar kyphosis and later spinal stenosis. Vosoritide (a C-type natriuretic peptide analogue) increases growth velocity.</p>`,
    app: `Unaffected parents + autosomal dominant disorder → think de novo mutation; for FGFR3 and other "paternal age effect" disorders, the father is usually older.`,
    hy: [
      `Homozygous achondroplasia (two affected parents) is usually lethal.`,
      `Thanatophoric dysplasia: a more severe FGFR3 mutation; lethal.`,
      `COL1A1/COL1A2 → osteogenesis imperfecta (blue sclerae, fractures).`
    ],
    obj: `Achondroplasia is caused by a gain-of-function FGFR3 mutation, usually de novo and linked to advanced paternal age.`,
    ref: `Nelson 21e, Part XXXI — Disorders Involving Transmembrane Receptors (Achondroplasia); Ghai Essential Pediatrics, Ch 22`
  }
]);
