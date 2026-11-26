/* Chapter 12 — Diseases of Newborn (original questions) */
PMM.addQuestions(12, [
  {
    exam: 'USMLE', topic: 'Respiratory distress syndrome',
    stem: `<p>A boy born at 29 weeks of gestation to a mother who did not receive antenatal corticosteroids develops tachypnea, grunting, nasal flaring and subcostal retractions within minutes of birth. Oxygen requirement is rising. Chest radiograph shows bilateral diffuse reticulogranular ("ground-glass") opacities with air bronchograms and low lung volumes.</p><p>Which is the most appropriate management?</p>`,
    opts: [`Broad-spectrum antibiotics alone`, `Inhaled nitric oxide`, `CPAP, and surfactant administration if oxygen requirement remains high`, `Furosemide and fluid restriction`, `High-dose dexamethasone`],
    ans: 2,
    exp: `<p>Respiratory distress shortly after birth in a preterm infant with a <b>ground-glass appearance, air bronchograms and low lung volumes</b> indicates <b>neonatal respiratory distress syndrome (RDS)</b> from <b>surfactant deficiency</b>. Current management (European Consensus 2022): stabilize on <b>CPAP</b> from birth and give <b>surfactant</b> (preferably by less invasive methods — LISA/MIST) if FiO₂ needs exceed about 0.30 on CPAP. Antibiotics are often started until sepsis is excluded (GBS pneumonia can mimic RDS), but they do not treat RDS.</p><p><b>Antenatal corticosteroids</b> (betamethasone) to mothers at risk of preterm delivery &lt; 34 weeks reduce RDS, IVH and mortality.</p>`,
    app: `Preterm + early respiratory distress + ground glass = RDS → CPAP ± surfactant.`,
    hy: [
      `Surfactant is produced by type II pneumocytes from ~24 weeks; adequate by ~35 weeks.`,
      `Lecithin/sphingomyelin ratio &gt; 2 indicates lung maturity.`,
      `Risk factors: prematurity, maternal diabetes (insulin delays surfactant), male sex, C-section without labor.`
    ],
    obj: `RDS in preterm infants is managed with CPAP and surfactant when oxygen needs remain high.`,
    ref: `European Consensus Guidelines on the Management of RDS (2022); Nelson 21e, Part XI — Respiratory Distress Syndrome; Ghai, Ch 8`
  },
  {
    exam: 'USMLE', topic: 'Transient tachypnea of the newborn',
    stem: `<p>A term infant delivered by elective cesarean section without labor develops a respiratory rate of 80/min with mild retractions at 1 hour of age. He needs 25% oxygen. Chest radiograph shows prominent perihilar streaking and fluid in the horizontal fissure, with normal lung volumes.</p><p>What is the most likely diagnosis?</p>`,
    opts: [`Transient tachypnea of the newborn`, `Respiratory distress syndrome`, `Meconium aspiration syndrome`, `Congenital diaphragmatic hernia`, `Group B streptococcal pneumonia`],
    ans: 0,
    exp: `<p><b>Transient tachypnea of the newborn (TTN)</b> results from <b>delayed clearance of fetal lung fluid</b>, typically in term infants born by <b>cesarean section without labor</b> (absent catecholamine-driven fluid absorption), infants of diabetic mothers and those born rapidly. Radiograph: <b>perihilar streaking, fluid in the fissures</b>, normal or increased lung volumes. It resolves within <b>24–72 hours</b> with supportive care (oxygen, CPAP if needed).</p>`,
    app: `Term + elective C-section + mild distress + "wet" lung fissures = TTN.`,
    hy: [
      `RDS: preterm, low volumes, ground-glass, air bronchograms.`,
      `MAS: post-term, meconium, patchy infiltrates with hyperinflation.`,
      `Persisting or worsening distress beyond 72 h → reconsider diagnosis (sepsis, CHD).`
    ],
    obj: `TTN is delayed lung fluid clearance in term infants after cesarean birth and resolves in 24–72 h.`,
    ref: `Nelson 21e, Part XI — Transient Tachypnea of the Newborn; Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'USMLE', topic: 'Jaundice in the first 24 hours',
    stem: `<p>An 18-hour-old term infant born to a mother with blood group O positive is noted to be visibly jaundiced to the chest. The infant is feeding well and is otherwise well-appearing.</p><p>Which is the most appropriate next step?</p>`,
    opts: [`Reassure; physiological jaundice is common`, `Stop breastfeeding for 48 hours`, `Measure total serum bilirubin and perform blood group and direct antiglobulin (Coombs) test on the infant`, `Expose the infant to sunlight at home`, `Start phenobarbital`],
    ans: 2,
    exp: `<p><b>Jaundice in the first 24 hours is always pathological</b>, most often due to <b>hemolysis</b> (ABO or Rh isoimmunization, G6PD deficiency, spherocytosis) or sepsis. Measure <b>total serum bilirubin</b> immediately and plot it against the hour-specific thresholds, and obtain the infant's <b>blood group and DAT</b> (mother is group O → risk of ABO incompatibility if the infant is A or B). Under AAP 2022, jaundice in the first 24 h warrants a bilirubin measurement as soon as possible.</p>`,
    app: `"Jaundice &lt; 24 h = pathological" → TSB + DAT + blood group; consider hemolysis and sepsis.`,
    hy: [
      `Physiological jaundice: appears after 24 h, peaks day 3–5 (term), TSB rises &lt; 5 mg/dL/day.`,
      `ABO incompatibility: mother O, baby A or B; usually milder than Rh disease; spherocytes on smear.`,
      `Visual assessment of jaundice is unreliable — measure TcB or TSB.`
    ],
    obj: `Jaundice in the first 24 hours requires immediate TSB measurement and evaluation for hemolysis.`,
    ref: `AAP Clinical Practice Guideline: Management of Hyperbilirubinemia in the Newborn Infant ≥ 35 Weeks (2022); Ghai, Ch 8`
  },
  {
    exam: 'PG', topic: 'AAP 2022 — neurotoxicity risk factors',
    stem: `<p>Under the AAP 2022 hyperbilirubinemia guideline, phototherapy thresholds are lowered when a "hyperbilirubinemia neurotoxicity risk factor" is present. Which of the following is one of these risk factors?</p>`,
    opts: [`Exclusive breastfeeding`, `East Asian ancestry`, `Serum albumin below 3.0 g/dL`, `Male sex`],
    ans: 2,
    exp: `<p>The AAP 2022 guideline distinguishes risk factors for developing hyperbilirubinemia from <b>neurotoxicity risk factors</b>, which lower phototherapy and exchange thresholds: <b>gestational age &lt; 38 weeks</b>, <b>albumin &lt; 3.0 g/dL</b>, <b>isoimmune hemolytic disease (positive DAT), G6PD deficiency or other hemolysis</b>, <b>sepsis</b>, and <b>significant clinical instability</b> in the previous 24 hours. Exclusive breastfeeding and East Asian ancestry increase the risk of <i>developing</i> hyperbilirubinemia, but are not neurotoxicity risk factors.</p><p>The guideline also <b>raised phototherapy thresholds</b> slightly, replaced risk zones with the difference from the threshold, and introduced <b>"escalation of care"</b> when TSB reaches within <b>2 mg/dL of the exchange threshold</b> (urgent NICU admission, intensive phototherapy, IV hydration, preparation for exchange transfusion).</p>`,
    app: `Ask: "Does this factor make bilirubin more toxic to the brain?" (low albumin, hemolysis, sepsis, prematurity, instability) vs "does it raise the bilirubin?"`,
    hy: [
      `Thresholds depend on gestational age, hour of life and neurotoxicity risk factors.`,
      `Confirm TcB with TSB if TcB ≥ 15 mg/dL or within 3 mg/dL of the phototherapy threshold.`,
      `Do not supplement breastfed infants with water or dextrose to prevent jaundice.`
    ],
    obj: `AAP 2022 neurotoxicity risk factors include GA &lt; 38 wk, albumin &lt; 3.0 g/dL, isoimmune or other hemolysis, sepsis and clinical instability.`,
    ref: `AAP Clinical Practice Guideline Revision: Management of Hyperbilirubinemia in the Newborn Infant 35 or More Weeks of Gestation (Pediatrics 2022)`
  },
  {
    exam: 'USMLE', topic: 'Necrotizing enterocolitis',
    stem: `<p>A 12-day-old girl born at 28 weeks, now on full enteral formula feeds, develops feeding intolerance with bilious residuals, abdominal distension and bloody stools. She has temperature instability and apnea. Abdominal radiograph shows bubbly lucencies in the bowel wall; there is no free air.</p><p>Which is the most appropriate initial management?</p>`,
    opts: [`Increase feeds and add probiotics`, `Stop feeds, nasogastric decompression, IV fluids and broad-spectrum antibiotics`, `Immediate laparotomy`, `Contrast enema`, `Oral vancomycin`],
    ans: 1,
    exp: `<p><b>Necrotizing enterocolitis (NEC)</b> typically affects <b>preterm, formula-fed infants</b> in the 2nd–3rd weeks of life. <b>Pneumatosis intestinalis</b> on radiograph confirms the diagnosis (Bell stage II). Management: <b>stop enteral feeds (NPO), orogastric decompression, IV fluids/TPN and broad-spectrum IV antibiotics</b> for 7–14 days, with serial abdominal radiographs. <b>Surgery</b> is indicated for <b>perforation (pneumoperitoneum)</b> or clinical deterioration despite medical therapy.</p><p>Portal venous gas indicates more severe disease. Contrast enema is contraindicated.</p>`,
    app: `Preterm + feeding intolerance + bloody stools + pneumatosis = NEC → "NPO, NG, antibiotics"; operate only for perforation/deterioration.`,
    hy: [
      `Breast milk (mother's or donor) is the most effective prevention.`,
      `Most commonly affects the terminal ileum and ascending colon.`,
      `Late complication: intestinal strictures; short bowel after resection.`
    ],
    obj: `NEC without perforation is managed medically with NPO, gastric decompression, IV fluids and antibiotics.`,
    ref: `Nelson 21e, Part XI — Necrotizing Enterocolitis; Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'PG', topic: 'Neonatal sepsis — organisms in South Asia',
    stem: `<p>In neonatal units in India and other South Asian countries, which group of organisms predominates as the cause of neonatal sepsis?</p>`,
    opts: [`Group B Streptococcus and Listeria monocytogenes`, `Gram-negative bacilli (Klebsiella, E. coli) and Staphylococcus aureus`, `Candida albicans`, `Herpes simplex virus`],
    ans: 1,
    exp: `<p>Unlike Western countries — where <b>group B Streptococcus</b> and <b>E. coli</b> dominate early-onset sepsis — neonatal sepsis in India and South Asia is mainly caused by <b>gram-negative bacilli (Klebsiella pneumoniae, E. coli, Acinetobacter, Pseudomonas)</b> and <b>Staphylococcus aureus</b>, with high rates of multidrug resistance. Ghai notes E. coli, S. aureus and Klebsiella as predominant, with Acinetobacter, Pseudomonas and coagulase-negative staphylococci important in hospital-acquired infection.</p>`,
    app: `Empirical antibiotic choice depends on local organisms and resistance — know the regional pattern.`,
    hy: [
      `Early-onset sepsis (&lt; 72 h): maternal genital tract organisms; late-onset (≥ 72 h): hospital/community organisms.`,
      `Blood culture is the gold standard; always obtain before antibiotics.`,
      `Empirical therapy (India): ampicillin + gentamicin for community-acquired; adjust to local antibiogram in hospital-acquired.`
    ],
    obj: `Gram-negative bacilli (Klebsiella, E. coli) and S. aureus predominate in neonatal sepsis in South Asia.`,
    ref: `Ghai Essential Pediatrics, Ch 8 (Neonatal sepsis); Nelson 21e, Part XI — Infections of the Neonatal Infant`
  },
  {
    exam: 'USMLE', topic: 'Neonatal hypoglycemia',
    stem: `<p>A 4.5-kg term infant of a mother with poorly controlled gestational diabetes becomes jittery at 2 hours of age and has a brief seizure. Bedside glucose is 22 mg/dL.</p><p>What is the most appropriate immediate treatment?</p>`,
    opts: [`Oral formula feed and recheck in 1 hour`, `IV bolus of 10% dextrose 2 mL/kg followed by a continuous dextrose infusion`, `IV 50% dextrose 1 mL/kg`, `IM glucagon only`, `Oral dextrose gel only`],
    ans: 1,
    exp: `<p>Infants of diabetic mothers develop hypoglycemia from <b>fetal hyperinsulinism</b> (maternal hyperglycemia → fetal β-cell hyperplasia). <b>Symptomatic hypoglycemia (especially seizures)</b> requires <b>IV 10% dextrose 2 mL/kg (200 mg/kg)</b> over a few minutes, followed by a <b>continuous infusion of ~6–8 mg/kg/min</b>, adjusting to keep glucose above target. Higher concentrations (D25, D50) are avoided peripherally in neonates (hyperosmolar, rebound hypoglycemia, phlebitis).</p><p>Feeding or buccal dextrose gel is appropriate for <b>asymptomatic</b> mild hypoglycemia.</p>`,
    app: `Symptomatic neonatal hypoglycemia → IV D10 2 mL/kg + infusion. Asymptomatic → feed ± dextrose gel and recheck.`,
    hy: [
      `Other IDM problems: macrosomia, polycythemia, hypocalcemia, RDS, hypertrophic cardiomyopathy, caudal regression, small left colon.`,
      `Glucose infusion rate (mg/kg/min) = (% dextrose × mL/h) ÷ (6 × weight in kg).`,
      `Persistent need for GIR &gt; 8–10 mg/kg/min suggests hyperinsulinism.`
    ],
    obj: `Symptomatic neonatal hypoglycemia is treated with IV D10 2 mL/kg followed by a dextrose infusion.`,
    ref: `Nelson 21e, Part XI — Hypoglycemia / Infants of Diabetic Mothers; Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'USMLE', topic: 'Subgaleal hemorrhage',
    stem: `<p>Four hours after a difficult vacuum-assisted delivery, a term infant develops a diffuse, boggy, fluctuant scalp swelling that crosses the suture lines and extends to the nape of the neck. The infant is pale with a heart rate of 185/min and capillary refill of 4 seconds. Hematocrit has fallen from 55% to 38%.</p><p>What is the most likely diagnosis?</p>`,
    opts: [`Caput succedaneum`, `Cephalohematoma`, `Subgaleal hemorrhage`, `Epidural hematoma`, `Encephalocele`],
    ans: 2,
    exp: `<p><b>Subgaleal hemorrhage</b> is bleeding into the loose space between the epicranial aponeurosis (galea) and periosteum, often after <b>vacuum extraction</b>. Because this space is large, the swelling is fluctuant, <b>crosses sutures</b>, extends to the neck and ears, and can hold a large proportion of the infant's blood volume, causing <b>hypovolemic shock</b> and consumptive coagulopathy. It requires close monitoring, volume replacement, blood products and correction of coagulopathy.</p><p><b>Caput</b>: soft-tissue edema present at birth, crosses sutures, resolves in days. <b>Cephalohematoma</b>: subperiosteal, <b>does not cross sutures</b>, appears hours after birth, resolves over weeks (may cause jaundice).</p>`,
    app: `Ask: does it cross sutures? Is the infant hemodynamically unstable? Crosses sutures + shock = subgaleal.`,
    hy: [
      `Cephalohematoma: limited by sutures; may calcify; can cause hyperbilirubinemia.`,
      `Caput: present at birth, pitting edema, crosses sutures, benign.`,
      `Monitor head circumference — each 1 cm increase may represent ~40 mL of blood.`
    ],
    obj: `Subgaleal hemorrhage crosses sutures and can cause life-threatening hypovolemic shock after vacuum delivery.`,
    ref: `Nelson 21e, Part XI — Birth Injury; Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'PG', topic: 'Brachial plexus injury',
    stem: `<p>After a shoulder dystocia, a newborn holds the right arm adducted and internally rotated at the shoulder, with the elbow extended, forearm pronated and wrist flexed. Grasp reflex is present. Which nerve roots are injured?</p>`,
    opts: [`C5–C6`, `C7 only`, `C8–T1`, `C5–T1`],
    ans: 0,
    exp: `<p>This is <b>Erb (Erb–Duchenne) palsy</b> — injury to the <b>upper trunk (C5–C6)</b> — producing the "<b>waiter's tip</b>" posture: shoulder adducted and internally rotated, elbow extended, forearm pronated, wrist flexed. The <b>Moro reflex is asymmetric</b> but the <b>grasp reflex is preserved</b>. Most infants recover within weeks to months; physiotherapy prevents contractures.</p><p><b>Klumpke palsy (C8–T1)</b> causes a "claw hand" with absent grasp and may include ipsilateral <b>Horner syndrome</b> (T1 sympathetic fibers). Involvement of C5–T1 causes a completely flaccid arm.</p>`,
    app: `Upper roots (C5–6) → shoulder/elbow; lower roots (C8–T1) → hand (± Horner).`,
    hy: [
      `C3–C5 involvement can cause phrenic nerve palsy (elevated hemidiaphragm).`,
      `Clavicle fracture is the most common birth fracture (asymmetric Moro, crepitus).`,
      `Refer for surgical evaluation if no biceps recovery by 3–6 months.`
    ],
    obj: `Erb palsy (C5–C6) produces the waiter's tip posture with preserved grasp.`,
    ref: `Ghai Essential Pediatrics, Ch 8 (Birth injuries); Nelson 21e, Part XI — Peripheral Nerve Injuries`
  },
  {
    exam: 'USMLE', topic: 'PPHN',
    stem: `<p>A post-term infant born through meconium-stained fluid has severe hypoxemia despite 100% oxygen. Pre-ductal (right hand) SpO₂ is 94% and post-ductal (foot) SpO₂ is 78%. Echocardiography shows a structurally normal heart with right-to-left shunting across the ductus arteriosus and foramen ovale.</p><p>Which therapy specifically targets the underlying pathophysiology?</p>`,
    opts: [`Prostaglandin E₁ infusion`, `Indomethacin`, `Inhaled nitric oxide`, `Propranolol`, `Furosemide`],
    ans: 2,
    exp: `<p>A <b>pre-/post-ductal saturation difference &gt; 10%</b> with a structurally normal heart and right-to-left shunting indicates <b>persistent pulmonary hypertension of the newborn (PPHN)</b> — failure of pulmonary vascular resistance to fall after birth, often associated with meconium aspiration, sepsis, asphyxia or CDH. Management: optimal ventilation and oxygenation (avoid hypoxia/acidosis), surfactant if parenchymal disease, maintain systemic BP, and the selective pulmonary vasodilator <b>inhaled nitric oxide</b>. ECMO for refractory cases.</p><p>PGE₁ keeps the ductus open for ductal-dependent heart lesions. Indomethacin closes a PDA.</p>`,
    app: `Pre/post-ductal gap + normal heart = PPHN → iNO.`,
    hy: [
      `Maternal SSRI use late in pregnancy and NSAID use are associated with PPHN.`,
      `Hyperoxia test: PaO₂ fails to rise in cyanotic CHD; may rise variably in PPHN.`,
      `Sildenafil and milrinone are adjuncts when iNO is unavailable or insufficient.`
    ],
    obj: `PPHN shows a pre-/post-ductal SpO₂ gap with a normal heart and is treated with inhaled nitric oxide.`,
    ref: `Nelson 21e, Part XI — Persistent Pulmonary Hypertension of the Newborn; Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'USMLE', topic: 'Hypoxic-ischemic encephalopathy',
    stem: `<p>A 39-week infant is born after a uterine rupture. Apgar scores are 1, 2 and 4 at 1, 5 and 10 minutes. Umbilical arterial pH is 6.85 with a base deficit of 18 mEq/L. At 2 hours of age he is lethargic and hypotonic with weak suck and exaggerated reflexes, and has a clinical seizure.</p><p>Which intervention improves neurodevelopmental outcome in this infant?</p>`,
    opts: [`Prophylactic high-dose phenobarbital alone`, `Therapeutic hypothermia (33.5°C for 72 hours) started within 6 hours of birth`, `Hyperventilation to a PaCO₂ of 25 mm Hg`, `Routine IV sodium bicarbonate`, `High-dose dexamethasone`],
    ans: 1,
    exp: `<p>This infant has <b>moderate–severe hypoxic-ischemic encephalopathy (HIE)</b> after a sentinel event with severe acidosis. <b>Therapeutic hypothermia</b> (whole-body cooling to <b>33.5°C for 72 hours</b>, started <b>within 6 hours</b> of birth) in infants <b>≥ 36 weeks</b> with moderate or severe encephalopathy <b>reduces death and major disability</b>. Supportive care: maintain normal glucose, ventilation (avoid hypocarbia), perfusion, and treat seizures (phenobarbital first line) with EEG monitoring.</p><p>Note: trials of cooling in low-resource settings (HELIX) did not show benefit, so cooling should be used where intensive care is available.</p>`,
    app: `Sentinel event + acidosis + encephalopathy in a term infant → cool within 6 hours.`,
    hy: [
      `Sarnat staging: mild, moderate, severe encephalopathy.`,
      `Hypocarbia worsens cerebral ischemia — avoid hyperventilation.`,
      `MRI at days 4–7 predicts outcome (basal ganglia/thalamus, watershed injury).`
    ],
    obj: `Therapeutic hypothermia within 6 hours improves outcomes in term infants with moderate–severe HIE.`,
    ref: `Nelson 21e, Part XI — Hypoxic-Ischemic Encephalopathy; Ghai Essential Pediatrics, Ch 8`
  }
]);
