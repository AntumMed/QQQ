/* Chapter 11 — Normal Neonate and Neonatal Resuscitation (original questions; AHA/AAP 2025, NRP 9th ed.) */
PMM.addQuestions(11, [
  {
    exam: 'USMLE', topic: 'Initial steps & PPV',
    stem: `<p>A term infant is born after an uncomplicated pregnancy but is limp and not breathing. He is placed under a radiant warmer, dried, the airway is positioned and cleared, and he is stimulated. At 30 seconds after birth he remains apneic with a heart rate of 80/min.</p><p>What is the next step?</p>`,
    opts: [`Continue tactile stimulation for another 30 seconds`, `Begin positive-pressure ventilation with 21% oxygen`, `Start chest compressions`, `Give IV epinephrine via the umbilical vein`, `Give free-flow 100% oxygen`],
    ans: 1,
    exp: `<p>If after the initial steps the newborn is <b>apneic or gasping, or the heart rate is &lt; 100/min</b>, start <b>positive-pressure ventilation (PPV)</b> within the first minute of life ("the golden minute"), attach a pulse oximeter to the right hand (pre-ductal) and consider an ECG monitor. For infants ≥ 35 weeks, start with <b>21% oxygen</b>. <b>Effective ventilation of the lungs is the single most important step</b> in neonatal resuscitation (2025 AHA/AAP).</p><p>Compressions are indicated only if HR stays &lt; 60/min after 30 seconds of effective ventilation. Prolonged stimulation in an apneic infant delays essential ventilation.</p>`,
    app: `Use the algorithm checkpoints: apnea/gasping or HR &lt; 100 → PPV; HR &lt; 60 despite effective PPV → compressions; HR &lt; 60 despite compressions → epinephrine.`,
    hy: [
      `2025: PPV rate 30–60 inflations/min.`,
      `Initial oxygen: 21% for ≥ 35 weeks; 21–30% for &lt; 35 weeks; titrate to target pre-ductal SpO₂.`,
      `Target pre-ductal SpO₂: 1 min 60–65%, 5 min 80–85%, 10 min 85–95%.`
    ],
    obj: `Apnea or HR &lt; 100/min after initial steps requires PPV within the first minute of life.`,
    ref: `2025 AHA and AAP Guidelines — Neonatal Resuscitation (NRP 9th ed.); Nelson 21e, Part XI — Neonatal Resuscitation and Delivery Room Emergencies`
  },
  {
    exam: 'USMLE', topic: 'Effective ventilation',
    stem: `<p>During resuscitation of a newborn, PPV is being given by face mask. Which of the following is the most important indicator that ventilation is effective?</p>`,
    opts: [`Improvement in skin color`, `Increase in muscle tone`, `Rising heart rate`, `Spontaneous crying`, `Palpable femoral pulses`],
    ans: 2,
    exp: `<p>A <b>rising heart rate</b> is the most important indicator of effective ventilation in a newborn. If the heart rate is not improving, check for <b>chest movement</b> and perform ventilation corrective steps (<b>MR. SOPA</b>: Mask adjustment, Reposition airway, Suction, Open mouth, Pressure increase, Alternative airway — laryngeal mask or endotracheal tube). Color is an unreliable sign; use pulse oximetry.</p>`,
    app: `"Watch the heart rate" — it reflects oxygenation of the myocardium, which depends on lung inflation.`,
    hy: [
      `Heart rate assessment: ECG is the most accurate method during resuscitation; auscultation is quick but may underestimate.`,
      `Laryngeal mask is an alternative airway for ≥ 34 weeks / ≥ 2 kg.`,
      `Confirm ETT placement with a CO₂ detector and rising heart rate.`
    ],
    obj: `A rising heart rate is the best indicator of effective PPV in newborn resuscitation.`,
    ref: `2025 AHA and AAP Guidelines — Neonatal Resuscitation; NRP 9th ed.; Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'USMLE', topic: 'Chest compressions',
    stem: `<p>A newborn has received 30 seconds of PPV through a correctly placed endotracheal tube, with good chest movement. Heart rate remains 50/min.</p><p>What is the next step?</p>`,
    opts: [`Start chest compressions coordinated 3:1 with ventilation and increase oxygen to 100%`, `Give IV epinephrine before compressions`, `Continue PPV alone for another 2 minutes`, `Start compressions at 15:2 with room air`, `Give a 20 mL/kg normal saline bolus`],
    ans: 0,
    exp: `<p>If the heart rate is <b>&lt; 60/min after at least 30 seconds of effective ventilation</b> (preferably through an ETT or laryngeal mask), begin <b>chest compressions</b> using the <b>2-thumb–encircling technique</b> on the lower third of the sternum, coordinated <b>3:1</b> with ventilation (90 compressions + 30 breaths = 120 events/min), and <b>increase oxygen to 100%</b>. Reassess after 60 seconds. If HR remains &lt; 60/min, give <b>epinephrine</b> (IV/IO 0.02 mg/kg; range 0.01–0.03 mg/kg) via the umbilical venous catheter.</p>`,
    app: `Compressions only after ventilation is truly effective; then 3:1 with 100% O₂.`,
    hy: [
      `Depth: one-third of the AP diameter of the chest.`,
      `Endotracheal epinephrine (0.1 mg/kg) is less reliable — use only while IV/IO access is being obtained.`,
      `Volume (10 mL/kg normal saline or O-negative blood) if hypovolemia/blood loss suspected.`
    ],
    obj: `Newborn compressions start when HR stays &lt; 60/min after 30 s of effective ventilation; ratio 3:1 with 100% oxygen.`,
    ref: `2025 AHA and AAP Guidelines — Neonatal Resuscitation; Nelson 21e, Part XI`
  },
  {
    exam: 'PG', topic: 'Oxygen during neonatal resuscitation',
    stem: `<p>A baby born at 30 weeks of gestation needs positive-pressure ventilation at birth. What concentration of oxygen should be used to begin PPV?</p>`,
    opts: [`21–30%`, `40%`, `60%`, `100%`],
    ans: 0,
    exp: `<p>Current guidelines: start PPV with <b>21% oxygen for infants ≥ 35 weeks</b> and <b>21–30% oxygen for preterm infants &lt; 35 weeks</b>, then <b>titrate</b> using pre-ductal pulse oximetry to the target saturation ranges. <b>100%</b> oxygen is used once chest compressions begin. Excess oxygen exposure in newborns is associated with oxidative injury and increased mortality in term infants.</p>`,
    app: `Start low, then titrate to SpO₂ targets; 100% only during compressions.`,
    hy: [
      `Pulse oximeter probe on the right hand/wrist (pre-ductal).`,
      `Preterm infants: use polyethylene wrap/bag and a thermal mattress to prevent hypothermia.`,
      `Spontaneously breathing preterm with distress: CPAP is preferred over routine intubation.`
    ],
    obj: `PPV in preterm infants (&lt; 35 weeks) begins with 21–30% oxygen and is titrated to pre-ductal SpO₂.`,
    ref: `2025 AHA and AAP Guidelines — Neonatal Resuscitation; Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'PG', topic: 'PPV rate — 2025 update',
    stem: `<p>According to the 2025 AHA/AAP neonatal resuscitation guidelines, at what rate should positive-pressure ventilation be delivered to a newborn?</p>`,
    opts: [`20–30 inflations per minute`, `30–60 inflations per minute`, `60–80 inflations per minute`, `100–120 inflations per minute`],
    ans: 1,
    exp: `<p>The <b>2025 AHA/AAP</b> neonatal guidelines state that it is reasonable to ventilate newborns at <b>30–60 inflations per minute</b> — <b>expanded from the previous 40–60/min</b> recommendation. During coordinated chest compressions (3:1), 30 breaths are given per minute.</p>`,
    app: `Know which numbers changed in the latest guideline; older review books still quote 40–60/min.`,
    hy: [
      `Initial inflation pressure ~20–25 cm H₂O (up to 30–40 in some term infants); PEEP ~5 cm H₂O.`,
      `Ventilation corrective steps (MR. SOPA) if the heart rate does not rise.`,
      `Delayed cord clamping ≥ 60 s for vigorous term and preterm infants.`
    ],
    obj: `NRP 2025: PPV rate is 30–60 inflations per minute.`,
    ref: `Part 5: Neonatal Resuscitation — 2025 AHA and AAP Guidelines for CPR and ECC (Circulation/Pediatrics 2025)`
  },
  {
    exam: 'USMLE', topic: 'Umbilical cord management',
    stem: `<p>A healthy term infant is born vaginally, cries immediately and has good tone. The mother is stable.</p><p>What is the recommended approach to umbilical cord clamping?</p>`,
    opts: [`Clamp immediately to allow assessment under a warmer`, `Delay clamping for at least 60 seconds`, `Milk the intact cord 10 times`, `Clamp after 10 seconds`, `Delay clamping only if the infant is preterm`],
    ans: 1,
    exp: `<p>For <b>vigorous term and preterm infants</b> not needing resuscitation, <b>delayed (deferred) cord clamping for at least 60 seconds</b> is recommended. Benefits: improved iron stores in infancy for term babies, and better circulatory stability, fewer transfusions, and lower risk of intraventricular hemorrhage and NEC in preterm babies. A small increase in phototherapy need may occur. Infants needing immediate resuscitation should not have resuscitation delayed.</p>`,
    app: `Vigorous baby → delay clamping ≥ 60 s; non-vigorous → prioritize ventilation.`,
    hy: [
      `Intact cord milking is not recommended for infants &lt; 28 weeks (risk of IVH).`,
      `Skin-to-skin contact and early breastfeeding within the first hour.`,
      `Give vitamin K and eye prophylaxis after the first hour of bonding.`
    ],
    obj: `Delayed cord clamping for at least 60 seconds is recommended for vigorous term and preterm newborns.`,
    ref: `2025 AHA and AAP Guidelines — Neonatal Resuscitation; ACOG Committee Opinion on Delayed Umbilical Cord Clamping`
  },
  {
    exam: 'PG', topic: 'Apgar score',
    stem: `<p>At 1 minute, a newborn has a heart rate of 80/min, slow and irregular breathing, some flexion of the extremities, grimaces to suction and has a pink body with blue extremities. What is the Apgar score?</p>`,
    opts: [`4`, `5`, `6`, `7`],
    ans: 1,
    exp: `<p>Apgar scoring (0–2 for each): <b>Heart rate</b> &lt; 100 = 1; <b>Respiration</b> slow, irregular = 1; <b>Tone</b> some flexion = 1; <b>Reflex irritability</b> grimace = 1; <b>Color</b> acrocyanosis = 1. Total = <b>5</b>.</p><p>The Apgar score describes the newborn's condition and response to resuscitation; it is <b>not used to decide whether to start resuscitation</b>, which must begin before the 1-minute score.</p>`,
    app: `Score each of the five components systematically (APGAR: Appearance, Pulse, Grimace, Activity, Respiration).`,
    hy: [
      `Heart rate: absent 0; &lt; 100 = 1; ≥ 100 = 2.`,
      `A 5-minute score of 7–10 is reassuring; continue scoring every 5 min to 20 min if &lt; 7.`,
      `A low Apgar alone does not establish birth asphyxia or predict cerebral palsy.`
    ],
    obj: `The Apgar score sums five 0–2 components; resuscitation decisions do not wait for it.`,
    ref: `Ghai Essential Pediatrics, Ch 8; Nelson 21e, Part XI — The Newborn Infant`
  },
  {
    exam: 'PG', topic: 'Erythema toxicum',
    stem: `<p>A healthy 2-day-old term infant develops multiple erythematous macules with central yellow-white papules and pustules on the trunk. The baby is feeding well and afebrile. A smear of a pustule would most likely show:</p>`,
    opts: [`Neutrophils with gram-positive cocci`, `Eosinophils`, `Multinucleated giant cells`, `Hyphae and spores`],
    ans: 1,
    exp: `<p><b>Erythema toxicum neonatorum</b> is a benign, self-limited eruption in up to half of term newborns, appearing at 24–72 hours and resolving within a week. A Wright-stained smear of a pustule shows <b>numerous eosinophils</b>; peripheral eosinophilia may also be present. No treatment is needed.</p><p><b>Transient neonatal pustular melanosis</b> (present at birth, more common in darker skin, leaves hyperpigmented macules) shows neutrophils. <b>Multinucleated giant cells</b> (Tzanck) suggest HSV. Hyphae suggest candidiasis.</p>`,
    app: `Benign newborn rashes: erythema toxicum (eosinophils), pustular melanosis (neutrophils, present at birth), milia, miliaria, Mongolian spots.`,
    hy: [
      `Milia: tiny white keratin cysts on the nose; resolve spontaneously.`,
      `Mongolian spots (dermal melanocytosis): document to avoid confusion with bruises.`,
      `Neonatal HSV vesicles require urgent evaluation and IV acyclovir.`
    ],
    obj: `Erythema toxicum is a benign newborn rash with eosinophil-rich pustules.`,
    ref: `Ghai Essential Pediatrics, Ch 8 & 25; Nelson 21e, Part XXX — Cutaneous Lesions in the Newborn`
  },
  {
    exam: 'USMLE', topic: 'Vitamin K deficiency bleeding',
    stem: `<p>A 6-week-old exclusively breastfed boy, born at home without medical care, is brought with vomiting, a bulging fontanelle and lethargy. CT shows an intracranial hemorrhage. Platelet count is normal; PT and aPTT are markedly prolonged and correct with mixing.</p><p>Which intervention would most likely have prevented this?</p>`,
    opts: [`Oral iron supplementation`, `Delayed cord clamping`, `A single intramuscular dose of vitamin K at birth`, `Vitamin D 400 IU daily`, `Hepatitis B vaccination at birth`],
    ans: 2,
    exp: `<p>This is <b>late vitamin K deficiency bleeding</b> (2–12 weeks), which classically affects <b>exclusively breastfed infants who did not receive vitamin K at birth</b> (breast milk is low in vitamin K; the newborn gut is not yet colonized) or those with cholestasis/malabsorption. It often presents as <b>intracranial hemorrhage</b>. Vitamin K–dependent factors (II, VII, IX, X) are deficient: <b>PT prolonged first</b>, then aPTT; platelets normal. A <b>single IM dose of vitamin K (1 mg; 0.5 mg if &lt; 1 kg/preterm)</b> at birth prevents it.</p>`,
    app: `Prolonged PT ± aPTT with normal platelets in a young infant → think vitamin K; check prophylaxis history.`,
    hy: [
      `Early VKDB (&lt; 24 h): maternal drugs (phenytoin, phenobarbital, warfarin, rifampicin, isoniazid).`,
      `Classic VKDB (2–7 days): GI/umbilical/circumcision bleeding.`,
      `Treat with IV/SC vitamin K; FFP if life-threatening bleeding.`
    ],
    obj: `Late vitamin K deficiency bleeding in breastfed infants is prevented by IM vitamin K at birth.`,
    ref: `Nelson 21e, Part XI — Blood Disorders in the Newborn (Hemorrhage); Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'PG', topic: 'Neonatal hypothermia',
    stem: `<p>According to WHO classification, an axillary temperature of 34.5°C in a newborn indicates:</p>`,
    opts: [`Normal temperature`, `Cold stress (mild hypothermia)`, `Moderate hypothermia`, `Severe hypothermia`],
    ans: 2,
    exp: `<p>WHO classification of neonatal temperature: normal <b>36.5–37.5°C</b>; cold stress (mild hypothermia) <b>36.0–36.4°C</b>; moderate hypothermia <b>32.0–35.9°C</b>; severe hypothermia <b>&lt; 32°C</b>. 34.5°C is therefore <b>moderate hypothermia</b>. Newborns lose heat by evaporation, conduction, convection and radiation; they generate heat mainly via <b>non-shivering thermogenesis in brown fat</b>.</p>`,
    app: `Learn the cut-offs: 36.5 (normal lower limit), 36.0, 32.0.`,
    hy: [
      `Prevention: "warm chain" — warm delivery room, immediate drying, skin-to-skin, delayed bathing, Kangaroo Mother Care.`,
      `Hypothermia can cause hypoglycemia, metabolic acidosis, apnea and coagulopathy.`,
      `Kangaroo Mother Care reduces mortality in low-birth-weight infants.`
    ],
    obj: `Moderate neonatal hypothermia is 32.0–35.9°C (WHO).`,
    ref: `Ghai Essential Pediatrics, Ch 8 (Thermal protection); WHO Thermal Protection of the Newborn`
  },
  {
    exam: 'USMLE', topic: 'Meconium-stained, non-vigorous newborn',
    stem: `<p>A term infant is born through thick meconium-stained amniotic fluid. At birth he is limp with no respiratory effort. Heart rate is 70/min.</p><p>What is the most appropriate next step after initial steps (warm, dry, position, clear secretions from mouth and nose)?</p>`,
    opts: [`Routine intubation and tracheal suctioning before any ventilation`, `Begin positive-pressure ventilation`, `Start chest compressions`, `Give naloxone`, `Perform gastric lavage`],
    ans: 1,
    exp: `<p>Current guidelines (2020, reaffirmed in 2025) <b>do not recommend routine intubation for tracheal suction</b> in non-vigorous infants born through meconium-stained fluid, because it delays ventilation without improving outcomes. Initial steps are performed as for any newborn, and <b>PPV is started</b> if the infant is apneic/gasping or HR &lt; 100/min. Tracheal suction is reserved for evidence of airway obstruction during PPV.</p><p>Naloxone is not recommended during the initial resuscitation of apneic newborns.</p>`,
    app: `Meconium does not change the algorithm: ventilation first.`,
    hy: [
      `Meconium aspiration syndrome: term/post-term, patchy infiltrates with hyperinflation; risk of PPHN and pneumothorax.`,
      `Surfactant lavage/bolus and iNO may be needed in severe MAS.`,
      `Vigorous infant with meconium: routine care with the mother.`
    ],
    obj: `Non-vigorous newborns with meconium-stained fluid receive PPV without routine tracheal suctioning.`,
    ref: `2025 AHA and AAP Guidelines — Neonatal Resuscitation; Nelson 21e, Part XI — Meconium Aspiration`
  }
]);
