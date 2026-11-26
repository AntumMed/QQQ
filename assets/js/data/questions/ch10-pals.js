/* Chapter 10 — Pediatric Basic & Advanced Life Support (original questions; AHA/AAP 2025) */
PMM.addQuestions(10, [
  {
    exam: 'USMLE', topic: 'Pediatric CPR ratio',
    stem: `<p>Two trained healthcare providers begin CPR on a 6-year-old girl who is unresponsive, apneic and pulseless after a drowning. No advanced airway is in place.</p><p>What compression-to-ventilation ratio should they use?</p>`,
    opts: [`30:2`, `15:2`, `5:1`, `3:1`, `Continuous compressions with 1 breath every 6 seconds`],
    ans: 1,
    exp: `<p>For infants and children (until puberty), <b>two-rescuer</b> healthcare provider CPR uses a <b>15:2</b> ratio; a <b>single rescuer uses 30:2</b>. Once an <b>advanced airway</b> is in place, give continuous compressions with <b>1 breath every 2–3 seconds (20–30/min)</b>. High-quality CPR: rate <b>100–120/min</b>, depth at least <b>one-third of the AP chest diameter</b> (~4 cm infants, ~5 cm children), full recoil and minimal interruptions. The 3:1 ratio is for <b>newborn</b> resuscitation.</p><p>In children, cardiac arrest is usually <b>asphyxial</b>, so ventilation is an essential part of CPR.</p>`,
    app: `Identify: newborn (3:1) vs infant/child (30:2 single, 15:2 two rescuers) vs adolescent/adult (30:2).`,
    hy: [
      `2025 AHA/AAP: infant compressions can use the 1-hand or the 2-thumb–encircling technique.`,
      `Pulse check ≤ 10 seconds (brachial in infants, carotid/femoral in children).`,
      `Begin CPR if HR &lt; 60/min with signs of poor perfusion despite oxygenation/ventilation.`
    ],
    obj: `Two-rescuer pediatric CPR uses a 15:2 ratio; single rescuer 30:2.`,
    ref: `2025 AHA and AAP Guidelines for CPR and ECC — Pediatric Basic Life Support; Nelson 21e, Part VIII — Cardiopulmonary Resuscitation`
  },
  {
    exam: 'USMLE', topic: 'Infant choking',
    stem: `<p>An 8-month-old infant suddenly starts choking while eating small pieces of carrot. She is conscious but cannot cry or cough effectively and is becoming cyanotic.</p><p>What is the most appropriate immediate action?</p>`,
    opts: [`Blind finger sweep of the mouth`, `Abdominal thrusts (Heimlich maneuver)`, `Repeated cycles of 5 back blows followed by 5 chest thrusts`, `Encourage coughing and observe`, `Begin rescue breaths immediately`],
    ans: 2,
    exp: `<p>For a <b>conscious infant with severe foreign-body airway obstruction</b> (cannot cry, cough or breathe), give repeated cycles of <b>5 back blows</b> (infant prone, head down, supported on the forearm) followed by <b>5 chest thrusts</b> until the object is expelled or the infant becomes unresponsive. <b>Abdominal thrusts are not used in infants</b> (risk of liver injury). <b>Blind finger sweeps are avoided</b> — remove an object only if you can see it. If the infant becomes unresponsive, start CPR, looking in the mouth before breaths.</p>`,
    app: `Mild obstruction (effective cough) → let them cough. Severe obstruction → infant: back blows + chest thrusts.`,
    hy: [
      `2025 AHA/AAP reaffirmed back blows alternating with chest thrusts for infants.`,
      `Children beyond infancy: abdominal thrusts (with back blows per 2025 guidance).`,
      `Common culprits: nuts, grapes, hot dogs, small toys, coins.`
    ],
    obj: `Choking infants receive cycles of 5 back blows and 5 chest thrusts; abdominal thrusts and blind finger sweeps are avoided.`,
    ref: `2025 AHA and AAP Guidelines for CPR and ECC — Pediatric BLS (foreign-body airway obstruction); Nelson 21e, Part VIII`
  },
  {
    exam: 'USMLE', topic: 'Shockable rhythm',
    stem: `<p>A 20-kg, 6-year-old boy with a known cardiomyopathy collapses in the hospital. He is pulseless, and the monitor shows ventricular fibrillation. CPR is in progress and the defibrillator is ready.</p><p>What is the energy for the first shock?</p>`,
    opts: [`0.5 J/kg (10 J)`, `2 J/kg (40 J)`, `4 J/kg (80 J)`, `10 J/kg (200 J)`, `Fixed adult dose of 200 J`],
    ans: 1,
    exp: `<p>For pediatric VF/pulseless VT, the <b>initial shock is 2 J/kg</b>, the second <b>4 J/kg</b>, and subsequent shocks ≥ 4 J/kg (maximum 10 J/kg or the adult dose). Resume CPR immediately after each shock for 2 minutes. Give <b>epinephrine 0.01 mg/kg IV/IO</b> after the second shock and every 3–5 minutes, and <b>amiodarone 5 mg/kg or lidocaine 1 mg/kg</b> for refractory VF/pVT.</p><p>0.5–1 J/kg is used for <b>synchronized cardioversion</b> (e.g., unstable SVT), increasing to 2 J/kg.</p>`,
    app: `Defibrillation: 2 → 4 → ≥ 4 J/kg. Cardioversion: 0.5–1 → 2 J/kg.`,
    hy: [
      `Use pediatric pads/attenuator for children &lt; 8 years if available.`,
      `Reversible causes: Hs and Ts (hypoxia, hypovolemia, H⁺, hypo/hyperkalemia, hypothermia, tension pneumothorax, tamponade, toxins, thrombosis).`,
      `Most pediatric arrests are non-shockable (asystole/PEA).`
    ],
    obj: `Pediatric defibrillation starts at 2 J/kg, then 4 J/kg.`,
    ref: `2025 AHA and AAP Guidelines — Pediatric Advanced Life Support; Nelson 21e, Part VIII`
  },
  {
    exam: 'USMLE', topic: 'Epinephrine in arrest',
    stem: `<p>A 10-kg infant is in cardiac arrest with asystole. High-quality CPR is ongoing and intraosseous access has been obtained.</p><p>What is the correct epinephrine dose?</p>`,
    opts: [`0.1 mg IO (0.01 mg/kg), i.e. 1 mL of 0.1 mg/mL solution`, `1 mg IO (0.1 mg/kg)`, `0.01 mg IO (0.001 mg/kg)`, `0.1 mg intramuscularly`, `1 mL of 1 mg/mL (1:1000) solution IO`],
    ans: 0,
    exp: `<p>IV/IO epinephrine in pediatric cardiac arrest is <b>0.01 mg/kg</b> (= <b>0.1 mL/kg of the 0.1 mg/mL concentration</b>, formerly "1:10,000"), maximum 1 mg per dose, repeated every <b>3–5 minutes</b>. For a 10-kg infant: 0.1 mg = 1 mL of 0.1 mg/mL. For <b>non-shockable rhythms, give epinephrine as early as possible</b> (earlier epinephrine is associated with better outcomes). Endotracheal epinephrine (0.1 mg/kg) is used only if no IV/IO access.</p><p>1 mL of the 1 mg/mL solution would be a 10-fold overdose.</p>`,
    app: `Arrest dose = 0.01 mg/kg IV/IO; anaphylaxis dose = 0.01 mg/kg IM (of 1 mg/mL). Same mg/kg, different concentration and route.`,
    hy: [
      `Intraosseous access is preferred over delays from repeated IV attempts.`,
      `Avoid routine calcium and sodium bicarbonate in arrest (unless hyperkalemia, hypocalcemia, specific toxins).`,
      `Post-arrest: avoid fever and hypotension; targeted temperature management.`
    ],
    obj: `Epinephrine in pediatric cardiac arrest is 0.01 mg/kg IV/IO every 3–5 minutes, given early for non-shockable rhythms.`,
    ref: `2025 AHA and AAP Guidelines — Pediatric Advanced Life Support; Nelson 21e, Part VIII`
  },
  {
    exam: 'PG', topic: 'Intraosseous access',
    stem: `<p>In a 2-year-old child in shock with failed peripheral IV attempts, what is the preferred site for intraosseous needle insertion?</p>`,
    opts: [`Distal femur, lateral surface`, `Anteromedial surface of the proximal tibia, 1–3 cm below the tibial tuberosity`, `Sternum`, `Iliac crest`],
    ans: 1,
    exp: `<p>The preferred IO site in infants and children is the <b>flat anteromedial surface of the proximal tibia, 1–3 cm below (and medial to) the tibial tuberosity</b>, avoiding the growth plate. Alternatives: distal tibia (above the medial malleolus), distal femur and proximal humerus (older children). The <b>sternum is avoided in children</b>. Any drug or fluid that can be given IV can be given IO. Contraindications: fracture in that bone, previous IO attempt in the same bone, osteogenesis imperfecta, local infection.</p>`,
    app: `IO = "tibia, flat, medial, below the tuberosity".`,
    hy: [
      `Consider IO early when IV access is not rapidly achieved in arrest or decompensated shock.`,
      `Complications: extravasation, compartment syndrome, osteomyelitis (rare).`,
      `Marrow aspirate can be sent for blood glucose, type and crossmatch.`
    ],
    obj: `The proximal anteromedial tibia is the preferred intraosseous site in children.`,
    ref: `Ghai Essential Pediatrics, Ch 28 (Intraosseous infusion); PALS (AHA 2025)`
  },
  {
    exam: 'USMLE', topic: 'Stable SVT',
    stem: `<p>A 4-month-old infant is brought in with poor feeding and irritability. Heart rate is 270/min with a narrow-complex regular tachycardia; P waves are not visible and the rate does not vary. Blood pressure is normal and perfusion is adequate. Application of an ice-water bag to the face does not terminate the rhythm. IV access is in place.</p><p>What is the next best step?</p>`,
    opts: [`IV verapamil`, `Synchronized cardioversion at 2 J/kg without sedation`, `IV adenosine 0.1 mg/kg by rapid push with flush`, `IV amiodarone infusion as first line`, `Unsynchronized defibrillation`],
    ans: 2,
    exp: `<p>Rate &gt; 220/min in an infant (&gt; 180 in a child), abrupt onset, fixed rate and absent P waves indicate <b>supraventricular tachycardia</b>. In a <b>stable</b> patient, try <b>vagal maneuvers</b> (ice to the face in infants), then <b>adenosine 0.1 mg/kg (max 6 mg) rapid IV push</b> followed by a saline flush, repeating at <b>0.2 mg/kg (max 12 mg)</b>. If the infant is <b>unstable</b> (hypotension, poor perfusion, altered mental status), use <b>synchronized cardioversion 0.5–1 J/kg</b> (up to 2 J/kg), with sedation if possible.</p><p><b>Verapamil is contraindicated in infants</b> (can cause severe hypotension and cardiac arrest).</p>`,
    app: `Stable vs unstable first. Stable SVT: vagal → adenosine. Unstable: cardioversion (adenosine may be tried if IV access is immediately available).`,
    hy: [
      `Sinus tachycardia: variable rate, P waves present, usually &lt; 220 (infant).`,
      `Most common mechanism of pediatric SVT: accessory pathway (AV re-entrant), e.g., WPW.`,
      `Long-term prophylaxis in infants: propranolol (avoid digoxin in WPW).`
    ],
    obj: `Stable infant SVT: vagal maneuvers, then adenosine 0.1 mg/kg rapid push; verapamil is contraindicated in infants.`,
    ref: `2025 AHA and AAP Guidelines — Pediatric Advanced Life Support (Tachyarrhythmias); Nelson 21e, Part XIX — Disturbances of Rate and Rhythm`
  },
  {
    exam: 'USMLE', topic: 'Pediatric septic shock',
    stem: `<p>A 4-year-old girl with fever and lethargy has cold extremities, capillary refill of 5 seconds, heart rate 170/min and blood pressure 68/40 mm Hg. She receives ceftriaxone within the first hour and three boluses of 10–20 mL/kg balanced crystalloid (total 50 mL/kg), with frequent reassessment for fluid overload. Perfusion and blood pressure remain poor; there are no crackles or hepatomegaly.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Start an epinephrine (or norepinephrine) infusion`, `Give another 60 mL/kg of fluid rapidly`, `Start a dopamine infusion as first choice`, `Give IV sodium bicarbonate`, `Wait for blood culture results before further therapy`],
    ans: 0,
    exp: `<p>This child has <b>fluid-refractory septic shock</b>. The 2020 Surviving Sepsis Campaign pediatric guidelines recommend <b>epinephrine or norepinephrine</b> rather than dopamine as the first-line vasoactive agent, which may be started through a peripheral line or IO if central access is not available. In settings with ICU capacity, boluses of 10–20 mL/kg (up to 40–60 mL/kg in the first hour) are given with reassessment after each bolus and stopped if signs of fluid overload develop. Antibiotics should be given within 1 hour of recognizing septic shock.</p><p>Consider hydrocortisone for catecholamine-resistant shock or suspected adrenal insufficiency.</p>`,
    app: `Septic shock algorithm: antibiotics within 1 h + fluids with reassessment → if refractory → epinephrine/norepinephrine.`,
    hy: [
      `"Cold shock" (low cardiac output) → epinephrine; "warm shock" (vasodilated) → norepinephrine.`,
      `Balanced crystalloids are preferred over 0.9% saline when available.`,
      `Hypotension (1–10 y): SBP &lt; 70 + (2 × age in years).`
    ],
    obj: `For fluid-refractory pediatric septic shock, start epinephrine or norepinephrine rather than dopamine.`,
    ref: `Surviving Sepsis Campaign International Guidelines for Children (2020); PALS (AHA 2025); Nelson 21e, Part VIII — Shock`
  },
  {
    exam: 'PG', topic: 'Hypotension in children',
    stem: `<p>Using the standard PALS formula, below what systolic blood pressure is a 6-year-old child considered hypotensive?</p>`,
    opts: [`60 mm Hg`, `70 mm Hg`, `82 mm Hg`, `90 mm Hg`],
    ans: 2,
    exp: `<p>For children aged <b>1–10 years</b>, hypotension is defined as <b>SBP &lt; 70 + (2 × age in years)</b> = 70 + 12 = <b>82 mm Hg</b>. Other cut-offs: term neonates (0–28 days) SBP &lt; 60; infants 1–12 months &lt; 70; children &gt; 10 years &lt; 90 mm Hg. Hypotension is a <b>late</b> sign of shock in children — tachycardia and poor perfusion appear first (compensated shock).</p>`,
    app: `Plug the age into 70 + 2×age; remember the fixed cut-offs at either end.`,
    hy: [
      `Compensated shock: normal BP with signs of poor perfusion.`,
      `Decompensated (hypotensive) shock: needs immediate aggressive resuscitation.`,
      `Bradycardia in a hypoxic child is a pre-arrest sign.`
    ],
    obj: `Hypotension in children 1–10 years: SBP &lt; 70 + (2 × age) mm Hg.`,
    ref: `PALS (AHA 2025); Ghai Essential Pediatrics, Ch 27; Nelson 21e, Part VIII`
  },
  {
    exam: 'USMLE', topic: 'Anaphylaxis',
    stem: `<p>A 7-year-old boy weighing 25 kg develops generalized urticaria, lip swelling, wheezing and dizziness minutes after eating a cookie containing peanuts. Blood pressure is 76/40 mm Hg.</p><p>What is the most appropriate first medication?</p>`,
    opts: [`Diphenhydramine 25 mg IV`, `Methylprednisolone 2 mg/kg IV`, `Epinephrine 0.25 mg (1 mg/mL) intramuscularly in the anterolateral thigh`, `Epinephrine 0.25 mg IV push of the 1 mg/mL solution`, `Nebulized salbutamol alone`],
    ans: 2,
    exp: `<p>Skin/mucosal involvement with respiratory compromise and hypotension after allergen exposure is <b>anaphylaxis</b>. The first-line treatment is <b>IM epinephrine 0.01 mg/kg of the 1 mg/mL solution</b> (max 0.3 mg in children, 0.5 mg in adolescents/adults) into the <b>anterolateral thigh</b>, repeated every 5–15 minutes as needed. For 25 kg: 0.25 mg. Autoinjectors: 0.15 mg (10–25 kg) and 0.3 mg (≥ 25 kg). Add IV fluids for hypotension, oxygen, and salbutamol for bronchospasm.</p><p>Antihistamines and steroids are adjuncts and do not treat airway obstruction or shock. IV bolus of undiluted 1 mg/mL epinephrine can cause fatal arrhythmias.</p>`,
    app: `Anaphylaxis → IM epinephrine first, every time. Everything else is secondary.`,
    hy: [
      `Biphasic reactions can occur within 72 hours (usually within 12 h) — observe.`,
      `Prescribe an epinephrine autoinjector and an anaphylaxis action plan at discharge.`,
      `Refractory hypotension: IV epinephrine infusion in a monitored setting.`
    ],
    obj: `Anaphylaxis is treated first with IM epinephrine 0.01 mg/kg (1 mg/mL) in the anterolateral thigh.`,
    ref: `Nelson 21e, Part XIV — Anaphylaxis; World Allergy Organization anaphylaxis guidance; Ghai, Ch 27`
  },
  {
    exam: 'PG', topic: 'Endotracheal tube size',
    stem: `<p>What size of cuffed endotracheal tube (internal diameter) is appropriate for a 4-year-old child?</p>`,
    opts: [`3.5 mm`, `4.5 mm`, `5.5 mm`, `6.5 mm`],
    ans: 1,
    exp: `<p>For children &gt; 2 years: <b>cuffed ETT ID (mm) = (age ÷ 4) + 3.5</b>; uncuffed = (age ÷ 4) + 4. For a 4-year-old: 4/4 + 3.5 = <b>4.5 mm cuffed</b> (5.0 uncuffed). Insertion depth (cm at lips) ≈ 3 × ETT ID (≈ 13.5 cm). Cuffed tubes are now preferred in most children (with cuff pressure &lt; 20–25 cm H₂O). Length-based tapes (e.g., Broselow) are an alternative.</p>`,
    app: `Learn the two formulas: cuffed (age/4 + 3.5) and uncuffed (age/4 + 4); depth = 3 × tube size.`,
    hy: [
      `Term newborn ETT: 3.0–3.5 mm uncuffed.`,
      `Confirm placement with end-tidal CO₂ (colorimetric or capnography) plus clinical signs.`,
      `DOPE for acute deterioration of an intubated child: Displacement, Obstruction, Pneumothorax, Equipment failure.`
    ],
    obj: `Cuffed ETT size for children &gt; 2 years = age/4 + 3.5 mm.`,
    ref: `PALS (AHA 2025); Nelson 21e, Part VIII; Ghai Essential Pediatrics, Ch 27`
  }
]);
