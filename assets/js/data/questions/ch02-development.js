/* Chapter 2 — Development (original questions) */
PMM.addQuestions(2, [
  {
    exam: 'PG', topic: 'Social milestones',
    stem: `<p>A mother asks when her baby will first smile in response to her face and voice. At what age does a social (responsive) smile normally appear?</p>`,
    opts: [`2–4 weeks`, `6–8 weeks`, `4 months`, `6 months`],
    ans: 1,
    exp: `<p>The <b>social smile appears at about 6–8 weeks (2 months)</b> and is the first social milestone. Absence of a social smile by 3 months is a red flag (visual impairment, autism spectrum disorder, global delay). By 4 months infants laugh aloud; by 6–7 months stranger anxiety begins.</p>`,
    app: `Learn milestones as anchor points in each domain (gross motor, fine motor, language, social) and the "limit age" after which absence is a red flag.`,
    hy: [
      `Social smile 2 mo → laughs 4 mo → stranger anxiety 6–9 mo → waves bye-bye 9–10 mo → plays pat-a-cake 9–12 mo.`,
      `No social smile by 3 months = red flag.`,
      `Separation anxiety peaks around 12–18 months.`
    ],
    obj: `The social smile appears at 6–8 weeks; its absence by 3 months requires evaluation.`,
    ref: `Ghai Essential Pediatrics, Ch 3 Development; Nelson 21e, Part II — The First Year; First Aid Step 2 CK — Developmental milestones`
  },
  {
    exam: 'USMLE', topic: 'Milestones — infant age',
    stem: `<p>During a well-child visit, an infant sits steadily without support, crawls, and pulls to stand holding furniture. She transfers objects between hands and picks up a raisin using her thumb and the side of her index finger. She says "dada" and "mama" but not specifically to her parents, cries when a stranger approaches, and plays peek-a-boo.</p><p>These milestones are most consistent with which age?</p>`,
    opts: [`4 months`, `6 months`, `9 months`, `12 months`, `15 months`],
    ans: 2,
    exp: `<p>Pulling to stand, crawling, an <b>immature (inferior) pincer grasp</b>, non-specific "mama/dada", <b>stranger anxiety</b> and peek-a-boo are all <b>9-month</b> milestones. At 6 months the infant sits with support (tripod) and uses a raking grasp; at 12 months she walks with one hand held or independently, has a mature pincer grasp and uses 1–3 words meaningfully.</p>`,
    app: `Anchor on the most advanced skill in each domain: gross motor (pulls to stand), fine motor (inferior pincer), language (non-specific mama/dada) — all converge on 9 months.`,
    hy: [
      `Sits without support: 6–8 mo; pulls to stand: 9 mo; walks alone: 12–15 mo (red flag: not walking by 18 mo).`,
      `Raking grasp 6 mo → inferior pincer 9 mo → mature pincer 12 mo.`,
      `Object permanence develops ~9 months (searches for hidden objects).`
    ],
    obj: `A 9-month-old pulls to stand, has an inferior pincer grasp, babbles mama/dada non-specifically and shows stranger anxiety.`,
    ref: `First Aid Step 2 CK — Developmental milestones; Nelson 21e, Part II — The First Year; Ghai, Ch 3`
  },
  {
    exam: 'USMLE', topic: 'Speech delay',
    stem: `<p>A 2-year-old boy is brought to the clinic because he says only 4 words. He points to objects he wants, brings toys to show his mother, makes good eye contact and follows simple commands when gestures are used. He had several episodes of otitis media in the past year. Gross and fine motor development are normal.</p><p>Which of the following is the most appropriate next step?</p>`,
    opts: [`Reassure the parents and reassess in 6 months`, `Referral for psychoeducational (IQ) testing`, `MRI of the brain`, `Formal audiologic evaluation`, `Start a trial of speech therapy without further testing`],
    ans: 3,
    exp: `<p>By 2 years a child should have at least <b>50 words and 2-word phrases</b>. Isolated expressive language delay with intact social communication (pointing, showing, eye contact) in a child with <b>recurrent otitis media</b> raises concern for <b>conductive hearing loss</b>. <b>Every child with speech or language delay needs a formal audiologic evaluation first</b>, because hearing loss is common, treatable and changes management.</p><p>Reassurance is inappropriate for a 2-year-old with only 4 words. Speech therapy will usually follow, but hearing must be assessed first. Imaging is not indicated without neurological findings.</p>`,
    app: `"Speech delay → check hearing first." Then decide between isolated language delay, autism (impaired social communication) and global delay (other domains affected).`,
    hy: [
      `12 mo: 1–3 words; 18 mo: ~10–20 words; 24 mo: ≥ 50 words, 2-word phrases, ~50% intelligible to strangers; 36 mo: 3-word sentences, ~75% intelligible; 4 y: ~100% intelligible.`,
      `Red flags: no babbling by 12 mo, no words by 16 mo, no 2-word phrases by 24 mo, any loss of language at any age.`,
      `Universal newborn hearing screening (OAE/ABR) does not exclude later-onset or conductive loss.`
    ],
    obj: `Any child with language delay should have a formal hearing assessment before other interventions.`,
    ref: `Nelson 21e, Part IV — Language Development and Communication Disorders; First Aid Step 2 CK — Pediatrics`
  },
  {
    exam: 'PG', topic: 'Fine motor — cubes',
    stem: `<p>A child can build a tower of 6 cubes, turns pages of a book one at a time and imitates a vertical stroke, but cannot yet copy a circle. What is the most likely developmental age?</p>`,
    opts: [`15 months`, `18 months`, `2 years`, `3 years`],
    ans: 2,
    exp: `<p>Tower of cubes: <b>2 cubes at 15 months, 3–4 at 18 months, 6–7 at 2 years, 9–10 at 3 years</b>. At 2 years a child turns single pages and imitates vertical (and circular) strokes; <b>copying</b> a circle is a 3-year skill. So the best fit is <b>2 years</b>.</p>`,
    app: `A quick rule: number of cubes ≈ age in years × 3 (2 y → 6, 3 y → 9). Use pages (single vs several) and drawing to confirm.`,
    hy: [
      `Tower: 2 cubes 15 mo; 3–4 cubes 18 mo; 6 cubes 2 y; 9 cubes 3 y.`,
      `Turns 2–3 pages at a time at 18 mo; single pages at 2 y.`,
      `"Imitate" (watches you draw) comes before "copy" (from a picture) by several months.`
    ],
    obj: `A 2-year-old builds a 6-cube tower and turns single pages; 9 cubes and copying a circle are 3-year skills.`,
    ref: `Ghai Essential Pediatrics, Ch 3; Nelson 21e, Part II — The Second Year`
  },
  {
    exam: 'PG', topic: 'Fine motor — drawing',
    stem: `<p>A child can copy a circle, a cross and a square, and copies a triangle from a picture, but is unable to copy a diamond. Which age does this best represent?</p>`,
    opts: [`3 years`, `4 years`, `5 years`, `7 years`],
    ans: 2,
    exp: `<p>Copying shapes: <b>circle 3 y, cross 4 y, square 4–4½ y, triangle 5 y, diamond 6–7 y</b>. Copying a triangle but not a diamond places the child at <b>5 years</b>.</p>`,
    app: `List the shapes in order of age (circle → cross → square → triangle → diamond) and pick the age of the last shape the child can copy.`,
    hy: [
      `Circle 3 y · Cross 4 y · Square 4–4.5 y · Triangle 5 y · Diamond 6–7 y.`,
      `Draws a person with 3 parts at 4 y, 6 parts at 5 y.`,
      `Hops on one foot at 4 y; skips at 5 y.`
    ],
    obj: `Copying a triangle is a 5-year skill; a diamond is copied at 6–7 years.`,
    ref: `Ghai Essential Pediatrics, Ch 3; First Aid Step 2 CK — Developmental milestones`
  },
  {
    exam: 'USMLE', topic: 'Developmental regression',
    stem: `<p>A 20-month-old girl is evaluated because she has "stopped using her hands." She developed normally until 12 months, said several words and fed herself. Over the past 6 months she has lost her words, stopped reaching for toys and now makes repetitive hand-wringing movements. She has episodes of hyperventilation while awake. Her head circumference was at the 50th percentile at birth and is now at the 5th percentile.</p><p>Mutation in which gene is most likely responsible?</p>`,
    opts: [`FMR1`, `MECP2`, `UBE3A`, `TSC2`, `DMD`],
    ans: 1,
    exp: `<p>Normal early development followed by <b>regression with loss of purposeful hand use</b>, <b>stereotypic hand-wringing</b>, loss of language, breathing irregularities and <b>deceleration of head growth</b> in a girl is classic for <b>Rett syndrome</b>, caused by mutations in <b>MECP2</b> (X-linked dominant; usually lethal in males).</p><p>FMR1 → fragile X (no regression). UBE3A → Angelman syndrome (happy demeanor, ataxia, seizures, present from infancy). TSC2 → tuberous sclerosis. DMD → Duchenne muscular dystrophy (boys, proximal weakness).</p>`,
    app: `Developmental regression is always pathological. Girl + loss of hand use + hand-wringing + acquired microcephaly = Rett syndrome.`,
    hy: [
      `Regression of milestones: think Rett, neurodegenerative/lysosomal disease, autism (language regression), Landau–Kleffner (acquired aphasia with epileptiform EEG), SSPE.`,
      `Rett: onset 6–18 months; seizures, scoliosis and prolonged QTc are common.`,
      `Angelman = maternal 15q11–13 deletion; Prader–Willi = paternal deletion.`
    ],
    obj: `Rett syndrome (MECP2) presents in girls with regression, loss of purposeful hand use, stereotypies and acquired microcephaly.`,
    ref: `Nelson 21e, Part XXVI — Neurodegenerative disorders of childhood; Ghai Essential Pediatrics, Ch 3 & 18`
  },
  {
    exam: 'PG', topic: 'Handedness',
    stem: `<p>A 9-month-old infant consistently reaches for objects only with her right hand. Which of the following is the most appropriate interpretation?</p>`,
    opts: [`Normal; hand preference is established by 6 months`, `Suggests weakness of the left upper limb (e.g., hemiparesis) and needs evaluation`, `Predicts above-average intelligence`, `Is a normal variant seen in children with older siblings`],
    ans: 1,
    exp: `<p>Hand dominance normally develops <b>after 18 months</b> and is established by about 3–4 years. A clear hand preference <b>before 12–18 months</b> suggests weakness of the <b>opposite (non-used) limb</b> — e.g., <b>hemiplegic cerebral palsy</b> or brachial plexus injury — and warrants a neurological examination.</p>`,
    app: `Early handedness is a "soft" red flag: think of a problem with the hand that is not being used.`,
    hy: [
      `Hand preference before 1 year → look for contralateral hemiparesis.`,
      `Hemiplegic CP is often due to perinatal arterial ischemic stroke.`,
      `Persistence of primitive reflexes or asymmetric reflexes are other early clues to CP.`
    ],
    obj: `Hand preference before 12–18 months is abnormal and suggests weakness of the other limb.`,
    ref: `Ghai Essential Pediatrics, Ch 3; Nelson 21e, Part XXVI — Cerebral Palsy`
  },
  {
    exam: 'USMLE', topic: 'Primitive & postural reflexes',
    stem: `<p>A 10-month-old infant is held prone in the air and suddenly lowered towards the examination table; she extends both arms and spreads her fingers as if to break the fall. Which of the following is true about this reflex?</p>`,
    opts: [`It is present at birth and disappears by 4 months`, `Its persistence beyond 6 months indicates cerebral palsy`, `It appears at about 8–9 months and persists throughout life`, `It is a spinal reflex mediated at the S1 level`, `An asymmetric response is normal before 1 year`],
    ans: 2,
    exp: `<p>This is the <b>parachute reflex</b>, a protective <b>postural</b> reflex that <b>appears at 8–9 months and persists for life</b>. An <b>asymmetric</b> parachute response suggests hemiparesis.</p><p>In contrast, <b>primitive</b> reflexes are present at birth and disappear as cortical control matures: Moro (by 4–6 months), rooting (~4 months), palmar grasp (3–4 months), asymmetric tonic neck reflex (4–6 months), plantar grasp (9–12 months). Persistence of primitive reflexes beyond their expected age suggests CNS dysfunction such as cerebral palsy.</p>`,
    app: `Separate "primitive" reflexes (disappear) from "postural/protective" reflexes (appear and stay). The parachute is the classic one that persists.`,
    hy: [
      `Moro disappears by 4–6 months; asymmetric Moro → brachial plexus injury or clavicle fracture.`,
      `ATNR persisting beyond 6 months → CNS abnormality.`,
      `Babinski (extensor plantar) can be normal up to ~12–18 months.`
    ],
    obj: `The parachute reflex appears at 8–9 months and persists lifelong; primitive reflexes disappear in early infancy.`,
    ref: `Nelson 21e, Part XXVI — Neurologic Evaluation; Ghai Essential Pediatrics, Ch 3`
  },
  {
    exam: 'USMLE', topic: 'Corrected age',
    stem: `<p>A 7-month-old boy born at 28 weeks of gestation is seen for follow-up. He holds his head steady, rolls from front to back, reaches for toys and laughs, but cannot yet sit even with support. His mother is worried because her friend's 7-month-old is already sitting.</p><p>Which of the following is the most appropriate assessment?</p>`,
    opts: [`Global developmental delay; refer for early intervention`, `Gross motor delay; obtain an MRI of the brain`, `Development is appropriate for his corrected age`, `Isolated motor delay suggesting spinal muscular atrophy`, `Development should be assessed using chronological age after 6 months`],
    ans: 2,
    exp: `<p>Born at 28 weeks, this infant was 12 weeks (3 months) premature. <b>Corrected age = chronological age − weeks of prematurity</b> = 7 − 3 = <b>4 months</b>. Head control, rolling, reaching and laughing are appropriate 4-month milestones, and sitting is not expected until ~6 months. Development should be assessed by <b>corrected age until 2 years</b> (some use 2–3 years for very preterm infants).</p>`,
    app: `In any premature infant, first calculate corrected age, then compare milestones. Growth parameters are also plotted by corrected age until 2 years.`,
    hy: [
      `Corrected age = chronological age − (40 − gestational age in weeks).`,
      `Use corrected age for development and growth until ~24 months.`,
      `Immunizations are given by chronological age, not corrected age.`
    ],
    obj: `Developmental milestones in preterm infants are judged against corrected age until about 2 years.`,
    ref: `Nelson 21e, Part XI — The High-Risk Infant; Ghai Essential Pediatrics, Ch 3 & 8`
  },
  {
    exam: 'PG', topic: 'Developmental quotient',
    stem: `<p>A 20-month-old child is functioning at a developmental age of 12 months in all domains. What is his developmental quotient (DQ)?</p>`,
    opts: [`60`, `70`, `75`, `167`],
    ans: 0,
    exp: `<p><b>DQ = (developmental age ÷ chronological age) × 100</b> = (12 ÷ 20) × 100 = <b>60</b>. A DQ below 70 indicates significant delay. Delay in two or more domains in a child under 5 years is termed <b>global developmental delay</b>; the commonest identifiable causes include genetic syndromes, perinatal brain injury and CNS malformations.</p>`,
    app: `Developmental age goes on top. Answers above 100 (like 167) come from inverting the formula.`,
    hy: [
      `DQ &lt; 70 = significant delay.`,
      `Global developmental delay: significant delay in ≥ 2 domains in a child &lt; 5 years.`,
      `First-line genetic test for unexplained global delay/intellectual disability: chromosomal microarray (plus fragile X testing).`
    ],
    obj: `DQ = developmental age / chronological age × 100; a DQ under 70 indicates significant delay.`,
    ref: `Ghai Essential Pediatrics, Ch 3; Nelson 21e, Part IV — Developmental Delay and Intellectual Disability`
  }
]);
