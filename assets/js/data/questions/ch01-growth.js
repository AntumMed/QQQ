/* Chapter 1 — Normal and Abnormal Growth (original questions) */
PMM.addQuestions(1, [
  {
    exam: 'USMLE', topic: 'Short stature — constitutional delay',
    stem: `<p>A 14-year-old boy is brought to the clinic because he is the shortest boy in his class. He is healthy, eats well, and has no chronic symptoms. His height has tracked along the 3rd percentile since age 3 years, with a growth velocity of 5 cm/year. His father had his growth spurt at age 17 and is now of average height. Examination shows Tanner stage 1 genitalia and no dysmorphic features. Bone age is 11.5 years.</p><p>Which of the following is the most likely diagnosis?</p>`,
    opts: [`Familial short stature`, `Constitutional delay of growth and puberty`, `Growth hormone deficiency`, `Primary hypothyroidism`, `Celiac disease`],
    ans: 1,
    exp: `<p>This boy has a <b>normal growth velocity</b>, height that has tracked a low but stable percentile, <b>delayed puberty</b>, a <b>bone age delayed</b> relative to chronological age, and a family history of a "late bloomer" — the classic picture of <b>constitutional delay of growth and puberty (CDGP)</b>. Because bone age is delayed, he has more growth remaining, and final adult height is usually within the genetic target.</p><p><b>Familial short stature</b> also shows normal velocity, but bone age equals chronological age, puberty is on time, and parents are short. <b>GH deficiency</b> and <b>hypothyroidism</b> cause a <i>falling</i> growth velocity (crossing percentiles) with delayed bone age; hypothyroid children are typically overweight for height. <b>Celiac disease</b> causes poor weight gain first, then poor linear growth.</p>`,
    app: `Ask three questions: (1) Is growth velocity normal? (2) Where is bone age relative to chronological age? (3) What is the family pattern? Normal velocity + delayed bone age + late-bloomer parent = CDGP.`,
    hy: [
      `Normal velocity, BA = CA, short parents → familial short stature (adult height short but appropriate).`,
      `Normal velocity, BA &lt; CA, delayed puberty, late-bloomer parent → constitutional delay (adult height normal).`,
      `Falling velocity with weight preserved → endocrine cause (hypothyroidism, GH deficiency, Cushing).`,
      `Falling velocity with weight falling first → nutritional / systemic disease (celiac, IBD, CKD).`
    ],
    obj: `Constitutional delay is recognised by normal growth velocity, delayed bone age and delayed puberty with a positive family history; reassurance is the usual management.`,
    ref: `Nelson 21e, Part II — Assessment of Growth; Ghai Essential Pediatrics, Ch 2 (Short stature); First Aid Step 2 CK — Pediatrics: Growth`
  },
  {
    exam: 'PG', topic: 'Weight gain',
    stem: `<p>A healthy term infant weighs 3.0 kg at birth. Assuming normal growth, what is the expected weight at 1 year of age?</p>`,
    opts: [`6 kg`, `7.5 kg`, `9 kg`, `12 kg`],
    ans: 2,
    exp: `<p>Birth weight is regained by 10 days, <b>doubles by about 5 months</b>, <b>triples by 1 year</b>, and quadruples by about 2 years. 3.0 kg × 3 = <b>9 kg</b>. Thereafter children gain roughly 2 kg/year until puberty.</p>`,
    app: `Memorise the "double–triple–quadruple" rule (5 months – 1 year – 2 years) and apply it to the birth weight given.`,
    hy: [
      `Weight loss up to 7–10% in the first week is physiological; birth weight is regained by 10–14 days.`,
      `Weight gain: ~25–30 g/day in the first 3 months.`,
      `Weight formula (Weech) for 1–6 years: age (y) × 2 + 8 kg.`
    ],
    obj: `Birth weight doubles at ~5 months, triples at 1 year and quadruples at 2 years.`,
    ref: `Ghai Essential Pediatrics, Ch 2 Normal Growth; Nelson 21e, Part II — Assessment of Growth`
  },
  {
    exam: 'PG', topic: 'Head circumference',
    stem: `<p>A term neonate has a head circumference of 35 cm at birth. If growth is normal, what head circumference is expected at 12 months?</p>`,
    opts: [`40 cm`, `45 cm`, `48 cm`, `52 cm`],
    ans: 1,
    exp: `<p>Head circumference increases about <b>2 cm/month for the first 3 months</b>, 1 cm/month from 4–6 months and 0.5 cm/month from 6–12 months — a total gain of about <b>12 cm in the first year</b>. 35 + 12 ≈ <b>45–47 cm</b>; 45 cm is the best answer. HC reaches ~48–49 cm by 2 years (about 90% of adult size by age 2 years — reflecting brain growth).</p>`,
    app: `Use the 2-1-0.5 cm/month rule for the three quarters of the first year, then add to the birth value.`,
    hy: [
      `At birth, HC (33–35 cm) exceeds chest circumference by ~2–3 cm; they become equal at about 9–12 months.`,
      `Anterior fontanelle closes by 12–18 months; posterior by 2–3 months.`,
      `HC &gt; 2 SD (or crossing percentiles upward) → evaluate for hydrocephalus; HC &lt; −3 SD → severe microcephaly.`
    ],
    obj: `Head circumference grows about 12 cm in the first year, reaching ~45–47 cm at 12 months.`,
    ref: `Ghai Essential Pediatrics, Ch 2; Nelson 21e, Part II — Assessment of Growth`
  },
  {
    exam: 'USMLE', topic: 'Failure to thrive',
    stem: `<p>A 9-month-old girl is evaluated because her weight has fallen from the 50th to below the 5th percentile over 4 months. Length is at the 40th percentile and head circumference at the 50th percentile. She was born at term without complications. Her mother recently returned to work and the infant is cared for by several relatives. Examination shows an alert, interactive infant with decreased subcutaneous fat and no other abnormalities. Developmental milestones are appropriate.</p><p>Which of the following is the most appropriate next step in management?</p>`,
    opts: [`Sweat chloride test`, `Upper endoscopy with small-bowel biopsy`, `Growth hormone stimulation testing`, `Detailed dietary history with observation of feeding and a calorie count`, `Serum IGF-1 and karyotype`],
    ans: 3,
    exp: `<p>Weight has fallen first while length and head circumference are preserved — the pattern of <b>inadequate caloric intake</b>, the most common cause of failure to thrive (FTT). A change in caregiving arrangements supports a psychosocial/feeding cause. The first step is a <b>thorough feeding history, observed feeding and calorie count</b>, often with a dietitian; extensive laboratory testing has very low yield when history and examination do not suggest organic disease.</p><p>Sweat chloride (cystic fibrosis) or endoscopy (celiac disease) would be considered if there were steatorrhea, recurrent infections or other clues. GH testing and karyotype evaluate <i>short stature</i>, not isolated weight faltering.</p>`,
    app: `Look at which parameter fell first: weight first → intake/absorption problem; length first → endocrine/genetic; head circumference first → CNS problem. Then choose the least invasive, highest-yield step.`,
    hy: [
      `FTT: weight &lt; 2nd percentile, or weight crossing ≥ 2 major percentile lines.`,
      `Most FTT is non-organic (inadequate intake); limited screening labs only if history/exam suggest disease.`,
      `Hospitalisation is reserved for severe malnutrition, safety concerns or failure of outpatient management.`
    ],
    obj: `In weight-predominant growth faltering, a detailed feeding history and observed feeding come before laboratory testing.`,
    ref: `Nelson 21e, Part II — Failure to Thrive (Growth faltering); First Aid Step 2 CK — Pediatrics: Growth`
  },
  {
    exam: 'USMLE', topic: 'Short stature — endocrine',
    stem: `<p>An 8-year-old girl is brought for evaluation of short stature. Over the past 2 years her height has fallen from the 50th to the 10th percentile, while her weight has risen from the 50th to the 75th percentile. Her mother says she is tired, always cold and has been constipated. Her school grades have declined. Examination shows dry skin and delayed relaxation of the ankle reflexes. Bone age is 5 years.</p><p>Which of the following is the most appropriate next step?</p>`,
    opts: [`Serum TSH and free T4`, `Karyotype analysis`, `24-hour urinary free cortisol`, `Tissue transglutaminase IgA`, `MRI of the pituitary`],
    ans: 0,
    exp: `<p>A child who is <b>gaining weight while falling off the height curve</b> has an endocrine cause until proven otherwise. Fatigue, cold intolerance, constipation, dry skin, slow-relaxing reflexes, declining school performance and a markedly <b>delayed bone age</b> indicate <b>acquired (juvenile) hypothyroidism</b>, most often Hashimoto thyroiditis. Measure <b>TSH and free T4</b>.</p><p>Cushing syndrome also causes weight gain with growth failure, but the symptoms here are hypothyroid. Celiac disease causes weight loss before height loss. Karyotype is for Turner syndrome (normal bone age, dysmorphic features). Pituitary MRI follows biochemical confirmation of a central cause.</p>`,
    app: `Plot weight vs height: if weight is maintained or increasing while height falls, think endocrine (hypothyroidism, GH deficiency, glucocorticoid excess).`,
    hy: [
      `Acquired hypothyroidism: growth failure, delayed bone age, weight gain, delayed puberty (occasionally precocious puberty — Van Wyk–Grumbach).`,
      `Hashimoto thyroiditis is the most common cause of acquired hypothyroidism in children (anti-TPO antibodies).`,
      `Treatment with levothyroxine leads to catch-up growth.`
    ],
    obj: `Falling height velocity with preserved/increasing weight suggests an endocrine cause; hypothyroidism is screened with TSH and free T4.`,
    ref: `Nelson 21e, Part XXV — Hypothyroidism; Ghai Essential Pediatrics, Ch 17; First Aid Step 2 CK — Endocrinology`
  },
  {
    exam: 'PG', topic: 'Body proportions',
    stem: `<p>At what age does the upper segment : lower segment (US:LS) ratio normally reach about 1.0?</p>`,
    opts: [`At birth`, `3 years`, `7–10 years`, `After completion of puberty only`],
    ans: 2,
    exp: `<p>The US:LS ratio is about <b>1.7 at birth</b>, ~1.3 at 3 years and reaches <b>1.0 at around 7–10 years</b>; after puberty it falls slightly below 1 (~0.9–0.95) because the limbs grow more.</p><p>A persistently <b>high</b> ratio (short limbs) suggests achondroplasia, rickets or untreated hypothyroidism; a <b>low</b> ratio (long limbs) suggests Marfan syndrome, Klinefelter syndrome or hypogonadism (eunuchoid proportions).</p>`,
    app: `Remember 1.7 → 1.3 → 1.0 (birth → 3 y → 7–10 y). Then link abnormal ratios to disproportionate short stature.`,
    hy: [
      `Increased US:LS: achondroplasia, rickets, hypothyroidism (short-limbed).`,
      `Decreased US:LS: Marfan, Klinefelter, hypogonadism, homocystinuria.`,
      `Arm span exceeds height after about 10–12 years in boys.`
    ],
    obj: `US:LS ratio is 1.7 at birth and reaches 1.0 by 7–10 years; deviations indicate disproportionate growth.`,
    ref: `Ghai Essential Pediatrics, Ch 2; Nelson 21e, Part II — Assessment of Growth`
  },
  {
    exam: 'USMLE', topic: 'Short stature — Turner syndrome',
    stem: `<p>An 11-year-old girl is evaluated for short stature. Her height is below the 3rd percentile, and her growth velocity has been 3.5 cm/year for the past 2 years. She had lymphedema of the feet as a newborn. Examination shows a low posterior hairline, broad chest with widely spaced nipples, increased carrying angle at the elbows and Tanner stage 1 breasts. Blood pressure in the right arm is 128/80 mm Hg, and femoral pulses are weak.</p><p>Which of the following is the most appropriate test to confirm the diagnosis?</p>`,
    opts: [`Serum IGF-1`, `Bone age radiograph`, `Peripheral blood karyotype`, `Serum estradiol`, `Pelvic ultrasonography`],
    ans: 2,
    exp: `<p>Short stature, a history of <b>congenital lymphedema</b>, low hairline, shield chest, cubitus valgus, absent pubertal development and signs of <b>coarctation of the aorta</b> point to <b>Turner syndrome (45,X or mosaic)</b>. Diagnosis is confirmed by <b>karyotype</b> (count at least 30 cells to detect mosaicism). Any short girl with unexplained short stature should have a karyotype even without dysmorphic features.</p><p>After diagnosis: echocardiography (bicuspid aortic valve, coarctation), renal ultrasound (horseshoe kidney), thyroid and celiac screening, and audiology. Growth hormone improves adult height; estrogen replacement is started for puberty.</p>`,
    app: `Unexplained short stature in a girl → think Turner and order a karyotype. Associated cardiac and renal anomalies are tested for after the diagnosis.`,
    hy: [
      `Most common cardiac lesion: bicuspid aortic valve; coarctation also common.`,
      `Most common renal anomaly: horseshoe kidney.`,
      `Streak gonads → primary ovarian insufficiency with high FSH/LH.`,
      `If Y-chromosome material is present → gonadectomy (gonadoblastoma risk).`
    ],
    obj: `Turner syndrome must be excluded with a karyotype in any girl with unexplained short stature.`,
    ref: `Nelson 21e, Part IX — Chromosomal disorders / Part XXV — Turner syndrome; Ghai Essential Pediatrics, Ch 22; First Aid Step 2 CK — Pediatrics`
  },
  {
    exam: 'PG', topic: 'Bone age',
    stem: `<p>Which ossification centre is normally present at birth in a term neonate and can be used as a radiological marker of fetal maturity?</p>`,
    opts: [`Capitate`, `Distal femoral epiphysis`, `Head of radius`, `Pisiform`],
    ans: 1,
    exp: `<p>The <b>distal femoral epiphysis</b> (and usually the proximal tibial epiphysis) appears at about <b>36–40 weeks of gestation</b>, so its presence on a knee radiograph indicates a term infant. The capitate and hamate appear in the first months after birth; the head of the radius at ~5 years; the pisiform is the last carpal bone to ossify (~9–12 years).</p><p>For children 1–13 years, bone age is usually assessed from an <b>X-ray of the left hand and wrist</b> (Greulich–Pyle atlas or Tanner–Whitehouse method).</p>`,
    app: `Link the age group to the radiograph: newborn → knee; 1–13 years → left hand and wrist; adolescents → iliac crest (Risser) and elbow.`,
    hy: [
      `Carpal bones appear in a predictable order: capitate first, pisiform last.`,
      `Delayed bone age: hypothyroidism, GH deficiency, constitutional delay, malnutrition.`,
      `Advanced bone age: precocious puberty, CAH, obesity, hyperthyroidism.`
    ],
    obj: `The distal femoral epiphysis is present at term birth; bone age in children is read from the left hand and wrist.`,
    ref: `Ghai Essential Pediatrics, Ch 2 (Bone age); Nelson 21e, Part II — Assessment of Growth`
  },
  {
    exam: 'Both', topic: 'Anthropometric indices',
    stem: `<p>A 3-year-old boy from a low-income family is assessed in a nutrition camp. His length-for-age z-score is −2.6, weight-for-length z-score is −0.6 and mid-upper-arm circumference is 140 mm. He has no edema.</p><p>Which of the following best describes his nutritional status according to WHO growth standards?</p>`,
    opts: [`Stunted, not wasted`, `Wasted and stunted`, `Severe acute malnutrition`, `Moderate acute malnutrition`, `Normal nutritional status`],
    ans: 0,
    exp: `<p><b>Height/length-for-age &lt; −2 SD = stunting</b>, which reflects <b>chronic</b> (long-standing) undernutrition. <b>Weight-for-height &lt; −2 SD = wasting</b>, reflecting <b>acute</b> undernutrition. This child has a length-for-age z of −2.6 (stunted) but a normal weight-for-length (−0.6) and MUAC (140 mm), so he is <b>stunted but not wasted</b>.</p><p>Severe acute malnutrition (WHO) requires WHZ &lt; −3, MUAC &lt; 115 mm or bilateral pitting edema; moderate wasting is WHZ −2 to −3 or MUAC 115–124 mm.</p>`,
    app: `Match each index to what it measures: height-for-age = chronic; weight-for-height and MUAC = acute; weight-for-age = composite (underweight).`,
    hy: [
      `Stunting (HAZ &lt; −2) = chronic malnutrition; wasting (WHZ &lt; −2) = acute malnutrition; underweight (WAZ &lt; −2) = composite.`,
      `MUAC is useful from 6–59 months; &lt; 115 mm = severe wasting.`,
      `WHO standards are based on the Multicentre Growth Reference Study (breastfed children from six countries).`
    ],
    obj: `Height-for-age identifies chronic undernutrition (stunting); weight-for-height and MUAC identify acute undernutrition (wasting).`,
    ref: `WHO Child Growth Standards; WHO 2023 guideline on wasting and nutritional oedema; Ghai Essential Pediatrics, Ch 2 & 6`
  },
  {
    exam: 'USMLE', topic: 'Mid-parental height',
    stem: `<p>A 10-year-old boy is brought because his parents are worried about his height. His father is 175 cm tall and his mother 160 cm tall. His height has followed the 25th percentile since infancy, with normal growth velocity. Bone age equals chronological age.</p><p>What is his approximate genetic target (mid-parental) height?</p>`,
    opts: [`161 cm`, `167.5 cm`, `174 cm`, `181 cm`, `188 cm`],
    ans: 2,
    exp: `<p>Mid-parental height for a <b>boy = (father's height + mother's height + 13 cm) ÷ 2</b>; for a girl, subtract 13 cm instead. (175 + 160 + 13) ÷ 2 = <b>174 cm</b>. The target range is ± ~8.5 cm (2 SD).</p><p>A child tracking a stable percentile that is consistent with parental heights, with normal velocity and a bone age equal to chronological age, has normal variant growth; reassurance and monitoring are appropriate.</p>`,
    app: `Add 13 cm to the mother's height for a boy (or subtract 13 cm from the father's for a girl), average the two, and give ± 8.5 cm as the target range.`,
    hy: [
      `Boy: (F + M + 13)/2; Girl: (F + M − 13)/2.`,
      `A child whose projected height falls outside the target range warrants evaluation.`,
      `Normal prepubertal height velocity is about 5–6 cm/year; &lt; 4 cm/year warrants evaluation.`
    ],
    obj: `Mid-parental height is calculated by adjusting the opposite-sex parent's height by 13 cm and averaging.`,
    ref: `Nelson 21e, Part II — Assessment of Growth; Ghai Essential Pediatrics, Ch 2`
  }
]);
