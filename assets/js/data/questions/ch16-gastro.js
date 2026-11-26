/* Chapter 16 — Pediatric Gastroenterology (original questions) */
PMM.addQuestions(16, [
  {
    exam: 'USMLE', topic: 'Celiac disease',
    stem: `<p>A 2-year-old girl has had chronic diarrhea with bulky, foul-smelling stools, abdominal distension and irritability for 8 months. Her weight has fallen from the 50th to the 5th percentile, and her buttocks appear wasted. Symptoms began a few months after wheat-based cereals were introduced. Hemoglobin is 9.6 g/dL with low ferritin.</p><p>Which is the most appropriate initial test?</p>`,
    opts: [`Sweat chloride test`, `Stool ova and parasites`, `Tissue transglutaminase IgA with total serum IgA`, `Upper endoscopy on a gluten-free diet`, `Lactose hydrogen breath test`],
    ans: 2,
    exp: `<p>Chronic diarrhea, distension, failure to thrive, wasted buttocks and iron-deficiency anemia beginning after gluten introduction suggest <b>celiac disease</b>. The best initial screening test is <b>anti-tissue transglutaminase IgA (tTG-IgA)</b> plus <b>total serum IgA</b> (to exclude IgA deficiency, which gives a false-negative result). The patient must be <b>consuming gluten</b> at the time of testing. ESPGHAN 2020 allows diagnosis <b>without biopsy</b> if tTG-IgA is ≥ 10 × the upper limit of normal with positive endomysial antibody (EMA-IgA) on a second sample; otherwise, duodenal biopsy (villous atrophy, crypt hyperplasia, intraepithelial lymphocytes) confirms. Treatment: lifelong strict gluten-free diet.</p>`,
    app: `Suspected celiac → tTG-IgA + total IgA while on gluten; then biopsy or the no-biopsy pathway.`,
    hy: [
      `Associations: type 1 diabetes, autoimmune thyroiditis, Down, Turner and Williams syndromes, IgA deficiency.`,
      `Dermatitis herpetiformis is the skin manifestation.`,
      `IgA-deficient patients: use IgG-based tests (deamidated gliadin peptide IgG, tTG-IgG).`
    ],
    obj: `Screen for celiac disease with tTG-IgA and total IgA while the child is on a gluten-containing diet.`,
    ref: `ESPGHAN 2020 Guidelines for Diagnosing Coeliac Disease; Nelson 21e, Part XVII — Celiac Disease; Ghai, Ch 11`
  },
  {
    exam: 'USMLE', topic: 'Infant reflux',
    stem: `<p>A 3-month-old boy spits up small amounts of milk after most feeds. He is breastfed, feeds eagerly, is not irritable and has gained weight along the 60th percentile. There is no blood in stools, no respiratory symptoms and no forceful or bilious vomiting.</p><p>What is the most appropriate management?</p>`,
    opts: [`Start a proton pump inhibitor`, `Upper GI contrast study`, `Reassurance and anticipatory guidance`, `Switch to an amino acid–based formula`, `Elevate the head of the bed and sleep him prone`],
    ans: 2,
    exp: `<p>This is <b>physiological gastroesophageal reflux</b> (a "happy spitter"): regurgitation in a thriving infant without warning signs. It peaks around 4 months and resolves in most infants by 12–18 months. Management is <b>reassurance</b>, avoiding overfeeding and keeping the infant upright after feeds. Acid suppression is not indicated and increases risks (infections, NEC, fractures). <b>Prone sleeping is contraindicated</b> (SIDS) — infants must always sleep supine.</p><p>Red flags: bilious or projectile vomiting, hematemesis, failure to thrive, onset after 6 months, fever, lethargy, bulging fontanelle, chronic diarrhea.</p>`,
    app: `Thriving + no red flags = GER (physiological) → reassure. Poor weight gain/irritability/complications = GERD → evaluate.`,
    hy: [
      `NASPGHAN/ESPGHAN 2018: try a 2–4-week trial of extensively hydrolyzed formula (or maternal dairy elimination) before acid suppression in infants with suspected GERD.`,
      `Sandifer syndrome: torticollis/arching with reflux.`,
      `Back to sleep: supine position always for infants.`
    ],
    obj: `Regurgitation in a thriving infant without red flags is physiological reflux and needs only reassurance.`,
    ref: `NASPGHAN/ESPGHAN 2018 Pediatric GER Guidelines; Nelson 21e, Part XVII — Gastroesophageal Reflux Disease`
  },
  {
    exam: 'USMLE', topic: 'Allergic proctocolitis',
    stem: `<p>A 6-week-old exclusively breastfed infant has streaks of blood and mucus in otherwise normal stools for 5 days. She is feeding well, gaining weight, afebrile and has a soft abdomen. Hemoglobin is normal.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Stop breastfeeding and start soy formula`, `Advise the mother to eliminate cow's milk protein from her diet and continue breastfeeding`, `Colonoscopy`, `Stool culture and start antibiotics`, `Urgent abdominal ultrasound for intussusception`],
    ans: 1,
    exp: `<p><b>Food protein–induced allergic proctocolitis</b> presents in the first weeks to months with <b>blood-streaked stools in a well, thriving infant</b>, usually due to <b>cow's milk protein</b> passed through breast milk. Management: <b>continue breastfeeding</b> while the mother <b>eliminates dairy</b> (and sometimes soy); bleeding resolves within days to weeks. Formula-fed infants switch to an extensively hydrolyzed formula. Most tolerate milk by 1 year.</p>`,
    app: `Well infant + blood-streaked stools + normal exam = allergic proctocolitis; a sick infant needs evaluation for NEC, volvulus, intussusception or infection.`,
    hy: [
      `FPIES: delayed repetitive vomiting 1–4 h after the trigger food, lethargy, pallor (non-IgE mediated).`,
      `Anal fissure is a common benign cause of bright red blood in infants.`,
      `Soy is not recommended as first-line substitute in infants &lt; 6 months.`
    ],
    obj: `Allergic proctocolitis in a breastfed infant is managed by maternal dairy elimination while continuing breastfeeding.`,
    ref: `Nelson 21e, Part XIV — Food Allergy and Adverse Reactions to Foods; Ghai Essential Pediatrics, Ch 11`
  },
  {
    exam: 'PG', topic: 'Diarrhea definitions',
    stem: `<p>According to WHO, diarrhea that begins acutely and lasts 14 days or longer is termed:</p>`,
    opts: [`Acute watery diarrhea`, `Dysentery`, `Persistent diarrhea`, `Chronic diarrhea`],
    ans: 2,
    exp: `<p>WHO definitions: <b>diarrhea</b> = passage of ≥ 3 loose/watery stools in 24 hours; <b>acute diarrhea</b> lasts &lt; 14 days; <b>persistent diarrhea</b> starts acutely and lasts <b>≥ 14 days</b>; <b>dysentery</b> = visible blood in stools. "Chronic diarrhea" typically refers to diarrhea of insidious onset lasting &gt; 2–4 weeks due to a non-infectious cause (e.g., celiac disease, cystic fibrosis). Persistent diarrhea is associated with malnutrition and increased mortality; management focuses on nutrition (reduced lactose), zinc, micronutrients and treatment of infection.</p>`,
    app: `Duration + onset decides the label: acute onset ≥ 14 days = persistent.`,
    hy: [
      `Severe persistent diarrhea (with dehydration) requires hospital management.`,
      `Lactose intolerance is common after enteritis — reduce lactose temporarily.`,
      `Check for HIV and malnutrition in persistent diarrhea.`
    ],
    obj: `Persistent diarrhea is diarrhea of acute onset lasting 14 days or more (WHO).`,
    ref: `WHO/IMNCI; Ghai Essential Pediatrics, Ch 11`
  },
  {
    exam: 'USMLE', topic: 'Functional constipation',
    stem: `<p>A 5-year-old boy has passed hard, large stools once a week for 6 months, with pain on defecation and episodes of soiling his underwear. He hides and crosses his legs when he feels the urge. He passed meconium in the first day of life, is growing normally and has a normal neurological examination. A large fecal mass is palpable in the left lower quadrant.</p><p>Which is the most appropriate initial management?</p>`,
    opts: [`Rectal suction biopsy`, `Barium enema`, `Oral polyethylene glycol for disimpaction, then maintenance with behavioral toilet training`, `High-fiber diet alone`, `Daily stimulant enemas for 6 months`],
    ans: 2,
    exp: `<p>Infrequent, painful, large stools with <b>withholding behavior</b> and <b>overflow soiling (encopresis)</b> in a child with normal meconium passage, growth and neurology indicate <b>functional constipation</b> (Rome IV). Management: <b>disimpaction with high-dose oral polyethylene glycol (PEG 3350)</b> for 3–6 days (or enemas), then <b>maintenance PEG for months</b>, scheduled toilet sitting after meals, a reward system, and adequate fluid and fiber. Gradual weaning only after regular soft stools for several months.</p><p>Rectal biopsy is reserved for red flags of Hirschsprung disease (delayed meconium &gt; 48 h, failure to thrive, explosive stools, empty rectum).</p>`,
    app: `Look for red flags (delayed meconium, abnormal neuro exam, FTT, sacral dimple); if none → functional constipation → PEG.`,
    hy: [
      `Encopresis in functional constipation is overflow incontinence.`,
      `PEG is first-line for both disimpaction and maintenance in children.`,
      `Cow's milk protein allergy may cause constipation in some infants/toddlers.`
    ],
    obj: `Functional constipation with impaction is treated with oral PEG disimpaction followed by maintenance therapy and toilet training.`,
    ref: `ESPGHAN/NASPGHAN Constipation Guideline; Nelson 21e, Part XVII — Functional Constipation`
  },
  {
    exam: 'USMLE', topic: 'Meckel diverticulum',
    stem: `<p>A 2-year-old boy has passed a large amount of painless, brick-red stool. He is pale, with heart rate 150/min. The abdomen is soft and non-tender. Upper endoscopy and colonoscopy are normal.</p><p>Which investigation is most likely to establish the diagnosis?</p>`,
    opts: [`Air-contrast enema`, `Technetium-99m pertechnetate scan`, `Abdominal CT with contrast`, `Upper GI series`, `Stool culture`],
    ans: 1,
    exp: `<p><b>Painless, significant rectal bleeding in a toddler</b> is classic for a <b>Meckel diverticulum</b>, a remnant of the vitelline (omphalomesenteric) duct, whose <b>ectopic gastric mucosa</b> secretes acid and ulcerates the adjacent ileum. The <b>Meckel scan (Tc-99m pertechnetate)</b> is taken up by gastric mucosa. Treatment: surgical resection.</p><p>"Rule of 2s": ~2% of the population, 2 feet from the ileocecal valve, ~2 inches long, 2 types of ectopic tissue (gastric, pancreatic), symptomatic usually before age 2, male : female ~2:1.</p>`,
    app: `Painless + large-volume rectal bleeding in a toddler → Meckel scan.`,
    hy: [
      `Other presentations: intussusception lead point, volvulus, diverticulitis (mimics appendicitis).`,
      `H₂ blockers/pentagastrin can enhance scan sensitivity.`,
      `Juvenile polyps: painless bleeding, usually smaller amounts, in 2–6-year-olds.`
    ],
    obj: `Meckel diverticulum causes painless rectal bleeding in young children and is diagnosed with a Tc-99m pertechnetate scan.`,
    ref: `Nelson 21e, Part XVII — Meckel Diverticulum; Ghai Essential Pediatrics, Ch 11; First Aid Step 2 CK`
  },
  {
    exam: 'PG', topic: 'Dysentery — WHO antibiotic',
    stem: `<p>A 3-year-old child has fever and frequent small stools with visible blood. According to WHO guidelines, which is the first-line antibiotic for dysentery in children?</p>`,
    opts: [`Metronidazole`, `Ciprofloxacin`, `Cotrimoxazole`, `Nalidixic acid`],
    ans: 1,
    exp: `<p>Most childhood dysentery in low- and middle-income countries is caused by <b>Shigella</b>. WHO recommends <b>ciprofloxacin (15 mg/kg twice daily for 3 days)</b> as first-line therapy; alternatives (based on local resistance) are <b>ceftriaxone</b> and <b>azithromycin</b>. <b>Nalidixic acid and cotrimoxazole are no longer recommended</b> due to widespread resistance. <b>Metronidazole</b> is used only when amoebic dysentery is confirmed (trophozoites with ingested RBCs).</p>`,
    app: `"Blood in stool in a child" → presume Shigella → ciprofloxacin (unless local data dictate otherwise).`,
    hy: [
      `Shigella complications: seizures, HUS (S. dysenteriae type 1), rectal prolapse, toxic megacolon.`,
      `Antibiotics are not indicated for suspected STEC (E. coli O157:H7) — increase HUS risk.`,
      `Give zinc and continue feeding.`
    ],
    obj: `WHO first-line treatment for dysentery in children is ciprofloxacin.`,
    ref: `WHO Pocket Book of Hospital Care for Children; Ghai Essential Pediatrics, Ch 11`
  },
  {
    exam: 'USMLE', topic: 'Crohn disease',
    stem: `<p>A 13-year-old boy has had intermittent abdominal pain, non-bloody diarrhea and fatigue for 9 months. His height velocity has slowed and puberty is delayed. Examination shows aphthous oral ulcers and a perianal fistula. Hemoglobin is 10.1 g/dL, albumin 3.0 g/dL, CRP elevated and fecal calprotectin markedly raised.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Ulcerative colitis`, `Irritable bowel syndrome`, `Crohn disease`, `Celiac disease`, `Intestinal tuberculosis`],
    ans: 2,
    exp: `<p><b>Crohn disease</b> in children often presents with <b>growth failure and pubertal delay</b>, abdominal pain, diarrhea, weight loss, <b>perianal disease (fistula, skin tags, abscess)</b> and <b>oral aphthous ulcers</b>. It can involve any part of the GI tract, is <b>transmural</b> with skip lesions and non-caseating granulomas. Raised fecal calprotectin indicates intestinal inflammation. Pediatric first-line induction: <b>exclusive enteral nutrition</b> (as effective as steroids for luminal disease and promotes growth); anti-TNF therapy for perianal fistulizing or high-risk disease.</p><p>Ulcerative colitis presents with bloody diarrhea and continuous colonic involvement without perianal fistulae. In TB-endemic regions, <b>intestinal tuberculosis</b> must be excluded before immunosuppression.</p>`,
    app: `Growth failure + perianal disease + aphthae = Crohn disease; bloody diarrhea + continuous colitis = UC.`,
    hy: [
      `Calprotectin distinguishes inflammatory from functional disorders.`,
      `Very-early-onset IBD (&lt; 6 years): consider monogenic causes (e.g., IL-10 receptor defects).`,
      `UC carries risk of primary sclerosing cholangitis; Crohn carries risk of strictures and fistulae.`
    ],
    obj: `Crohn disease in children presents with growth failure, perianal disease and oral ulcers; exclusive enteral nutrition is first-line induction.`,
    ref: `ECCO/ESPGHAN Guidelines on Pediatric Crohn Disease (2020); Nelson 21e, Part XVII — Inflammatory Bowel Disease`
  },
  {
    exam: 'USMLE', topic: 'Eosinophilic esophagitis',
    stem: `<p>A 12-year-old boy with asthma and allergic rhinitis has had intermittent difficulty swallowing solid foods and two episodes of meat getting "stuck." Endoscopy shows concentric rings, linear furrows and white exudates in the esophagus. Biopsies show more than 15 eosinophils per high-power field.</p><p>Which is an appropriate first-line treatment?</p>`,
    opts: [`Esophageal dilation as the sole treatment`, `Proton pump inhibitor or swallowed topical corticosteroid, or dietary elimination`, `Laparoscopic fundoplication`, `Oral antifungal therapy`, `IV methylprednisolone`],
    ans: 1,
    exp: `<p><b>Eosinophilic esophagitis (EoE)</b> is a chronic, antigen-driven (often food) esophageal disease, common in atopic boys, presenting with <b>dysphagia and food impaction</b> in older children (feeding refusal and vomiting in younger ones). Endoscopy: rings ("trachealization"), furrows, white plaques; diagnosis requires <b>≥ 15 eosinophils/hpf</b>. First-line options: <b>PPI</b>, <b>swallowed topical steroids</b> (budesonide suspension, fluticasone) or <b>dietary elimination</b> (e.g., milk ± wheat elimination). Dupilumab is approved for older children. Dilation treats strictures but not inflammation.</p>`,
    app: `Atopic child + solid food dysphagia/impaction → EoE; treat inflammation (PPI/steroid/diet), not just strictures.`,
    hy: [
      `EoE is the most common cause of food impaction in children.`,
      `Response is confirmed by repeat endoscopy and biopsy.`,
      `Candida esophagitis: plaques but in immunocompromised patients.`
    ],
    obj: `EoE (≥ 15 eosinophils/hpf) is treated with PPI, swallowed topical steroids or elimination diet.`,
    ref: `Nelson 21e, Part XVII — Eosinophilic Esophagitis; AGA/JTF EoE Guidelines (2020)`
  },
  {
    exam: 'PG', topic: 'Rotavirus diarrhea',
    stem: `<p>What is the most common cause of severe dehydrating gastroenteritis in children younger than 5 years worldwide?</p>`,
    opts: [`Norovirus`, `Enterotoxigenic E. coli`, `Rotavirus`, `Vibrio cholerae`],
    ans: 2,
    exp: `<p><b>Rotavirus</b> remains the leading cause of <b>severe dehydrating diarrhea</b> and diarrheal deaths in children under 5 globally, typically affecting children 6–24 months, with vomiting, fever and profuse watery diarrhea, peaking in winter in temperate climates. Introduction of <b>rotavirus vaccines</b> has markedly reduced hospitalizations; in countries with high vaccine coverage, <b>norovirus</b> has become the leading cause of medically attended gastroenteritis.</p>`,
    app: `"Severe dehydrating diarrhea in under-5s globally" → rotavirus; in vaccinated high-income settings → norovirus.`,
    hy: [
      `Rotavirus: double-stranded RNA virus (Reoviridae), villous blunting → osmotic + secretory diarrhea.`,
      `Rotavirus vaccines are oral live vaccines; complete by 8 months (US ACIP).`,
      `Most important treatment: oral rehydration and zinc.`
    ],
    obj: `Rotavirus is the leading cause of severe dehydrating diarrhea in children under 5 worldwide.`,
    ref: `Ghai Essential Pediatrics, Ch 11; Nelson 21e, Part XVI — Rotaviruses`
  }
]);
