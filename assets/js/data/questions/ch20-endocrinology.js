/* Chapter 20 — Pediatric Endocrinology (original questions) */
PMM.addQuestions(20, [
  {
    exam: 'USMLE', topic: 'Congenital hypothyroidism',
    stem: `<p>A 9-day-old girl's newborn screen shows a TSH of 120 µU/mL. On review she has prolonged jaundice, a large anterior fontanelle and an umbilical hernia but is otherwise unremarkable. Confirmatory serum TSH is 95 µU/mL and free T4 is 0.4 ng/dL (low).</p><p>What is the most appropriate next step?</p>`,
    opts: [`Repeat thyroid tests in 4 weeks`, `Start oral levothyroxine 10–15 µg/kg/day immediately`, `Thyroid ultrasound before any treatment`, `Start levothyroxine only if symptoms worsen`, `Give liothyronine (T3) IV`],
    ans: 1,
    exp: `<p><b>Congenital hypothyroidism</b> is one of the most common preventable causes of intellectual disability. Most infants look normal at birth (maternal T4 crosses the placenta); early signs include <b>prolonged jaundice</b>, large posterior/anterior fontanelle, umbilical hernia, constipation, macroglossia and hypotonia. The most common cause is <b>thyroid dysgenesis</b> (ectopic, hypoplastic or absent gland). Once confirmed (high TSH, low FT4), start <b>levothyroxine 10–15 µg/kg/day</b> <b>immediately</b> — ideally within the first 2 weeks of life; imaging (ultrasound/scintigraphy) must <b>not delay</b> treatment. Target FT4 in the upper half of normal and TSH normalization within 2–4 weeks.</p>`,
    app: `Positive newborn screen → confirm with serum TSH/FT4 → treat at once. Never wait for imaging.`,
    hy: [
      `Tablets should be crushed and given with water; avoid soy formula/iron/calcium at the same time.`,
      `Neurodevelopmental outcome depends on early treatment.`,
      `Transient hypothyroidism: maternal antibodies, iodine deficiency/excess, prematurity.`
    ],
    obj: `Confirmed congenital hypothyroidism needs immediate levothyroxine 10–15 µg/kg/day without waiting for imaging.`,
    ref: `ESPE/ENDO-ERN 2020 consensus on congenital hypothyroidism; Nelson 21e, Part XXV — Hypothyroidism; Ghai, Ch 17`
  },
  {
    exam: 'USMLE', topic: 'Congenital adrenal hyperplasia — salt wasting',
    stem: `<p>A 2-week-old boy is brought with poor feeding, vomiting and lethargy. He is hypotensive and dehydrated. His genitalia appear normal, with mild scrotal hyperpigmentation. Laboratory studies show sodium 122 mEq/L, potassium 7.4 mEq/L and glucose 48 mg/dL.</p><p>Which laboratory finding is most likely?</p>`,
    opts: [`Low 17-hydroxyprogesterone`, `Markedly elevated 17-hydroxyprogesterone`, `Elevated serum cortisol`, `Suppressed plasma renin activity`, `Low ACTH`],
    ans: 1,
    exp: `<p>A salt-wasting crisis at <b>1–3 weeks</b> with <b>hyponatremia, hyperkalemia, hypoglycemia</b> and shock suggests <b>congenital adrenal hyperplasia due to 21-hydroxylase deficiency</b> (~95% of CAH). Boys have normal genitalia (perhaps hyperpigmentation), so they present later than girls, who have <b>ambiguous genitalia</b> at birth. Labs: <b>markedly elevated 17-hydroxyprogesterone</b>, low cortisol and aldosterone, high ACTH and renin. Emergency treatment: <b>normal saline bolus, IV dextrose, stress-dose hydrocortisone</b> (50–100 mg/m²), treat hyperkalemia; long-term hydrocortisone, fludrocortisone and salt.</p>`,
    app: `Neonate with shock + low Na + high K + low glucose → adrenal crisis → CAH → 17-OHP.`,
    hy: [
      `Newborn screening for CAH (17-OHP) prevents salt-wasting deaths.`,
      `11β-hydroxylase deficiency: virilization with hypertension (DOC excess).`,
      `17α-hydroxylase deficiency: hypertension, hypokalemia, sexual infantilism.`
    ],
    obj: `Salt-wasting 21-hydroxylase CAH presents at 1–3 weeks with hyponatremia, hyperkalemia and a very high 17-OHP.`,
    ref: `Endocrine Society CAH guideline (2018); Nelson 21e, Part XXV — Congenital Adrenal Hyperplasia; Ghai, Ch 17`
  },
  {
    exam: 'USMLE', topic: 'DKA — ISPAD 2022',
    stem: `<p>A 9-year-old girl with new-onset type 1 diabetes has vomiting, abdominal pain and deep, rapid breathing. Weight is 30 kg. Glucose is 520 mg/dL, venous pH 7.12, bicarbonate 7 mmol/L, β-hydroxybutyrate 5.8 mmol/L, sodium 133 mEq/L and potassium 4.4 mEq/L. She has delayed capillary refill but normal blood pressure. She has received a 10 mL/kg bolus of 0.9% saline over 30 minutes.</p><p>Which is the most appropriate next step, according to ISPAD 2022?</p>`,
    opts: [`IV insulin bolus 0.1 U/kg followed by infusion immediately`, `IV sodium bicarbonate`, `Continue fluid replacement (deficit over 24–48 h) and start an IV insulin infusion at 0.05–0.1 U/kg/h at least 1 hour after fluids began, with potassium in the fluids`, `Subcutaneous insulin glargine and discharge`, `Hypotonic 0.2% saline at 2 × maintenance`],
    ans: 2,
    exp: `<p><b>ISPAD 2022</b> diagnostic criteria for DKA: glucose &gt; 200 mg/dL (11 mmol/L), <b>venous pH &lt; 7.3 or bicarbonate &lt; 18 mmol/L</b>, and ketonemia (β-OHB ≥ 3 mmol/L) or moderate/large ketonuria. Management: initial bolus 10–20 mL/kg 0.9% saline over 20–30 minutes (repeat if needed), then replace the <b>deficit over 24–48 hours</b> with 0.45–0.9% saline; <b>start IV insulin 0.05–0.1 U/kg/h at least 1 hour after starting fluids</b>, <b>without an insulin bolus</b>. Add <b>potassium</b> (40 mmol/L) once K is not elevated and urine output is present, because insulin drives K into cells. Add dextrose when glucose falls to ~250–300 mg/dL. <b>Bicarbonate is not recommended</b> except for life-threatening hyperkalemia or severe cardiac compromise.</p>`,
    app: `DKA sequence: fluids first → insulin infusion (no bolus) after 1 h → potassium early → dextrose when glucose falls → watch for cerebral edema.`,
    hy: [
      `ISPAD 2022 changed the bicarbonate cut-off for DKA from &lt; 15 to &lt; 18 mmol/L.`,
      `Severity: mild pH &lt; 7.3/HCO₃ &lt; 18; moderate pH &lt; 7.2/HCO₃ &lt; 10; severe pH &lt; 7.1/HCO₃ &lt; 5.`,
      `Corrected sodium should rise as glucose falls; a falling sodium is a warning sign for cerebral edema.`
    ],
    obj: `In pediatric DKA, start an insulin infusion (0.05–0.1 U/kg/h, no bolus) at least 1 hour after fluids, with potassium replacement.`,
    ref: `ISPAD Clinical Practice Consensus Guidelines 2022: Diabetic ketoacidosis and hyperglycemic hyperosmolar state; Nelson 21e, Part XXV — Diabetes Mellitus`
  },
  {
    exam: 'USMLE', topic: 'Cerebral edema in DKA',
    stem: `<p>Six hours into treatment for severe DKA, a 7-year-old boy complains of headache, becomes confused and has a heart rate of 58/min with blood pressure 132/88 mm Hg. Glucose has fallen appropriately. Serum sodium has fallen from 136 to 131 mEq/L.</p><p>What is the most appropriate immediate step?</p>`,
    opts: [`Obtain a CT scan before any treatment`, `Give IV mannitol 0.5–1 g/kg (or 3% hypertonic saline) and reduce the fluid rate`, `Increase the insulin infusion rate`, `Give IV sodium bicarbonate`, `Start IV phenytoin`],
    ans: 1,
    exp: `<p>Headache, altered mental status, <b>inappropriate bradycardia and rising blood pressure</b> (Cushing response), and a <b>falling serum sodium</b> during DKA treatment indicate <b>cerebral edema</b> — the leading cause of DKA mortality in children, usually 4–12 hours into therapy. Treat immediately on clinical grounds: <b>IV mannitol 0.5–1 g/kg over 10–15 minutes</b> or <b>3% hypertonic saline 2.5–5 mL/kg</b>, elevate the head of the bed, reduce IV fluid rate, and support the airway. Imaging should <b>not delay</b> treatment.</p>`,
    app: `Any neurological change during DKA treatment → treat as cerebral edema first, image later.`,
    hy: [
      `Risk factors: young age, new-onset diabetes, severe acidosis, high BUN, low PaCO₂, bicarbonate therapy, failure of sodium to rise.`,
      `Avoid insulin boluses and bicarbonate.`,
      `Monitor neurological status hourly.`
    ],
    obj: `Cerebral edema in DKA is treated immediately with mannitol or hypertonic saline without waiting for imaging.`,
    ref: `ISPAD 2022 DKA guideline; Nelson 21e, Part XXV — Diabetes Mellitus`
  },
  {
    exam: 'PG', topic: 'DKA criteria — ISPAD 2022',
    stem: `<p>According to the ISPAD 2022 guidelines, which serum bicarbonate threshold (along with hyperglycemia and ketosis) is used to diagnose diabetic ketoacidosis in children?</p>`,
    opts: [`&lt; 10 mmol/L`, `&lt; 15 mmol/L`, `&lt; 18 mmol/L`, `&lt; 22 mmol/L`],
    ans: 2,
    exp: `<p>ISPAD 2022 defines DKA as <b>hyperglycemia (&gt; 11 mmol/L, ≈ 200 mg/dL)</b>, <b>venous pH &lt; 7.3 or serum bicarbonate &lt; 18 mmol/L</b>, and <b>ketonemia (β-OHB ≥ 3 mmol/L)</b> or moderate/large ketonuria. The bicarbonate threshold was raised from the previous <b>&lt; 15 mmol/L</b>. Older review books may still quote 15.</p>`,
    app: `Updated numbers frequently appear in exams: DKA bicarbonate &lt; 18 (new), pH &lt; 7.3.`,
    hy: [
      `ISPAD 2022 also recommends initial fluid boluses over 20–30 minutes.`,
      `HHS: glucose &gt; 600 mg/dL, osmolality &gt; 320, minimal ketosis, pH &gt; 7.25–7.3.`,
      `ISPAD 2022 HbA1c target for children with type 1 diabetes: &lt; 7.0% (53 mmol/mol).`
    ],
    obj: `ISPAD 2022: DKA is diagnosed with pH &lt; 7.3 or bicarbonate &lt; 18 mmol/L, plus hyperglycemia and ketosis.`,
    ref: `ISPAD Clinical Practice Consensus Guidelines 2022 (Pediatr Diabetes 2022;23:835–856)`
  },
  {
    exam: 'USMLE', topic: 'Central precocious puberty in a boy',
    stem: `<p>A 5-year-old boy has developed pubic hair and penile enlargement over the past 6 months, with rapid growth (height velocity 10 cm/year). Testicular volume is 6 mL bilaterally. Bone age is 8 years. A GnRH stimulation test shows a pubertal LH response.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Reassurance; this is a normal variant`, `MRI of the brain`, `Testicular ultrasound for a Leydig cell tumor`, `17-hydroxyprogesterone level only`, `Start testosterone therapy`],
    ans: 1,
    exp: `<p>Puberty before age <b>9 in boys</b> (8 in girls) is precocious. <b>Bilateral testicular enlargement (&gt; 4 mL)</b> with a <b>pubertal LH response</b> indicates <b>central (gonadotropin-dependent) precocious puberty</b>. Unlike girls (mostly idiopathic), boys with CPP frequently have a <b>CNS lesion</b> — e.g., <b>hypothalamic hamartoma</b>, tumors, hydrocephalus — so <b>brain MRI</b> is required. Treatment: <b>GnRH agonist</b> (leuprolide, triptorelin) to halt progression and preserve adult height.</p><p>Peripheral (gonadotropin-independent) puberty in boys shows <b>prepubertal testes</b> (CAH, adrenal tumor) or a <b>unilateral enlarged testis</b> (Leydig cell tumor), with suppressed LH.</p>`,
    app: `Testes size is the key: bilateral enlargement → central → MRI; small testes → adrenal/exogenous; one big testis → Leydig tumor.`,
    hy: [
      `Hypothalamic hamartoma: gelastic (laughing) seizures + CPP.`,
      `McCune–Albright and familial male-limited precocious puberty (testotoxicosis) are peripheral causes.`,
      `Untreated precocious puberty → early epiphyseal fusion → short adult stature.`
    ],
    obj: `Central precocious puberty in boys requires brain MRI because CNS lesions are common.`,
    ref: `Nelson 21e, Part XXV — Disorders of Pubertal Development; Ghai Essential Pediatrics, Ch 17`
  },
  {
    exam: 'PG', topic: 'McCune–Albright syndrome',
    stem: `<p>A 4-year-old girl has vaginal bleeding, breast development, large café-au-lait macules with irregular "coast of Maine" borders and a history of a pathological femur fracture from polyostotic fibrous dysplasia. What is the underlying molecular defect?</p>`,
    opts: [`Germline NF1 mutation`, `Postzygotic activating mutation of GNAS (Gsα)`, `Loss-of-function mutation in KISS1R`, `Trisomy of chromosome 8`],
    ans: 1,
    exp: `<p><b>McCune–Albright syndrome</b>: triad of <b>peripheral (gonadotropin-independent) precocious puberty</b> (autonomous ovarian cysts), <b>café-au-lait macules with irregular "coast of Maine" borders</b>, and <b>polyostotic fibrous dysplasia</b>. Caused by a <b>postzygotic (somatic mosaic) activating mutation of GNAS</b>, constitutively activating Gsα–cAMP signalling. Other endocrinopathies: hyperthyroidism, GH excess, Cushing syndrome, phosphate wasting. LH/FSH are suppressed.</p><p>NF1 café-au-lait spots have smooth "coast of California" borders.</p>`,
    app: `Precocious puberty + irregular café-au-lait + bone lesions = McCune–Albright (GNAS mosaic).`,
    hy: [
      `Treatment of precocity: aromatase inhibitors (letrozole) or tamoxifen.`,
      `Mosaicism explains the variable, unilateral distribution.`,
      `NF1: ≥ 6 café-au-lait spots, axillary freckling, Lisch nodules, neurofibromas, optic glioma.`
    ],
    obj: `McCune–Albright syndrome results from a mosaic activating GNAS mutation causing peripheral precocious puberty, irregular café-au-lait macules and fibrous dysplasia.`,
    ref: `Ghai Essential Pediatrics, Ch 17; Nelson 21e, Part XXV — Precocious Puberty`
  },
  {
    exam: 'USMLE', topic: 'Kallmann syndrome',
    stem: `<p>A 16-year-old boy is evaluated for absent pubertal development. He is of normal height for his family, has a eunuchoid body habitus and cannot smell coffee or perfume. Testes are 2 mL bilaterally. LH, FSH and testosterone are all low. MRI of the pituitary is normal.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Klinefelter syndrome`, `Constitutional delay of puberty`, `Kallmann syndrome`, `Primary testicular failure from mumps`, `Prolactinoma`],
    ans: 2,
    exp: `<p><b>Hypogonadotropic hypogonadism</b> (low LH/FSH and testosterone) with <b>anosmia or hyposmia</b> indicates <b>Kallmann syndrome</b> — failure of GnRH neurons to migrate from the olfactory placode to the hypothalamus (e.g., ANOS1/KAL1, X-linked; FGFR1). Other features: midline defects (cleft lip/palate), renal agenesis, synkinesia. Treatment: <b>testosterone</b> for virilization; <b>pulsatile GnRH or gonadotropins</b> for fertility.</p><p>Constitutional delay also has low gonadotropins, but smell is normal and bone age is delayed. Klinefelter has <b>high</b> gonadotropins.</p>`,
    app: `Delayed puberty: check LH/FSH. High → gonadal failure (Klinefelter, Turner). Low → central (constitutional delay vs Kallmann — ask about smell).`,
    hy: [
      `Delayed puberty: no testicular enlargement by 14 (boys) or no breast development by 13 (girls).`,
      `Distinguishing CDGP from isolated hypogonadotropic hypogonadism can be difficult; anosmia is a key clue.`,
      `Prolactinoma: hypogonadotropic hypogonadism with galactorrhea/headache and an abnormal MRI.`
    ],
    obj: `Kallmann syndrome is hypogonadotropic hypogonadism with anosmia.`,
    ref: `Nelson 21e, Part XXV — Hypofunction of the Testes; Ghai Essential Pediatrics, Ch 17`
  },
  {
    exam: 'USMLE', topic: 'Nephrogenic diabetes insipidus',
    stem: `<p>A 7-month-old boy has failure to thrive, irritability, constipation and recurrent fevers. He wets many diapers and prefers water to milk. Serum sodium is 156 mEq/L, serum osmolality 318 mOsm/kg and urine osmolality 90 mOsm/kg. After desmopressin administration, urine osmolality remains 95 mOsm/kg. His maternal uncle had a similar illness.</p><p>Which is the most appropriate long-term treatment?</p>`,
    opts: [`Intranasal desmopressin`, `Thiazide diuretic with a low-solute diet and free access to water`, `Fluid restriction`, `Demeclocycline`, `Hydrocortisone`],
    ans: 1,
    exp: `<p>Hypernatremia with inappropriately <b>dilute urine</b> that <b>does not concentrate after desmopressin</b> indicates <b>nephrogenic diabetes insipidus</b>. In an infant boy with an affected maternal uncle this is most likely <b>X-linked (AVPR2 mutation)</b>; autosomal forms involve AQP2. Management: <b>free access to water</b>, a <b>low-solute (low-sodium, adequate-calorie) diet</b>, and <b>thiazide diuretics</b> (paradoxically reduce urine output by inducing mild volume depletion and increasing proximal reabsorption), often with amiloride or an NSAID (indomethacin).</p><p>Central DI responds to desmopressin. Demeclocycline causes nephrogenic DI (used for SIADH).</p>`,
    app: `Polyuria + hypernatremia + dilute urine → DI. Response to desmopressin? Yes → central; No → nephrogenic.`,
    hy: [
      `Lithium is the most common acquired cause of nephrogenic DI.`,
      `Central DI in children: craniopharyngioma, LCH, germinoma, post-neurosurgery.`,
      `Infants with DI present with fever, irritability, FTT and dehydration rather than polyuria.`
    ],
    obj: `Nephrogenic DI (no response to desmopressin) is treated with free water access, a low-solute diet and thiazides.`,
    ref: `Nelson 21e, Part XXII — Nephrogenic Diabetes Insipidus; Part XXV — Diabetes Insipidus; Ghai, Ch 17`
  },
  {
    exam: 'PG', topic: 'Type 1 diabetes — glycemic target',
    stem: `<p>According to ISPAD 2022 guidelines, what HbA1c target is recommended for most children and adolescents with type 1 diabetes who have access to comprehensive care?</p>`,
    opts: [`&lt; 6.0%`, `&lt; 7.0%`, `&lt; 8.0%`, `&lt; 9.0%`],
    ans: 1,
    exp: `<p><b>ISPAD 2022</b> recommends an HbA1c target of <b>&lt; 7.0% (53 mmol/mol)</b> for children, adolescents and young adults with type 1 diabetes who have access to comprehensive care, together with CGM targets of <b>time in range (70–180 mg/dL) &gt; 70%</b> and time below range (&lt; 70 mg/dL) &lt; 4%. A lower target (&lt; 6.5%) may be appropriate during the honeymoon phase or with advanced technologies, provided hypoglycemia is avoided. ADA also recommends &lt; 7% for most children.</p>`,
    app: `Current pediatric T1D targets: HbA1c &lt; 7%, TIR &gt; 70%, TBR &lt; 4%.`,
    hy: [
      `Screen for celiac disease and thyroid disease at diagnosis and periodically.`,
      `Hypoglycemia treatment: 0.3 g/kg fast-acting glucose; glucagon for severe hypoglycemia.`,
      `Autoantibodies: GAD65, IA-2, insulin (IAA), ZnT8.`
    ],
    obj: `ISPAD 2022 recommends an HbA1c target of &lt; 7.0% for children with type 1 diabetes.`,
    ref: `ISPAD Clinical Practice Consensus Guidelines 2022: Glycemic targets and glucose monitoring`
  }
]);
