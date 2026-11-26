/* Chapter 9 — Immunization (original questions) */
PMM.addQuestions(9, [
  {
    exam: 'USMLE', topic: 'Live vaccines & steroids',
    stem: `<p>A 5-year-old boy with nephrotic syndrome has been taking prednisolone 2 mg/kg/day for 4 weeks and is now on a tapering alternate-day regimen. His mother asks about his pending second MMR dose.</p><p>When can the MMR vaccine be safely given?</p>`,
    opts: [`Immediately, because the dose is being tapered`, `At least 1 month after high-dose corticosteroids are stopped`, `Never; MMR is permanently contraindicated after steroid therapy`, `Only after 12 months off steroids`, `Only if measles IgG is negative`],
    ans: 1,
    exp: `<p>High-dose corticosteroids (<b>≥ 2 mg/kg/day or ≥ 20 mg/day prednisone for ≥ 14 days</b>) are immunosuppressive. <b>Live vaccines</b> (MMR, varicella, oral polio, BCG, rotavirus, live influenza) should be <b>deferred until at least 1 month after stopping</b> such therapy. Lower doses, short courses (&lt; 14 days), physiological replacement, topical or inhaled steroids are not contraindications. Inactivated vaccines can be given at any time (response may be reduced).</p>`,
    app: `Ask: Is it a live vaccine? Is the patient significantly immunosuppressed now? If both, defer.`,
    hy: [
      `Live vaccines are contraindicated in pregnancy and severe immunodeficiency (SCID).`,
      `Two live parenteral vaccines are given on the same day or ≥ 4 weeks apart.`,
      `After IVIG or blood products, MMR/varicella must be delayed 3–11 months depending on product.`
    ],
    obj: `Live vaccines are deferred until ≥ 1 month after stopping high-dose corticosteroids (≥ 2 mg/kg/day or ≥ 20 mg/day for ≥ 14 days).`,
    ref: `CDC General Best Practice Guidelines for Immunization; Nelson 21e, Part XVI — Immunization Practices; Ghai, Ch 9`
  },
  {
    exam: 'USMLE', topic: 'Egg allergy and vaccines',
    stem: `<p>A 12-month-old girl is due for MMR and influenza vaccines. She developed hives and lip swelling after eating scrambled egg at 9 months. She has no other allergies.</p><p>What is the most appropriate approach?</p>`,
    opts: [`Give both vaccines today in the usual way`, `Give MMR but withhold influenza vaccine permanently`, `Skin-test with MMR vaccine before giving it`, `Give both vaccines only in a hospital ICU`, `Delay both vaccines until she outgrows the egg allergy`],
    ans: 0,
    exp: `<p><b>Egg allergy is not a contraindication</b> to either vaccine. MMR is grown in chick embryo fibroblast culture and contains negligible egg protein; reactions are due to other components (gelatin, neomycin). Current ACIP/AAP guidance states that persons with egg allergy of any severity may receive <b>any age-appropriate influenza vaccine</b> without additional precautions beyond those for any vaccine. No skin testing or prolonged observation is required.</p>`,
    app: `Know the true contraindications: severe allergic reaction to a previous dose or a vaccine component (not egg for MMR/influenza).`,
    hy: [
      `Yellow fever vaccine contains significant egg protein — evaluate egg allergy.`,
      `Gelatin allergy is relevant to MMR and varicella vaccines.`,
      `Neomycin anaphylaxis (rare) is a contraindication to MMR/IPV.`
    ],
    obj: `Egg allergy is not a contraindication to MMR or influenza vaccination.`,
    ref: `ACIP recommendations (influenza vaccines); CDC General Best Practice Guidelines; Nelson 21e, Part XVI — Immunization Practices`
  },
  {
    exam: 'PG', topic: 'BCG',
    stem: `<p>What is the correct dose and route of BCG vaccine for a newborn?</p>`,
    opts: [`0.1 mL subcutaneous over the deltoid`, `0.05 mL intradermal, left upper arm`, `0.5 mL intramuscular, anterolateral thigh`, `0.1 mL intradermal, right forearm`],
    ans: 1,
    exp: `<p>BCG (live attenuated <i>Mycobacterium bovis</i>) is given <b>intradermally</b> — <b>0.05 mL for infants under 1 month</b> and 0.1 mL thereafter — usually at the <b>insertion of the left deltoid</b>. A wheal appears, followed by a papule at 2–3 weeks, ulceration and a healed scar by about 6–12 weeks. It protects mainly against <b>severe forms</b> of childhood TB (TB meningitis, miliary TB). It is diluted with normal saline and must be used within 4 hours of reconstitution.</p>`,
    app: `BCG is the classic intradermal vaccine; neonate dose is half the older-child dose.`,
    hy: [
      `Most common complication: local abscess/lymphadenitis (BCG adenitis).`,
      `Disseminated BCG disease → think SCID or CGD.`,
      `Not recommended for HIV-infected infants (WHO) once infection is known.`
    ],
    obj: `Neonatal BCG: 0.05 mL intradermally over the left deltoid.`,
    ref: `Ghai Essential Pediatrics, Ch 9; National Immunization guidelines (India/Nepal); WHO BCG position paper`
  },
  {
    exam: 'PG', topic: 'Cold chain',
    stem: `<p>The "shake test" is performed at a health facility to check whether which of the following vaccines has been damaged?</p>`,
    opts: [`An adsorbed vaccine (e.g., pentavalent or hepatitis B) that may have frozen`, `Oral polio vaccine exposed to heat`, `Measles–rubella vaccine exposed to light`, `BCG vaccine after reconstitution`],
    ans: 0,
    exp: `<p>Aluminium-<b>adsorbed</b> vaccines — DPT/pentavalent, hepatitis B, TT/Td, PCV, IPV and others — are <b>damaged by freezing</b>: the adjuvant forms granules that sediment rapidly. The <b>shake test</b> compares a suspected vial with a deliberately frozen control; faster sedimentation indicates freeze damage, and the vial is discarded. <b>OPV</b> is the most <b>heat-sensitive</b> vaccine (monitored by the vaccine vial monitor); measles/MR and BCG are sensitive to light and heat.</p>`,
    app: `Freezing → adsorbed vaccines → shake test. Heat → OPV/MR → vaccine vial monitor.`,
    hy: [
      `Vaccines are stored at +2 to +8 °C in ILRs at health facilities.`,
      `VVM: use vial if inner square is lighter than the outer circle.`,
      `Reconstituted MR/BCG: discard after 4–6 hours (toxic shock risk from contamination).`
    ],
    obj: `The shake test detects freeze damage in adsorbed vaccines such as pentavalent and hepatitis B.`,
    ref: `Ghai Essential Pediatrics, Ch 9 (Cold chain); WHO Immunization in Practice`
  },
  {
    exam: 'USMLE', topic: 'Hepatitis B — perinatal exposure',
    stem: `<p>A term infant is born to a mother who is HBsAg-positive and HBeAg-positive. The infant is well and weighs 3.2 kg.</p><p>What is the most appropriate management?</p>`,
    opts: [`Hepatitis B vaccine at 1 month only`, `HBIG only, within 7 days`, `Hepatitis B vaccine and HBIG within 12 hours of birth, then complete the vaccine series`, `Avoid breastfeeding and give vaccine at 2 months`, `Check infant HBsAg at birth and treat if positive`],
    ans: 2,
    exp: `<p>Infants of <b>HBsAg-positive mothers</b> should receive <b>both hepatitis B vaccine and hepatitis B immune globulin (HBIG) within 12 hours of birth</b>, at separate sites, then complete the vaccine series. This prevents &gt; 90% of perinatal transmission. <b>Post-vaccination testing (anti-HBs and HBsAg) at 9–12 months</b> confirms protection. <b>Breastfeeding is allowed</b>. Maternal antiviral therapy (tenofovir) in the third trimester is recommended for high viral loads.</p>`,
    app: `Mother HBsAg+ → "vaccine + HBIG within 12 hours".`,
    hy: [
      `Without prophylaxis, ~90% of infants of HBeAg+ mothers become chronic carriers.`,
      `Mother's status unknown: vaccine within 12 h; HBIG within 7 days if mother found positive (or within 12 h if infant &lt; 2 kg).`,
      `Preterm &lt; 2 kg born to HBsAg-positive mother: birth dose does not count — give 3 more doses.`
    ],
    obj: `Infants of HBsAg-positive mothers need hepatitis B vaccine plus HBIG within 12 hours of birth.`,
    ref: `CDC/ACIP Hepatitis B recommendations; Nelson 21e, Part XVI — Hepatitis B; Ghai Essential Pediatrics, Ch 9`
  },
  {
    exam: 'PG', topic: 'Rotavirus vaccine',
    stem: `<p>Which of the following is a contraindication to rotavirus vaccine?</p>`,
    opts: [`Preterm birth at 32 weeks`, `Mild upper respiratory infection`, `Previous episode of intussusception`, `Exclusive breastfeeding`],
    ans: 2,
    exp: `<p>Contraindications to rotavirus vaccine: <b>history of intussusception</b>, <b>severe combined immunodeficiency</b>, uncorrected congenital GI malformations predisposing to intussusception (e.g., Meckel diverticulum), and severe allergy to a previous dose. Preterm infants are vaccinated at their chronological age (when clinically stable). Breastfeeding and mild illness are not contraindications. Per US ACIP, the <b>maximum age for the first dose is 14 weeks 6 days</b> and all doses must be completed by <b>8 months</b>.</p>`,
    app: `Rotavirus vaccine → think of the two main risks: intussusception and SCID (vaccine-strain disease).`,
    hy: [
      `Rotavirus vaccine is a live oral vaccine.`,
      `Slight increase in intussusception risk in the week after the first dose.`,
      `Rotavirus is the most common cause of severe dehydrating diarrhea in children &lt; 5 years.`
    ],
    obj: `A history of intussusception and SCID are contraindications to rotavirus vaccine.`,
    ref: `CDC Pink Book — Rotavirus; Ghai Essential Pediatrics, Ch 9; Nelson 21e, Part XVI — Rotaviruses`
  },
  {
    exam: 'USMLE', topic: 'Preterm vaccination',
    stem: `<p>A boy born at 29 weeks of gestation is now 8 weeks old (chronological age) and still in the NICU, weighing 1.9 kg. He is clinically stable on room air. His mother is HBsAg-negative.</p><p>Which statement about his routine immunizations is correct?</p>`,
    opts: [`Vaccines should be delayed until corrected age is 2 months`, `He should receive his 2-month vaccines now, at full doses`, `Vaccine doses should be halved because of his low weight`, `Only oral vaccines may be given in the NICU`, `Vaccines should be delayed until weight exceeds 2.5 kg`],
    ans: 1,
    exp: `<p>Medically stable preterm infants are vaccinated according to their <b>chronological age</b>, using <b>full doses</b> and standard schedules — regardless of birth weight or gestational age. The only weight-related exception is <b>hepatitis B</b>: in infants &lt; 2 kg born to <b>HBsAg-negative mothers</b>, the first dose is delayed until 1 month of age or hospital discharge. Rotavirus vaccine can be given (ideally at or after discharge per local policy) if the infant meets age criteria.</p>`,
    app: `"Immunize by the calendar, not by corrected age, and never reduce doses."`,
    hy: [
      `Monitor very preterm infants for apnea/bradycardia after the first vaccinations.`,
      `Palivizumab or nirsevimab for RSV prophylaxis in eligible preterm infants.`,
      `Corrected age is used for growth and development, not immunization.`
    ],
    obj: `Stable preterm infants receive full-dose vaccines at their chronological age.`,
    ref: `CDC General Best Practice Guidelines — Special Situations; Nelson 21e, Part XVI — Immunization Practices`
  },
  {
    exam: 'PG', topic: 'Measles–rubella vaccine',
    stem: `<p>In the national immunization schedules of India and Nepal, at what age is the first dose of measles–rubella (MR) vaccine routinely given?</p>`,
    opts: [`At birth`, `6 weeks`, `9 months`, `18 months`],
    ans: 2,
    exp: `<p>In high-burden countries, the first dose of measles-containing vaccine is given at <b>9 months</b> (India: MR at 9–12 months and 16–24 months; Nepal: MR at 9 months and 15 months). Earlier vaccination is less effective because <b>maternal antibodies</b> interfere; in outbreaks or for high-risk infants, an extra dose can be given from <b>6 months</b> (not counted in the routine series). In the US, MMR is given at 12–15 months and 4–6 years.</p>`,
    app: `Measles vaccine timing balances waning maternal antibody (later is better) against early exposure risk (earlier in endemic areas).`,
    hy: [
      `MMR before international travel: from 6 months; that dose does not count.`,
      `Seroconversion ~85% at 9 months vs ~95% at 12 months.`,
      `Live vaccine — avoid in pregnancy and severe immunodeficiency.`
    ],
    obj: `In India and Nepal, the first MR dose is given at 9 months of age.`,
    ref: `Ghai Essential Pediatrics, Ch 9; Government of India UIP & Nepal NIP schedules; WHO measles position paper`
  },
  {
    exam: 'USMLE', topic: 'DTaP — contraindications vs precautions',
    stem: `<p>A 4-month-old girl received her second DTaP dose 2 months ago. Within 48 hours she developed fever of 40.6°C and inconsolable crying lasting 4 hours, which resolved. She is now well and due for her next dose.</p><p>What is the most appropriate action?</p>`,
    opts: [`DTaP is permanently contraindicated; switch to DT`, `Give DTaP after weighing benefits and risks; these events are precautions, not contraindications`, `Give tetanus toxoid alone`, `Defer all vaccines until age 2 years`, `Give DTaP only with prophylactic corticosteroids`],
    ans: 1,
    exp: `<p>After DTaP, <b>fever ≥ 40.5°C within 48 h, persistent inconsolable crying ≥ 3 h, hypotonic-hyporesponsive episode within 48 h, and seizure within 3 days</b> are <b>precautions</b>, not contraindications — the vaccine can be given when benefits outweigh risks (usually yes, given the danger of pertussis). The only absolute contraindications are <b>anaphylaxis</b> to a prior dose or component and <b>encephalopathy within 7 days</b> of a pertussis-containing vaccine not attributable to another cause (then use DT).</p>`,
    app: `Separate the two lists: contraindication (anaphylaxis, encephalopathy within 7 days) vs precautions (high fever, prolonged crying, HHE, seizure, progressive neurologic disorder).`,
    hy: [
      `Acellular pertussis vaccines cause fewer reactions than whole-cell vaccines.`,
      `Guillain–Barré within 6 weeks of a tetanus-toxoid vaccine is a precaution.`,
      `Mild illness, antibiotics and family history of seizures are not contraindications.`
    ],
    obj: `High fever and persistent crying after DTaP are precautions; anaphylaxis and encephalopathy within 7 days are contraindications.`,
    ref: `CDC Pink Book — Pertussis/Contraindications; Nelson 21e, Part XVI — Immunization Practices`
  },
  {
    exam: 'USMLE', topic: 'Tetanus wound management',
    stem: `<p>A 9-year-old boy steps on a rusty nail in a farmyard, producing a deep puncture wound contaminated with soil. He has received 5 doses of DTaP; the last was at age 4 years (5 years and 6 months ago).</p><p>Which is the most appropriate tetanus prophylaxis?</p>`,
    opts: [`No tetanus prophylaxis needed`, `Tetanus immune globulin only`, `Tdap (or Td) booster without tetanus immune globulin`, `Tdap and tetanus immune globulin`, `Complete a new primary series of three doses`],
    ans: 2,
    exp: `<p>For a <b>dirty or major wound</b> in a patient with <b>≥ 3 documented tetanus toxoid doses</b>, a booster is needed if the <b>last dose was ≥ 5 years ago</b>; TIG is not needed. For clean minor wounds, a booster is needed only if ≥ 10 years have passed. TIG is added only when the vaccination history is <b>unknown or &lt; 3 doses</b> and the wound is dirty. For children 7–10 years, Tdap is used (it can count as the adolescent dose per ACIP).</p>`,
    app: `Two questions: (1) Clean minor or dirty wound? (2) ≥ 3 doses and how long since the last? TIG only if &lt; 3 doses/unknown + dirty wound.`,
    hy: [
      `Clean minor wound: booster if last dose ≥ 10 years ago.`,
      `Dirty wound: booster if last dose ≥ 5 years ago.`,
      `Unknown or &lt; 3 doses + dirty wound: vaccine + TIG.`
    ],
    obj: `A dirty wound needs a tetanus booster if the last dose was ≥ 5 years ago; TIG is only for those with &lt; 3 or unknown doses.`,
    ref: `CDC — Tetanus wound management; Nelson 21e, Part XVI — Tetanus; First Aid Step 2 CK`
  },
  {
    exam: 'USMLE', topic: 'HPV vaccine',
    stem: `<p>An 11-year-old girl is seen for a routine visit and receives her first dose of 9-valent HPV vaccine. Her mother asks how many doses she will need.</p><p>According to CDC/ACIP recommendations, what is the correct schedule?</p>`,
    opts: [`A single dose is sufficient`, `2 doses, 6–12 months apart`, `3 doses at 0, 1–2 and 6 months`, `2 doses, 1 month apart`, `3 doses, only after sexual debut`],
    ans: 1,
    exp: `<p>ACIP recommends HPV vaccination routinely at <b>11–12 years</b> (can start at 9). If the series is <b>started before the 15th birthday</b>, <b>2 doses</b> given <b>6–12 months apart</b> are sufficient. Persons starting at 15–26 years, or those who are immunocompromised, need <b>3 doses (0, 1–2, 6 months)</b>. (WHO, since 2022, also endorses a single-dose schedule for girls 9–14 years in national programmes, but US exam questions follow ACIP.)</p>`,
    app: `Start age decides the schedule: &lt; 15 years → 2 doses; ≥ 15 or immunocompromised → 3 doses.`,
    hy: [
      `HPV 16/18 cause most cervical cancers; HPV 6/11 cause genital warts.`,
      `Vaccinate regardless of sexual activity; best given before exposure.`,
      `Syncope after adolescent vaccination — observe seated for 15 minutes.`
    ],
    obj: `HPV vaccine started before age 15 needs 2 doses 6–12 months apart (ACIP).`,
    ref: `CDC/ACIP HPV vaccination recommendations; WHO HPV position paper (2022); Nelson 21e, Part XVI — Human Papillomaviruses`
  }
]);
