/* Chapter 13 — Pediatric Cardiology (original questions) */
PMM.addQuestions(13, [
  {
    exam: 'USMLE', topic: 'Ventricular septal defect',
    stem: `<p>A 2-month-old girl has poor weight gain, sweating during feeds and tachypnea. There is a grade 3/6 harsh holosystolic murmur at the left lower sternal border with a mid-diastolic rumble at the apex. The liver edge is 3 cm below the costal margin. Chest radiograph shows cardiomegaly and increased pulmonary vascular markings.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Atrial septal defect`, `Tetralogy of Fallot`, `Pulmonary valve stenosis`, `Large ventricular septal defect`, `Coarctation of the aorta`],
    ans: 3,
    exp: `<p>A <b>holosystolic murmur at the left lower sternal border</b> with signs of <b>heart failure at 6–8 weeks</b> (when pulmonary vascular resistance falls and left-to-right shunting increases) indicates a <b>large VSD</b>, the most common congenital heart defect. The <b>apical mid-diastolic rumble</b> reflects increased flow across the mitral valve (Qp:Qs &gt; 2:1). Management: diuretics, high-calorie feeds and surgical closure in infancy if failure persists, to prevent <b>Eisenmenger syndrome</b>.</p><p>Small muscular VSDs are loud but hemodynamically insignificant and often close spontaneously.</p>`,
    app: `Timing of heart failure in a left-to-right shunt: weeks 4–8 (as PVR falls). Murmur location + extra rumble localizes the lesion.`,
    hy: [
      `Loudness of a VSD murmur is inversely related to its size.`,
      `ASD: fixed wide split S2, rarely heart failure in childhood.`,
      `PDA: continuous "machinery" murmur, bounding pulses.`
    ],
    obj: `A large VSD presents with heart failure at 6–8 weeks, a holosystolic LLSB murmur and an apical diastolic rumble.`,
    ref: `Nelson 21e, Part XIX — Ventricular Septal Defect; Ghai Essential Pediatrics, Ch 15`
  },
  {
    exam: 'USMLE', topic: 'Hypercyanotic (tet) spell',
    stem: `<p>A 7-month-old boy with uncorrected tetralogy of Fallot becomes irritable, hyperpneic and deeply cyanotic after crying. The systolic murmur he usually has becomes much softer.</p><p>What is the most appropriate first step?</p>`,
    opts: [`Place the infant in the knee-chest position`, `IV digoxin`, `IV furosemide`, `IV isoproterenol`, `Start PGE₁ infusion`],
    ans: 0,
    exp: `<p>During a <b>hypercyanotic ("tet") spell</b>, infundibular spasm and falling systemic vascular resistance increase right-to-left shunting, so less blood flows through the RVOT and the <b>murmur softens</b>. The first step is the <b>knee-chest position</b> (older children squat), which <b>increases SVR</b> and reduces venous return of desaturated blood. Next: calm the child, oxygen, <b>IV morphine</b> (reduces hyperpnea and infundibular spasm), IV fluids, IV propranolol/esmolol, phenylephrine (raise SVR) and sodium bicarbonate for acidosis.</p><p>Inotropes (digoxin, isoproterenol) worsen infundibular spasm.</p>`,
    app: `Goal in a tet spell: ↑ SVR and ↓ infundibular spasm. Knee-chest first.`,
    hy: [
      `TOF: VSD, overriding aorta, RVOT obstruction, RVH; boot-shaped heart with oligemic lungs.`,
      `Murmur in TOF is from RVOT obstruction, not the VSD.`,
      `Tet spells are an indication for early surgical repair.`
    ],
    obj: `The first step in a tet spell is the knee-chest position to increase systemic vascular resistance.`,
    ref: `Nelson 21e, Part XIX — Tetralogy of Fallot; Ghai Essential Pediatrics, Ch 15`
  },
  {
    exam: 'USMLE', topic: 'Transposition of the great arteries',
    stem: `<p>A term infant of a diabetic mother develops progressive cyanosis within hours of birth without significant respiratory distress. SpO₂ is 65% and does not improve with 100% oxygen. There is no significant murmur. Chest radiograph shows an "egg-on-a-string" cardiac silhouette with increased pulmonary vascular markings.</p><p>What is the most appropriate immediate management?</p>`,
    opts: [`Indomethacin infusion`, `Prostaglandin E₁ infusion`, `Inhaled nitric oxide`, `Immediate arterial switch operation without stabilization`, `Digoxin and furosemide`],
    ans: 1,
    exp: `<p><b>D-transposition of the great arteries</b> — the most common cyanotic lesion presenting in the <b>first day</b> — creates parallel circulations; survival depends on mixing through the PDA, PFO/ASD or VSD. Clues: profound cyanosis unresponsive to oxygen (failed hyperoxia test), minimal respiratory distress, <b>egg-on-a-string</b> radiograph, infant of a diabetic mother. Immediate management: <b>PGE₁</b> to keep the ductus open, followed by <b>balloon atrial septostomy</b> (Rashkind) if mixing is inadequate, and an <b>arterial switch operation</b> in the first 1–2 weeks.</p><p>Indomethacin would close the ductus and could be fatal.</p>`,
    app: `Cyanosis from birth + failed hyperoxia test → assume ductal-dependent lesion → PGE₁.`,
    hy: [
      `PGE₁ side effect: apnea — be ready to intubate.`,
      `Cyanotic lesions "5 Ts": Truncus, Transposition, Tricuspid atresia, Tetralogy, TAPVR.`,
      `Pulse oximetry screening (&gt; 24 h) detects critical CHD.`
    ],
    obj: `D-TGA requires PGE₁ (± balloon atrial septostomy) to maintain mixing before the arterial switch.`,
    ref: `Nelson 21e, Part XIX — D-Transposition of the Great Arteries; Ghai Essential Pediatrics, Ch 15`
  },
  {
    exam: 'USMLE', topic: 'Critical coarctation',
    stem: `<p>A 10-day-old boy is brought with poor feeding, lethargy and rapid breathing. He is pale and mottled, with a heart rate of 190/min. Femoral pulses are absent and right arm pulses are weak. Blood pressure in the right arm is 72/40 mm Hg. Liver is enlarged. Serum lactate is elevated.</p><p>What is the most important immediate treatment?</p>`,
    opts: [`IV ceftriaxone only`, `Prostaglandin E₁ infusion`, `Oxygen at 100% to reverse cyanosis`, `Propranolol`, `Rapid 60 mL/kg fluid bolus`],
    ans: 1,
    exp: `<p>Shock in the <b>first 2 weeks</b> with <b>absent femoral pulses</b> and hepatomegaly suggests a <b>ductal-dependent systemic circulation</b> lesion — <b>critical coarctation of the aorta</b>, interrupted aortic arch or hypoplastic left heart syndrome — presenting as the <b>ductus arteriosus closes</b>. <b>PGE₁</b> reopens the ductus and restores lower-body perfusion. Also: inotropes, correct acidosis, ventilatory support and urgent surgical repair. Antibiotics should be given too because sepsis is in the differential, but they will not reverse this shock.</p><p>Excess oxygen dilates pulmonary vessels and may worsen systemic perfusion in ductal-dependent lesions.</p>`,
    app: `Neonate in shock in week 1–2 → think sepsis AND duct-dependent heart lesion → antibiotics + PGE₁.`,
    hy: [
      `Older child coarctation: upper limb hypertension, radio-femoral delay, rib notching, "3 sign".`,
      `Associations: Turner syndrome, bicuspid aortic valve (most common), berry aneurysms.`,
      `Four-limb BP and pre/post-ductal SpO₂ screening help detection.`
    ],
    obj: `Neonatal shock with absent femoral pulses suggests a ductal-dependent systemic lesion; start PGE₁.`,
    ref: `Nelson 21e, Part XIX — Coarctation of the Aorta; Ghai Essential Pediatrics, Ch 15`
  },
  {
    exam: 'PG', topic: 'PDA in preterm infants',
    stem: `<p>A preterm neonate born at 28 weeks has a hemodynamically significant patent ductus arteriosus with bounding pulses and a wide pulse pressure. Which drugs are used for pharmacological closure?</p>`,
    opts: [`Prostaglandin E₁ or E₂`, `Indomethacin, ibuprofen or paracetamol`, `Digoxin and furosemide`, `Sildenafil`],
    ans: 1,
    exp: `<p>The ductus is kept open by prostaglandins (PGE₂). <b>Prostaglandin synthesis inhibitors — indomethacin, ibuprofen</b> and increasingly <b>paracetamol (acetaminophen)</b> — promote closure in preterm infants. Ibuprofen has fewer renal and GI adverse effects than indomethacin. Surgical ligation or transcatheter closure is used if medical therapy fails or is contraindicated (renal failure, NEC, bleeding). Classic signs: <b>continuous "machinery" murmur</b> (may be systolic only in preterms), bounding pulses, wide pulse pressure, hyperactive precordium.</p>`,
    app: `"Prostaglandin keeps it open, anti-prostaglandin closes it."`,
    hy: [
      `PDA is associated with prematurity, congenital rubella and high altitude.`,
      `PGE₁ keeps the ductus open in ductal-dependent lesions.`,
      `Contraindications to NSAIDs: active bleeding, thrombocytopenia, NEC, significant renal impairment.`
    ],
    obj: `Indomethacin, ibuprofen or paracetamol are used to close a significant PDA in preterm infants.`,
    ref: `Ghai Essential Pediatrics, Ch 15; Nelson 21e, Part XIX — Patent Ductus Arteriosus`
  },
  {
    exam: 'USMLE', topic: 'Atrial septal defect',
    stem: `<p>A 6-year-old asymptomatic girl is referred for a murmur found at a school examination. There is a grade 2/6 systolic ejection murmur at the left upper sternal border and a wide split S2 that does not vary with respiration. ECG shows right axis deviation and an rSR' pattern in V1.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Small muscular VSD`, `Secundum atrial septal defect`, `Still's (innocent) murmur`, `Aortic stenosis`, `Patent ductus arteriosus`],
    ans: 1,
    exp: `<p>A <b>fixed, widely split S2</b> is the hallmark of an <b>atrial septal defect</b>. The systolic ejection murmur at the left upper sternal border is due to <b>increased flow across the pulmonary valve</b> (not flow across the ASD itself). ECG shows <b>right axis deviation with incomplete RBBB (rSR' in V1)</b> in secundum ASD; <b>left axis deviation</b> suggests an <b>ostium primum</b> defect (AVSD). Most children are asymptomatic; closure (device or surgery) is recommended at 2–5 years for significant shunts to prevent RV dilation, arrhythmias and pulmonary hypertension in adulthood.</p>`,
    app: `"Fixed split S2" → ASD. Then use ECG axis to type it (RAD = secundum, LAD = primum).`,
    hy: [
      `Secundum ASD is the most common type; associated with Holt–Oram syndrome (upper-limb defects).`,
      `Paradoxical embolism can occur across an ASD.`,
      `Small secundum ASDs (&lt; 5 mm) often close spontaneously.`
    ],
    obj: `ASD presents with a fixed wide split S2 and a pulmonary flow murmur; secundum ASD shows RAD with rSR' in V1.`,
    ref: `Nelson 21e, Part XIX — Atrial Septal Defect; Ghai Essential Pediatrics, Ch 15; First Aid Step 2 CK`
  },
  {
    exam: 'PG', topic: 'Rheumatic fever — secondary prophylaxis',
    stem: `<p>A 12-year-old girl recovered from acute rheumatic fever with carditis and is left with moderate mitral regurgitation. What is the recommended duration of secondary prophylaxis with benzathine penicillin?</p>`,
    opts: [`5 years or until age 21, whichever is longer`, `10 years or until age 21, whichever is longer`, `10 years or until age 40, whichever is longer (sometimes lifelong)`, `Only until the ESR normalizes`],
    ans: 2,
    exp: `<p>Secondary prophylaxis (AHA / WHO): <b>rheumatic fever without carditis</b> — 5 years or until age 21 (whichever longer); <b>carditis without residual valvular disease</b> — 10 years or until age 21; <b>carditis with residual valvular heart disease</b> — <b>10 years or until age 40</b> (whichever longer), sometimes lifelong. Preferred regimen: <b>benzathine penicillin G 1.2 million units IM every 4 weeks</b> (every 3 weeks in high-risk settings or recurrences); oral penicillin V twice daily is an alternative.</p>`,
    app: `Prophylaxis duration scales with heart damage: none → 5 y/21; carditis → 10 y/21; residual valve disease → 10 y/40.`,
    hy: [
      `Revised Jones criteria (2015): different minor/major criteria for low- vs moderate/high-risk populations; subclinical carditis on echo counts as carditis.`,
      `Most commonly affected valve: mitral (regurgitation acutely; stenosis chronically).`,
      `Sydenham chorea may appear months after infection and may be the sole manifestation.`
    ],
    obj: `Rheumatic carditis with residual valve disease needs secondary prophylaxis for 10 years or until age 40, whichever is longer.`,
    ref: `AHA Scientific Statement on Rheumatic Fever prevention; Ghai Essential Pediatrics, Ch 15; Nelson 21e, Part XIX — Rheumatic Heart Disease`
  },
  {
    exam: 'USMLE', topic: 'Ebstein anomaly',
    stem: `<p>A newborn has cyanosis and a massively enlarged "box-shaped" heart on chest radiograph. Echocardiography shows apical displacement of the septal and posterior leaflets of the tricuspid valve with "atrialization" of the right ventricle. During pregnancy the mother was treated for bipolar disorder.</p><p>Which medication is most strongly associated with this defect?</p>`,
    opts: [`Valproic acid`, `Lithium`, `Lamotrigine`, `Sertraline`, `Olanzapine`],
    ans: 1,
    exp: `<p><b>Ebstein anomaly</b> — apical displacement of the tricuspid valve leaflets with an atrialized right ventricle, severe tricuspid regurgitation and a huge right atrium (box-shaped or "wall-to-wall" heart) — has been associated with <b>maternal lithium</b> use, although the absolute risk is low. It is associated with <b>Wolff–Parkinson–White syndrome</b> and right-to-left shunting through a PFO/ASD.</p><p>Valproate → neural tube defects. Other teratogen–heart links: maternal diabetes → TGA, VSD, hypertrophic cardiomyopathy; rubella → PDA, peripheral pulmonary stenosis; maternal SLE (anti-Ro) → congenital heart block; alcohol → VSD/ASD.</p>`,
    app: `Learn the classic teratogen–cardiac lesion pairs.`,
    hy: [
      `Box-shaped heart → Ebstein; boot-shaped → TOF; egg-on-a-string → TGA; snowman → supracardiac TAPVR.`,
      `Ebstein + WPW → SVT.`,
      `Maternal anti-Ro/SSA → complete heart block in the fetus/newborn.`
    ],
    obj: `Maternal lithium use is associated with Ebstein anomaly.`,
    ref: `Nelson 21e, Part XIX — Ebstein Anomaly of the Tricuspid Valve; Ghai Essential Pediatrics, Ch 15`
  },
  {
    exam: 'PG', topic: 'Chest radiograph signs',
    stem: `<p>A "figure of 8" or "snowman" cardiac silhouette on chest X-ray is characteristic of which lesion?</p>`,
    opts: [`Tetralogy of Fallot`, `Transposition of the great arteries`, `Supracardiac total anomalous pulmonary venous connection`, `Ebstein anomaly`],
    ans: 2,
    exp: `<p>In <b>supracardiac (unobstructed) TAPVC</b>, all pulmonary veins drain via a vertical vein to the left innominate vein and superior vena cava; the dilated vertical vein, innominate vein and SVC form the "head" of the <b>snowman (figure-of-8)</b>, sitting on the enlarged heart. Other classic signs: <b>boot-shaped heart</b> (TOF), <b>egg-on-a-string</b> (TGA), <b>box-shaped heart</b> (Ebstein), <b>"3" sign and rib notching</b> (coarctation). <b>Obstructed (infracardiac) TAPVC</b> presents with severe cyanosis and pulmonary venous congestion with a small heart — a surgical emergency.</p>`,
    app: `Pair each X-ray shape with its lesion; this is classic image-based MCQ material.`,
    hy: [
      `Obstructed TAPVC: ground-glass lungs with a normal-sized heart — mimics RDS/PPHN.`,
      `"Scimitar sign": partial anomalous venous return of the right lung to the IVC.`,
      `Egg-on-a-string: narrow superior mediastinum (great vessels aligned, thymic atrophy).`
    ],
    obj: `A snowman (figure-of-8) heart indicates supracardiac TAPVC.`,
    ref: `Ghai Essential Pediatrics, Ch 15; Nelson 21e, Part XIX — Total Anomalous Pulmonary Venous Return`
  },
  {
    exam: 'USMLE', topic: 'Innocent murmur',
    stem: `<p>A healthy 4-year-old boy has a grade 2/6 low-pitched, vibratory, "musical" systolic murmur at the left lower sternal border, heard best supine and softer when standing. S1 and S2 are normal; there are no clicks, thrills or diastolic sounds. He is growing well and is active.</p><p>What is the most appropriate management?</p>`,
    opts: [`Echocardiography`, `ECG and chest radiograph`, `Referral to cardiology`, `Reassurance that this is an innocent (Still's) murmur`, `Endocarditis prophylaxis for dental work`],
    ans: 3,
    exp: `<p>A <b>Still's murmur</b> is the most common innocent murmur in children 2–7 years: <b>low-pitched, vibratory/musical, early-to-mid systolic at the LLSB</b>, louder supine and softer on standing or Valsalva. Features of an innocent murmur ("7 S's"): Sensitive (changes with position), Short, Single (no clicks), Small (localized), Soft (≤ grade 2), Sweet (not harsh), Systolic. No investigations are needed in an asymptomatic child with typical findings.</p><p>Red flags requiring evaluation: diastolic murmur, grade ≥ 3, holosystolic, harsh, abnormal S2, clicks, symptoms (syncope, chest pain with exertion, failure to thrive).</p>`,
    app: `If every feature fits an innocent murmur and the child is well, reassure; any red flag → echo/referral.`,
    hy: [
      `Venous hum: continuous, infraclavicular, disappears when supine or with jugular compression.`,
      `Peripheral pulmonary stenosis murmur in newborns: radiates to axillae, resolves by 6 months.`,
      `Murmurs often louder with fever or anemia (high output).`
    ],
    obj: `A vibratory systolic murmur at the LLSB that softens on standing in a well child is an innocent Still's murmur.`,
    ref: `Nelson 21e, Part XIX — Heart Murmurs; Ghai Essential Pediatrics, Ch 15`
  },
  {
    exam: 'USMLE', topic: 'Endocarditis prophylaxis',
    stem: `<p>Which child requires antibiotic prophylaxis before a dental extraction according to AHA guidelines?</p>`,
    opts: [`A 6-year-old with a small, unrepaired muscular VSD`, `A 10-year-old with mitral valve prolapse and mild regurgitation`, `A 4-year-old who had complete ASD device closure 2 years ago`, `An 8-year-old with a prosthetic aortic valve`, `A 7-year-old with an innocent Still's murmur`],
    ans: 3,
    exp: `<p>The AHA recommends infective endocarditis prophylaxis before dental procedures involving gingival manipulation only for the <b>highest-risk</b> patients: <b>prosthetic heart valves</b> or prosthetic material used for valve repair; <b>previous infective endocarditis</b>; <b>unrepaired cyanotic CHD</b> (including palliative shunts); <b>completely repaired CHD with prosthetic material during the first 6 months</b> after the procedure; <b>repaired CHD with residual defects</b> at or adjacent to prosthetic material; and cardiac transplant recipients with valvulopathy. Regimen: amoxicillin 50 mg/kg orally 30–60 minutes before.</p><p>Isolated VSD, MVP, rheumatic heart disease without prosthesis, and device-closed ASD after 6 months do not require prophylaxis.</p>`,
    app: `Prophylaxis is about the risk of a bad outcome from IE, not the risk of getting IE.`,
    hy: [
      `Most common organisms: viridans streptococci and Staphylococcus aureus.`,
      `Good oral hygiene is more important than antibiotic prophylaxis.`,
      `Modified Duke criteria for diagnosis.`
    ],
    obj: `Endocarditis prophylaxis is reserved for highest-risk conditions such as prosthetic valves and unrepaired cyanotic CHD.`,
    ref: `AHA Scientific Statement on Prevention of Viridans Group Streptococcal Infective Endocarditis (2021); Nelson 21e, Part XIX — Infective Endocarditis`
  }
]);
