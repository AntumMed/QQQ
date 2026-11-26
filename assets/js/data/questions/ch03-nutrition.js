/* Chapter 3 — Nutrition and Malnutrition (original questions) */
PMM.addQuestions(3, [
  {
    exam: 'USMLE', topic: 'Cow\'s milk & iron deficiency',
    stem: `<p>An 18-month-old boy is brought for a routine visit. He is a "picky eater" but drinks about 1.2 liters of whole cow's milk per day from a bottle. He appears pale. Hemoglobin is 8.2 g/dL, MCV 61 fL and RDW 18% (elevated). Stool guaiac test is weakly positive.</p><p>In addition to starting oral iron, which of the following is the most appropriate recommendation?</p>`,
    opts: [`Switch to goat's milk`, `Limit cow's milk to about 400–500 mL/day and wean from the bottle`, `Add a daily multivitamin with vitamin B12`, `Begin a gluten-free diet`, `Refer for upper endoscopy`],
    ans: 1,
    exp: `<p>Excessive cow's milk intake (&gt; 24 oz ≈ 700 mL/day) causes <b>iron-deficiency anemia</b> in toddlers because cow's milk is <b>low in iron</b> with poor bioavailability, displaces iron-rich foods, inhibits iron absorption (calcium, casein) and can cause <b>occult intestinal blood loss</b>. Management: oral elemental iron <b>3 mg/kg/day</b> plus <b>limiting milk to 16–20 oz (~500 mL)/day</b> and weaning from the bottle.</p><p>Goat's milk is also iron-poor (and folate-poor). Endoscopy is unnecessary for a typical dietary history with mild occult blood that resolves when milk is reduced.</p>`,
    app: `Microcytic anemia + high RDW in a toddler + heavy milk intake = iron deficiency. Fix the cause (diet), not just the numbers.`,
    hy: [
      `Whole cow's milk should not be introduced before 12 months.`,
      `Iron deficiency: high RDW, low ferritin, Mentzer index (MCV/RBC) &gt; 13; thalassemia trait: normal RDW, Mentzer &lt; 13.`,
      `Response to iron: reticulocytosis in 3–5 days (peak 5–10 days); Hb rises ~1–2 g/dL in 2–4 weeks.`
    ],
    obj: `Toddlers with iron-deficiency anemia from excess cow's milk need oral iron plus restriction of milk to about 500 mL/day.`,
    ref: `Nelson 21e, Part XX — Iron-Deficiency Anemia; Ghai Essential Pediatrics, Ch 6 & 12`
  },
  {
    exam: 'PG', topic: 'Human vs cow\'s milk',
    stem: `<p>Which constituent is present in a HIGHER concentration in mature human milk than in cow's milk?</p>`,
    opts: [`Protein`, `Casein`, `Lactose`, `Sodium`],
    ans: 2,
    exp: `<p>Mature human milk contains about <b>7 g/dL lactose</b> versus ~4.5–4.8 g/dL in cow's milk. Human milk has <b>less protein</b> (~1 g/dL vs 3.3 g/dL), a whey-predominant profile (whey : casein ≈ 60:40–70:30 vs 20:80 in cow's milk), and <b>less sodium, calcium and phosphorus</b> (lower renal solute load). Human milk also provides lactoferrin, secretory IgA, lysozyme, oligosaccharides and long-chain PUFA (DHA).</p>`,
    app: `Human milk = more lactose, more whey, more PUFA/DHA, more immune factors; cow's milk = more protein, casein, minerals and solute load.`,
    hy: [
      `Energy of both ≈ 67–70 kcal/100 mL.`,
      `Human milk iron is low in amount but ~50% absorbed (cow's milk ~10%).`,
      `Human milk is low in vitamin D and vitamin K — supplement vitamin D 400 IU/day for breastfed infants.`
    ],
    obj: `Human milk has more lactose and whey but less protein, casein and minerals than cow's milk.`,
    ref: `Ghai Essential Pediatrics, Ch 6 Nutrition (Breastfeeding); Nelson 21e, Part V — Feeding Healthy Infants`
  },
  {
    exam: 'Both', topic: 'Severe acute malnutrition — WHO 2023',
    stem: `<p>A 20-month-old girl is brought to a health post with bilateral pitting edema of both feet. Her MUAC is 118 mm. She is alert, has no fever, cough or diarrhea, takes the ready-to-use therapeutic food (RUTF) offered in clinic eagerly, and has no IMCI danger signs.</p><p>According to the 2023 WHO guideline, which is the most appropriate management?</p>`,
    opts: [`Admit for inpatient stabilization with F-75 milk`, `Outpatient management with RUTF and a course of oral amoxicillin`, `IV albumin and furosemide to clear the edema`, `Supplementary feeding only, with review in 3 months`, `Start daily iron and folic acid and review in 2 weeks`],
    ans: 1,
    exp: `<p>Bilateral pitting edema (nutritional edema) classifies her as having <b>severe</b> acute malnutrition regardless of MUAC. Because she is <b>alert, passes the appetite test and has no medical complications or danger signs</b>, she can be managed as an <b>outpatient</b> with <b>RUTF</b> and a routine <b>oral antibiotic (amoxicillin)</b>, with regular follow-up. (WHO 2023 lists edema +++ — generalized — as a reason for inpatient care.)</p><p>Inpatient care with F-75 is reserved for children with poor appetite, medical complications, danger signs or severe (+++) edema. IV albumin and diuretics are harmful. Iron is not started in the acute phase.</p>`,
    app: `Two decisions: (1) Is it severe? (WHZ &lt; −3, MUAC &lt; 115 mm, or bilateral edema). (2) Complicated or not? (appetite test, danger signs, medical problems, severe edema) → inpatient vs outpatient.`,
    hy: [
      `SAM (6–59 mo): WHZ &lt; −3 SD, or MUAC &lt; 115 mm, or bilateral pitting edema.`,
      `Uncomplicated SAM → community/outpatient RUTF + oral amoxicillin.`,
      `WHO 2023 is the first guideline to also cover moderate wasting and infants &lt; 6 months "at risk of poor growth and development".`
    ],
    obj: `Uncomplicated severe acute malnutrition with good appetite is managed as an outpatient with RUTF and oral amoxicillin.`,
    ref: `WHO 2023 guideline on the prevention and management of wasting and nutritional oedema; Nelson 21e, Part V — Malnutrition; Ghai, Ch 6`
  },
  {
    exam: 'PG', topic: 'SAM — stabilization phase',
    stem: `<p>During the stabilization phase of inpatient management of a child with complicated severe acute malnutrition, which of the following should NOT be given?</p>`,
    opts: [`Broad-spectrum antibiotics`, `Iron supplementation`, `Feeds of F-75 every 2–3 hours`, `Treatment to prevent hypoglycemia and hypothermia`],
    ans: 1,
    exp: `<p>In the WHO "10 steps", <b>iron is withheld during stabilization</b> and started in the <b>rehabilitation phase</b> (when the child is gaining weight), because free iron during acute illness can promote bacterial growth and oxidative damage. During stabilization: treat/prevent hypoglycemia, hypothermia and dehydration (cautious ReSoMal), correct electrolytes, treat infection with antibiotics, correct micronutrient deficiencies (except iron) and start cautious feeding with F-75 (~100 kcal/kg/day).</p>`,
    app: `Remember: "No iron in the first phase." Rehabilitation brings F-100/RUTF and iron.`,
    hy: [
      `Hypoglycemia in SAM: blood glucose &lt; 54 mg/dL (3 mmol/L).`,
      `Avoid IV fluids unless shock; rehydrate with ReSoMal (low sodium, high potassium).`,
      `Refeeding syndrome: hypophosphatemia, hypokalemia, hypomagnesemia — start feeds cautiously.`
    ],
    obj: `Iron is not given in the stabilization phase of severe acute malnutrition; it starts during rehabilitation.`,
    ref: `WHO guidelines for the inpatient treatment of severely malnourished children ("10 steps"); Ghai Essential Pediatrics, Ch 6`
  },
  {
    exam: 'USMLE', topic: 'Nutritional rickets',
    stem: `<p>A 14-month-old exclusively breastfed boy with dark skin is evaluated for bowed legs and delayed walking. He has received no vitamin supplements. Examination shows widened wrists, frontal bossing and palpable bumps at the costochondral junctions. Wrist radiographs show cupping and fraying of the metaphyses.</p><p>Which set of laboratory findings is most likely?</p>`,
    opts: [`Calcium ↑, phosphate ↑, ALP normal, PTH ↓`, `Calcium normal/↓, phosphate ↓, ALP ↑, PTH ↑, 25-OH vitamin D ↓`, `Calcium normal, phosphate ↓↓, ALP ↑, PTH normal, 25-OH vitamin D normal`, `Calcium ↓, phosphate ↑, ALP normal, PTH ↑`, `All values normal`],
    ans: 1,
    exp: `<p>Prolonged exclusive breastfeeding without supplementation and dark skin are risk factors for <b>nutritional vitamin D–deficiency rickets</b>. Low vitamin D → reduced calcium absorption → <b>secondary hyperparathyroidism</b> → phosphaturia. Typical labs: <b>calcium low or normal, phosphate low, ALP markedly high, PTH high, 25-OH vitamin D low</b>.</p><p>Very low phosphate with normal PTH and vitamin D is <b>X-linked hypophosphatemic rickets</b> (FGF23 excess). Low calcium with high phosphate and high PTH suggests renal osteodystrophy or pseudohypoparathyroidism.</p>`,
    app: `PTH is the key discriminator: high in calciopenic (vitamin D/calcium) rickets, normal in phosphopenic rickets.`,
    hy: [
      `Earliest radiological sign: widening/fraying of the metaphysis (wrist) — cupping later.`,
      `Prevention: vitamin D 400 IU/day for all breastfed infants from the first days of life.`,
      `Treatment: vitamin D (e.g., 2000 IU/day for ≥ 12 weeks, or stoss therapy) plus adequate calcium.`
    ],
    obj: `Vitamin D–deficiency rickets shows low phosphate, high ALP, high PTH and low 25-OH vitamin D.`,
    ref: `Nelson 21e, Part V — Rickets (Vitamin D Deficiency); Ghai Essential Pediatrics, Ch 7 Micronutrients`
  },
  {
    exam: 'PG', topic: 'Vitamin A deficiency',
    stem: `<p>A 3-year-old child with night blindness has Bitot spots on examination. What is the WHO-recommended treatment schedule for vitamin A?</p>`,
    opts: [`1 lakh IU once only`, `2 lakh IU orally on day 1, day 2 and day 14`, `50,000 IU daily for 2 weeks`, `2 lakh IU intramuscularly once`],
    ans: 1,
    exp: `<p>For xerophthalmia (any stage), WHO recommends oral vitamin A on <b>day 1, day 2 and day 14</b>: <b>2 lakh (200,000) IU for children &gt; 12 months</b>, 1 lakh IU for 6–12 months and 50,000 IU for infants &lt; 6 months. Oral (oil-based) vitamin A is preferred; IM water-miscible form only if severe vomiting or malabsorption.</p>`,
    app: `Learn "1–2–14" for treatment, and the age-based dose (50k / 1 lakh / 2 lakh).`,
    hy: [
      `Earliest symptom: night blindness; earliest sign: conjunctival xerosis.`,
      `WHO xerophthalmia classification: XN, X1A, X1B (Bitot spots), X2, X3A/X3B (keratomalacia), XS, XF.`,
      `Measles: give vitamin A on day 1 and 2 to all children with measles (reduces mortality).`
    ],
    obj: `Xerophthalmia is treated with age-appropriate vitamin A doses on days 1, 2 and 14.`,
    ref: `Ghai Essential Pediatrics, Ch 7 (Vitamin A); Nelson 21e, Part V — Vitamin A Deficiencies and Excess`
  },
  {
    exam: 'USMLE', topic: 'Breastfeeding contraindications',
    stem: `<p>A mother wants to breastfeed her newborn. Which of the following situations is an absolute contraindication to breastfeeding this infant?</p>`,
    opts: [`Mother is a chronic hepatitis B carrier and the infant received HBIG and vaccine`, `Mother has lactational mastitis`, `Infant has classic galactosemia`, `Mother smokes 5 cigarettes per day`, `Mother is CMV-seropositive and the infant was born at term`],
    ans: 2,
    exp: `<p><b>Classic galactosemia</b> (GALT deficiency) in the infant is an absolute contraindication: breast milk contains lactose (glucose + galactose), and the infant needs a lactose-free (soy-based) formula. Other contraindications include infant <b>phenylketonuria</b> (partial breastfeeding allowed with monitoring), maternal <b>HIV</b> in settings with safe replacement feeding (WHO advises breastfeeding with ART where replacement is unsafe), HTLV-1/2, maternal Ebola, active <b>brucellosis</b>, illicit drug use and certain drugs (e.g., chemotherapy, radioactive isotopes).</p><p>Mastitis: continue breastfeeding (it helps drainage). Hepatitis B: breastfeed after HBIG + vaccine. Smoking: discourage smoking but breastfeeding is still recommended. Term infants of CMV-positive mothers can breastfeed.</p>`,
    app: `Separate true contraindications (infant galactosemia, maternal HIV in high-resource settings, HTLV, certain drugs) from conditions where breastfeeding continues (mastitis, hepatitis B/C, most maternal infections).`,
    hy: [
      `Active untreated TB: separate until treated ≥ 2 weeks, but expressed milk can be given.`,
      `HSV lesion on the breast: avoid that breast until healed.`,
      `Maternal varicella around delivery: separate; expressed milk can be given.`
    ],
    obj: `Infant classic galactosemia is an absolute contraindication to breastfeeding; mastitis and hepatitis B are not.`,
    ref: `Nelson 21e, Part V — Feeding Healthy Infants; Ghai Essential Pediatrics, Ch 6; First Aid Step 2 CK — Pediatrics`
  },
  {
    exam: 'USMLE', topic: 'Scurvy',
    stem: `<p>A 4-year-old boy with autism spectrum disorder is evaluated for refusing to walk for 2 weeks. He eats only crackers and processed cheese. Examination shows swollen, bleeding gums, perifollicular hemorrhages and coiled "corkscrew" hairs on his legs. He cries when his legs are moved. Radiographs show generalized osteopenia with a dense metaphyseal line.</p><p>Deficiency of which nutrient is most likely?</p>`,
    opts: [`Vitamin D`, `Vitamin K`, `Vitamin C`, `Thiamine`, `Zinc`],
    ans: 2,
    exp: `<p><b>Scurvy (vitamin C deficiency)</b> impairs collagen synthesis (hydroxylation of proline and lysine), causing <b>gum swelling and bleeding</b>, <b>perifollicular hemorrhages</b>, <b>corkscrew hairs</b>, poor wound healing and <b>subperiosteal hemorrhages</b> that cause painful "pseudoparalysis" (refusal to walk, frog-leg posture). It is now seen mainly in children with very restrictive diets (autism, neurodevelopmental disorders) or infants fed boiled milk.</p><p>Radiographic signs: ground-glass osteopenia, <b>Wimberger ring</b> around the epiphysis, <b>white line of Frankel</b> and <b>Trümmerfeld zone</b>. Treatment: vitamin C 100–300 mg/day.</p>`,
    app: `Restrictive diet + bleeding gums + pseudoparalysis + perifollicular hemorrhage = scurvy.`,
    hy: [
      `Scurvy: Wimberger ring, Frankel line, Pelkan spur, scorbutic rosary (sharp, tender — unlike the rounded rachitic rosary).`,
      `Vitamin K deficiency causes bleeding but no gum hypertrophy or bone pain.`,
      `Screen children with severe food selectivity for vitamin C, vitamin D, iron and zinc deficiency.`
    ],
    obj: `Scurvy presents with gum bleeding, perifollicular hemorrhages and painful pseudoparalysis in children with restricted diets.`,
    ref: `Nelson 21e, Part V — Vitamin C (Ascorbic Acid) Deficiency and Excess; Ghai Essential Pediatrics, Ch 7`
  },
  {
    exam: 'PG', topic: 'Kwashiorkor vs marasmus',
    stem: `<p>Which feature is essential for the diagnosis of kwashiorkor and distinguishes it from marasmus?</p>`,
    opts: [`Severe muscle wasting`, `Bilateral pitting edema`, `Weight below 60% of expected`, `Voracious appetite`],
    ans: 1,
    exp: `<p><b>Edema is essential (sine qua non) for kwashiorkor.</b> Kwashiorkor also features apathy/irritability, "flaky paint" dermatosis, sparse hypopigmented hair (flag sign), moon face, <b>fatty liver (hepatomegaly)</b> and low serum albumin, with relatively preserved subcutaneous fat. <b>Marasmus</b> has severe wasting ("skin and bones", old-man facies), no edema and often a good appetite. In the Wellcome classification, weight 60–80% expected + edema = kwashiorkor; &lt; 60% + edema = marasmic kwashiorkor; &lt; 60% without edema = marasmus.</p>`,
    app: `Remember: edema defines kwashiorkor; wasting defines marasmus.`,
    hy: [
      `Wellcome classification uses weight-for-age and presence of edema.`,
      `Fatty liver in kwashiorkor results from impaired lipoprotein (apo-B) synthesis.`,
      `Kwashiorkor has a higher mortality than marasmus.`
    ],
    obj: `Edema is the defining feature of kwashiorkor.`,
    ref: `Ghai Essential Pediatrics, Ch 6 (Malnutrition); Nelson 21e, Part V — Malnutrition`
  },
  {
    exam: 'USMLE', topic: 'Zinc deficiency',
    stem: `<p>A 7-month-old infant develops a red, scaly, crusted rash around the mouth, eyes, perineum and on the hands and feet shortly after weaning from breast milk to formula. He also has diarrhea, irritability and patchy hair loss. Secondary Candida infection of the skin is present.</p><p>Which of the following is the most likely cause?</p>`,
    opts: [`Biotin deficiency`, `Zinc deficiency`, `Essential fatty acid deficiency`, `Niacin deficiency`, `Seborrheic dermatitis`],
    ans: 1,
    exp: `<p>The triad of <b>periorificial and acral dermatitis, diarrhea and alopecia</b>, beginning after weaning from breast milk, is <b>acrodermatitis enteropathica</b> — an autosomal recessive defect in intestinal zinc uptake (<b>SLC39A4/ZIP4</b>). Breast milk contains a zinc-binding ligand that improves absorption, so symptoms appear on weaning. Serum zinc and alkaline phosphatase (a zinc-dependent enzyme) are low. Lifelong oral zinc produces rapid improvement.</p><p>Biotin deficiency and essential fatty acid deficiency can mimic the rash but lack the weaning link. Niacin deficiency (pellagra) affects sun-exposed skin.</p>`,
    app: `Periorificial + acral rash + diarrhea + alopecia after weaning → zinc.`,
    hy: [
      `Acquired zinc deficiency: preterm infants, malabsorption, prolonged diarrhea, low maternal milk zinc.`,
      `Zinc in diarrhea: 20 mg/day × 10–14 days (10 mg/day if &lt; 6 months) reduces duration and severity.`,
      `Low alkaline phosphatase is a clue to zinc deficiency.`
    ],
    obj: `Acrodermatitis enteropathica (zinc deficiency) presents after weaning with periorificial and acral dermatitis, diarrhea and alopecia.`,
    ref: `Nelson 21e, Part V — Micronutrient Mineral Deficiencies; Ghai Essential Pediatrics, Ch 7`
  }
]);
