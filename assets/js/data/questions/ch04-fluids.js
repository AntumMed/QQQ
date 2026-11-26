/* Chapter 4 — Fluid and Electrolyte Disturbances (original questions) */
PMM.addQuestions(4, [
  {
    exam: 'USMLE', topic: 'Maintenance fluids — Holliday–Segar',
    stem: `<p>A 25-kg, 8-year-old girl is kept nil by mouth after an appendectomy. She has normal renal function and no ongoing losses.</p><p>What is her daily maintenance fluid requirement according to the Holliday–Segar method?</p>`,
    opts: [`1250 mL/day`, `1400 mL/day`, `1600 mL/day`, `1850 mL/day`, `2500 mL/day`],
    ans: 2,
    exp: `<p><b>Holliday–Segar (100/50/20 rule):</b> 100 mL/kg for the first 10 kg + 50 mL/kg for the next 10 kg + 20 mL/kg for each kg above 20 kg. For 25 kg: 1000 + 500 + (5 × 20 = 100) = <b>1600 mL/day</b> (≈ 65 mL/h). The hourly "4-2-1 rule" gives the same: 40 + 20 + 5 = 65 mL/h.</p>`,
    app: `Split the weight into 10 + 10 + remainder and apply 100–50–20. Check with 4–2–1 per hour.`,
    hy: [
      `4-2-1 rule: 4 mL/kg/h (first 10 kg) + 2 mL/kg/h (next 10 kg) + 1 mL/kg/h (each kg &gt; 20).`,
      `Adjust for fever (+12% per °C above 38), ongoing losses, SIADH risk, renal or cardiac failure.`,
      `Maximum usually capped at about 2.4 L/day (100 mL/h).`
    ],
    obj: `Maintenance fluids are calculated with the 100/50/20 (Holliday–Segar) rule.`,
    ref: `Nelson 21e, Part VI — Maintenance and Replacement Therapy; Ghai Essential Pediatrics, Ch 5`
  },
  {
    exam: 'USMLE', topic: 'Maintenance fluid composition',
    stem: `<p>A 4-year-old boy with pneumonia is admitted and cannot drink adequately. Serum sodium is 136 mEq/L, potassium 4.0 mEq/L and creatinine normal. IV maintenance fluids are to be started.</p><p>According to current AAP recommendations, which is the most appropriate fluid?</p>`,
    opts: [`5% dextrose in water`, `5% dextrose with 0.2% NaCl (N/5)`, `5% dextrose with 0.45% NaCl and no potassium`, `5% dextrose with 0.9% NaCl (or balanced crystalloid) with 20 mEq/L KCl`, `3% hypertonic saline`],
    ans: 3,
    exp: `<p>The <b>2018 AAP clinical practice guideline</b> recommends <b>isotonic</b> maintenance fluids (with appropriate <b>KCl and dextrose</b>) for patients aged 28 days to 18 years, because hypotonic fluids significantly increase the risk of <b>hospital-acquired hyponatremia</b>. Acutely ill children (pneumonia, meningitis, postoperative, pain, nausea) have non-osmotic ADH release, so free water is retained. Exceptions: neonates &lt; 28 days, and children with neurosurgical disorders, congenital or acquired heart disease, liver disease, renal dysfunction, diabetes insipidus or burns.</p>`,
    app: `"Sick child + IV maintenance fluids" → isotonic with dextrose and potassium, unless an exclusion applies.`,
    hy: [
      `Hospital-acquired hyponatremia can cause hyponatremic encephalopathy and death.`,
      `Monitor serum sodium and weight daily on IV fluids.`,
      `Hypotonic fluid (e.g., D5 0.2% NaCl) was the historical standard derived from Holliday–Segar.`
    ],
    obj: `Isotonic maintenance fluids with dextrose and KCl are recommended for most hospitalized children.`,
    ref: `AAP Clinical Practice Guideline: Maintenance Intravenous Fluids in Children (Pediatrics 2018); Nelson 21e, Part VI`
  },
  {
    exam: 'PG', topic: 'WHO Plan C',
    stem: `<p>An 8-month-old infant with acute watery diarrhea is lethargic, with sunken eyes, very slow skin pinch and inability to drink. Per WHO Plan C, how should IV Ringer lactate (100 mL/kg) be given?</p>`,
    opts: [`30 mL/kg in 30 minutes, then 70 mL/kg in 2½ hours`, `30 mL/kg in 1 hour, then 70 mL/kg in 5 hours`, `20 mL/kg over 15 minutes, repeated up to 60 mL/kg`, `100 mL/kg evenly over 24 hours`],
    ans: 1,
    exp: `<p>This infant has <b>severe dehydration</b> (lethargic, sunken eyes, skin pinch goes back very slowly, unable to drink). WHO Plan C: Ringer lactate (or normal saline) 100 mL/kg — for <b>infants &lt; 12 months: 30 mL/kg in 1 hour, then 70 mL/kg in 5 hours</b>; for <b>children 12 months–5 years: 30 mL/kg in 30 minutes, then 70 mL/kg in 2½ hours</b>. Repeat the first portion once if radial pulse remains weak. Start ORS (~5 mL/kg/h) as soon as the child can drink.</p><p>Note: children with <b>severe acute malnutrition</b> are managed differently (slow, low-sodium rehydration).</p>`,
    app: `Infants get the slower schedule (1 h + 5 h = 6 h total); older children the faster one (30 min + 2½ h = 3 h).`,
    hy: [
      `Plan A: no dehydration — home ORS, zinc, continued feeding.`,
      `Plan B: some dehydration — 75 mL/kg ORS over 4 hours.`,
      `Plan C: severe dehydration — IV 100 mL/kg Ringer lactate.`
    ],
    obj: `WHO Plan C gives 100 mL/kg Ringer lactate: 30 then 70 mL/kg over 6 h in infants and 3 h in older children.`,
    ref: `WHO/IMNCI — Treatment of Diarrhoea; Ghai Essential Pediatrics, Ch 5 & 11`
  },
  {
    exam: 'PG', topic: 'Low-osmolarity ORS',
    stem: `<p>What is the sodium concentration of WHO reduced-osmolarity oral rehydration solution?</p>`,
    opts: [`45 mmol/L`, `60 mmol/L`, `75 mmol/L`, `90 mmol/L`],
    ans: 2,
    exp: `<p>WHO/UNICEF <b>reduced-osmolarity ORS</b> (since 2002): sodium <b>75 mmol/L</b>, glucose 75 mmol/L, chloride 65, potassium 20, citrate 10 mmol/L; <b>total osmolarity 245 mOsm/L</b>. The older standard ORS had sodium 90 mmol/L and osmolarity 311 mOsm/L. Reduced osmolarity lowers stool output, vomiting and the need for IV fluids. Equimolar glucose and sodium optimise coupled Na–glucose transport (SGLT1).</p>`,
    app: `Remember "75–75–245" (Na, glucose, total osmolarity).`,
    hy: [
      `ReSoMal (for severe malnutrition): sodium 45 mmol/L, higher potassium.`,
      `Zinc 20 mg/day × 14 days (10 mg if &lt; 6 months) with ORS.`,
      `Continue feeding during diarrhea; avoid antimotility drugs in children.`
    ],
    obj: `Reduced-osmolarity ORS contains 75 mmol/L sodium and 75 mmol/L glucose with 245 mOsm/L total osmolarity.`,
    ref: `Ghai Essential Pediatrics, Ch 5 & 11 (Acute diarrhea); WHO Treatment of Diarrhoea manual`
  },
  {
    exam: 'USMLE', topic: 'Hypernatremic dehydration',
    stem: `<p>A 6-month-old boy with 4 days of diarrhea is admitted with doughy skin and irritability. Serum sodium is 168 mEq/L. He receives a 20 mL/kg normal saline bolus and is then started on 0.2% NaCl at a high rate. Six hours later he has a generalized tonic-clonic seizure. Repeat sodium is 149 mEq/L. Glucose is normal.</p><p>Which of the following is the most likely cause of the seizure?</p>`,
    opts: [`Central pontine myelinolysis`, `Cerebral edema from too rapid correction of hypernatremia`, `Hypocalcemia`, `Cerebral venous sinus thrombosis from dehydration`, `Febrile seizure`],
    ans: 1,
    exp: `<p>In chronic hypernatremia, brain cells generate <b>idiogenic osmoles</b> to preserve their volume. If serum sodium falls rapidly (here 19 mEq/L in 6 hours), water moves into brain cells → <b>cerebral edema and seizures</b>. Sodium should fall by <b>no more than 10–12 mEq/L per 24 hours</b>, with the deficit usually replaced over ~48 hours.</p><p>Central pontine (osmotic demyelination) follows rapid correction of <i>hyponatremia</i>. Sinus thrombosis can complicate hypernatremic dehydration but would not be explained by the timing with rapid correction.</p>`,
    app: `Direction matters: rapid lowering of high sodium → cerebral edema; rapid raising of low sodium → osmotic demyelination.`,
    hy: [
      `Hypernatremic dehydration: skin feels "doughy", shock appears late (ECF relatively preserved).`,
      `Target sodium fall ≤ 10–12 mEq/L/24 h (≈ 0.5 mEq/L/h).`,
      `Hyponatremia correction limit: ≤ 8–10 mEq/L/24 h; symptomatic hyponatremia → 3% saline 2 mL/kg bolus.`
    ],
    obj: `Rapid correction of hypernatremia causes cerebral edema; lower sodium by no more than 10–12 mEq/L/day.`,
    ref: `Nelson 21e, Part VI — Electrolyte and Acid–Base Disorders (Sodium); Ghai Essential Pediatrics, Ch 5`
  },
  {
    exam: 'USMLE', topic: 'Hyperkalemia',
    stem: `<p>A 5-year-old boy with acute kidney injury after a diarrheal illness has a serum potassium of 7.6 mEq/L. ECG shows tall peaked T waves and widened QRS complexes.</p><p>Which is the most appropriate immediate treatment?</p>`,
    opts: [`Oral sodium polystyrene sulfonate`, `IV calcium gluconate`, `IV furosemide`, `Urgent hemodialysis before any medication`, `IV sodium bicarbonate as sole therapy`],
    ans: 1,
    exp: `<p>Hyperkalemia with ECG changes is an emergency. The first step is <b>IV calcium gluconate (10%, 0.5–1 mL/kg over 5–10 minutes with ECG monitoring)</b> to <b>stabilize the cardiac membrane</b> — it acts within minutes but does not lower potassium. Then <b>shift potassium into cells</b> (IV insulin with glucose, nebulized salbutamol, ± sodium bicarbonate if acidotic), and finally <b>remove potassium</b> (loop diuretics, potassium binders, dialysis).</p>`,
    app: `"Stabilize → shift → remove." With ECG changes, calcium comes first.`,
    hy: [
      `ECG sequence: peaked T → prolonged PR/flattened P → wide QRS → sine wave → VF/asystole.`,
      `Pseudohyperkalemia: hemolyzed heel-prick samples are common in infants — repeat before treating if ECG is normal.`,
      `Calcium chloride gives more calcium but is irritant; use a central line if possible.`
    ],
    obj: `In hyperkalemia with ECG changes, IV calcium is given first to stabilize the myocardium.`,
    ref: `Nelson 21e, Part VI — Potassium; PALS (AHA 2025); Ghai Essential Pediatrics, Ch 5`
  },
  {
    exam: 'PG', topic: 'Pyloric stenosis — acid–base',
    stem: `<p>A 5-week-old boy has had projectile non-bilious vomiting for 1 week. Which acid–base and electrolyte pattern is expected?</p>`,
    opts: [`Hyperchloremic metabolic acidosis with hyperkalemia`, `Hypochloremic, hypokalemic metabolic alkalosis`, `High anion gap metabolic acidosis`, `Respiratory alkalosis with hypernatremia`],
    ans: 1,
    exp: `<p>Persistent vomiting of gastric contents in <b>infantile hypertrophic pyloric stenosis</b> causes loss of HCl → <b>hypochloremic metabolic alkalosis</b>. Volume depletion activates aldosterone → renal potassium loss (<b>hypokalemia</b>). Eventually the kidney reabsorbs sodium in exchange for H⁺ — <b>paradoxical aciduria</b>. Correct fluid and electrolytes (e.g., 0.9% saline boluses then D5 0.45–0.9% NaCl with KCl after urine output) <b>before</b> pyloromyotomy, because post-operative alkalosis can cause apnea.</p>`,
    app: `Gastric loss = H⁺ and Cl⁻ loss → alkalosis; volume loss → aldosterone → K⁺ loss.`,
    hy: [
      `Surgery is not an emergency; fix the alkalosis first (target HCO₃ &lt; 30, Cl &gt; 100).`,
      `Ultrasound: pyloric muscle thickness ≥ 3–4 mm, length ≥ 14–16 mm.`,
      `Associated with erythromycin/azithromycin exposure in the first 2 weeks of life.`
    ],
    obj: `Pyloric stenosis causes hypochloremic hypokalemic metabolic alkalosis with paradoxical aciduria.`,
    ref: `Nelson 21e, Part XVII — Pyloric Stenosis; Ghai Essential Pediatrics, Ch 5 & 11`
  },
  {
    exam: 'USMLE', topic: 'Oral rehydration',
    stem: `<p>A 2-year-old girl has had vomiting and watery diarrhea for 2 days. She is alert but thirsty, has dry mucous membranes, slightly sunken eyes and capillary refill of 2.5 seconds. She vomited twice in the past 4 hours. Weight loss is estimated at 6%.</p><p>Which is the most appropriate management?</p>`,
    opts: [`IV normal saline bolus 20 mL/kg and admission`, `Oral rehydration solution in small frequent amounts, with a single dose of oral ondansetron`, `Clear juices and soda until vomiting stops`, `Loperamide and a BRAT diet`, `Nil by mouth for 12 hours, then ORS`],
    ans: 1,
    exp: `<p>She has <b>mild to moderate dehydration</b> (3–9%). <b>Oral rehydration therapy</b> is first-line and as effective as IV fluids: ~50–100 mL/kg of ORS over 3–4 hours in small, frequent amounts (5 mL every 1–2 minutes). A single dose of <b>oral ondansetron</b> reduces vomiting and the need for IV fluids. Continue age-appropriate feeding once rehydrated.</p><p>Juices and soda are hyperosmolar and worsen diarrhea. Antimotility agents are contraindicated in young children. Prolonged fasting is unnecessary.</p>`,
    app: `Estimate severity from clinical signs; if not severe and the child can drink, choose oral rehydration (± ondansetron).`,
    hy: [
      `Best single signs of dehydration: prolonged capillary refill, abnormal skin turgor, abnormal respiratory pattern.`,
      `Nasogastric ORS is an alternative to IV when oral intake fails.`,
      `Severe dehydration or shock → IV isotonic boluses.`
    ],
    obj: `Mild–moderate dehydration is treated with oral rehydration solution, with ondansetron for vomiting.`,
    ref: `Nelson 21e, Part XVII — Acute Gastroenteritis in Children; First Aid Step 2 CK — Pediatrics`
  },
  {
    exam: 'PG', topic: 'Zinc in diarrhea',
    stem: `<p>A 10-month-old child presents with acute watery diarrhea and some dehydration. What is the recommended zinc supplementation?</p>`,
    opts: [`10 mg/day for 5 days`, `20 mg/day for 14 days`, `20 mg/day for 3 days`, `50 mg/day for 7 days`],
    ans: 1,
    exp: `<p>WHO/UNICEF recommend zinc for all children with diarrhea: <b>20 mg/day for 10–14 days for children ≥ 6 months</b> and <b>10 mg/day for infants &lt; 6 months</b>. Zinc reduces the duration and severity of the current episode and the incidence of diarrhea in the following 2–3 months.</p>`,
    app: `"Twenty for fourteen" (≥ 6 months); half the dose below 6 months.`,
    hy: [
      `Zinc + low-osmolarity ORS are the two cornerstones of diarrhea management.`,
      `Antibiotics only for dysentery, suspected cholera with severe dehydration, or associated infections.`,
      `Persistent diarrhea = ≥ 14 days.`
    ],
    obj: `Children ≥ 6 months with diarrhea receive zinc 20 mg/day for 10–14 days.`,
    ref: `WHO/UNICEF Joint Statement on Clinical Management of Acute Diarrhoea; Ghai Essential Pediatrics, Ch 11`
  },
  {
    exam: 'USMLE', topic: 'Anion gap',
    stem: `<p>A 14-month-old with 5 days of profuse watery diarrhea has the following serum values: Na 136 mEq/L, K 3.1 mEq/L, Cl 114 mEq/L, HCO₃ 12 mEq/L. Arterial pH is 7.24 with PaCO₂ 27 mm Hg.</p><p>Which of the following best describes this acid–base disturbance?</p>`,
    opts: [`High anion gap metabolic acidosis from lactic acidosis`, `Normal anion gap (hyperchloremic) metabolic acidosis from bicarbonate loss in stool`, `Metabolic alkalosis with respiratory compensation`, `Mixed metabolic acidosis and respiratory acidosis`, `High anion gap metabolic acidosis from ketosis`],
    ans: 1,
    exp: `<p>Anion gap = Na − (Cl + HCO₃) = 136 − (114 + 12) = <b>10 (normal)</b>. Low bicarbonate with high chloride = <b>normal anion gap (hyperchloremic) metabolic acidosis</b>, typical of <b>bicarbonate loss in diarrheal stool</b>. Expected PaCO₂ (Winter's formula) = 1.5 × 12 + 8 ± 2 = 24–28 mm Hg; the measured 27 indicates appropriate respiratory compensation, so there is no additional respiratory disorder.</p>`,
    app: `Always calculate the anion gap, then check compensation with Winter's formula.`,
    hy: [
      `Normal AG acidosis: diarrhea, renal tubular acidosis, ureteral diversion, saline excess.`,
      `High AG acidosis: DKA, lactic acidosis, uremia, toxins (methanol, ethylene glycol, salicylates), inborn errors.`,
      `Urine anion gap negative in diarrhea (NH₄⁺ excretion intact), positive in distal RTA.`
    ],
    obj: `Diarrhea causes a normal anion gap (hyperchloremic) metabolic acidosis through stool bicarbonate loss.`,
    ref: `Nelson 21e, Part VI — Acid–Base Balance; Ghai Essential Pediatrics, Ch 5`
  }
]);
