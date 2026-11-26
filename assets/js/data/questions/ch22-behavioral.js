/* Chapter 22 — Behavioral Disorders in Children (original questions) */
PMM.addQuestions(22, [
  {
    exam: 'USMLE', topic: 'ADHD in preschoolers',
    stem: `<p>A 4½-year-old boy has been expelled from two preschools for being unable to sit for circle time, running around constantly, interrupting and grabbing toys. Similar behavior occurs at home for the past 10 months. Hearing and vision are normal, and he meets developmental milestones. Validated rating scales from parents and teachers support ADHD, combined presentation.</p><p>What is the most appropriate first-line treatment?</p>`,
    opts: [`Methylphenidate`, `Atomoxetine`, `Parent training in behavior management (PTBM)`, `Risperidone`, `Elimination diet`],
    ans: 2,
    exp: `<p>For <b>preschool children (4–5 years)</b> with ADHD, the AAP 2019 guideline recommends <b>evidence-based parent training in behavior management (PTBM)</b> and/or behavioral classroom interventions as <b>first-line</b>. <b>Methylphenidate</b> may be considered if behavioral interventions do not provide significant improvement and moderate–severe impairment persists. For children <b>≥ 6 years</b>, first-line is <b>FDA-approved medication (stimulants) together with behavioral therapy</b>.</p><p>Diagnostic criteria: symptoms for ≥ 6 months, present in <b>≥ 2 settings</b>, several symptoms before age 12, causing impairment.</p>`,
    app: `ADHD treatment depends on age: 4–5 years → behavioral first; ≥ 6 years → stimulant + behavioral therapy.`,
    hy: [
      `Stimulant side effects: appetite suppression, weight loss, insomnia, tics; monitor growth, BP and HR.`,
      `Screen for comorbidities: ODD, learning disorders, anxiety, depression, autism.`,
      `Non-stimulants: atomoxetine, guanfacine, clonidine (useful with tics).`
    ],
    obj: `First-line treatment for ADHD in preschoolers (4–5 years) is parent training in behavior management.`,
    ref: `AAP Clinical Practice Guideline for ADHD (Pediatrics 2019); Nelson 21e, Part III — Attention-Deficit/Hyperactivity Disorder`
  },
  {
    exam: 'USMLE', topic: 'Autism spectrum disorder',
    stem: `<p>At an 18-month visit, a boy has no words, does not point to show interest, does not respond to his name and rarely makes eye contact. He lines up toys repetitively and becomes very upset when his routine changes. He walked at 12 months. The M-CHAT-R/F screen is positive.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Reassure and rescreen at 24 months`, `Refer for comprehensive developmental/diagnostic evaluation and audiology, and to early intervention services`, `Order brain MRI`, `Begin risperidone`, `Order a lead level and wait for results before referral`],
    ans: 1,
    exp: `<p>Deficits in <b>social communication</b> (no pointing, poor eye contact, no response to name, no words) and <b>restricted, repetitive behaviors</b> (lining up toys, insistence on sameness) suggest <b>autism spectrum disorder</b>. With a positive <b>M-CHAT-R/F</b> (recommended at 18 and 24 months), the child should be referred <b>simultaneously</b> for a <b>diagnostic evaluation</b>, <b>audiology</b>, and <b>early intervention</b> — intervention should not wait for a formal diagnosis. Genetic testing (chromosomal microarray, fragile X) is recommended after diagnosis. MRI is not routine.</p>`,
    app: `Positive autism screen → refer for diagnosis + hearing test + early intervention all at once.`,
    hy: [
      `Red flags: no babbling/pointing by 12 mo, no single words by 16 mo, no 2-word phrases by 24 mo, any regression.`,
      `Applied behavior analysis (ABA) and speech/occupational therapy are core interventions.`,
      `Risperidone/aripiprazole for severe irritability/aggression only.`
    ],
    obj: `A child with a positive autism screen needs simultaneous referral for diagnostic evaluation, audiology and early intervention.`,
    ref: `AAP Clinical Report: Identification, Evaluation, and Management of Children With ASD (2020); Nelson 21e, Part III — Autism Spectrum Disorder`
  },
  {
    exam: 'PG', topic: 'Breath-holding spells',
    stem: `<p>An 18-month-old child, when frustrated, cries vigorously, then stops breathing, turns blue and briefly becomes limp, recovering within a minute. Which investigation and treatment is most appropriate?</p>`,
    opts: [`EEG and start valproate`, `Check hemoglobin/iron status and treat iron deficiency if present; reassure`, `Brain MRI`, `Start atropine`],
    ans: 1,
    exp: `<p>These are <b>cyanotic breath-holding spells</b> — common between <b>6 months and 6 years</b>, triggered by anger or frustration; the child cries, holds breath in expiration, becomes cyanotic, may lose consciousness and even have brief clonic jerks, then recovers quickly. <b>Pallid spells</b> follow minor painful trauma (vagally mediated bradycardia). They are benign and resolve with age. <b>Iron-deficiency anemia</b> is associated, and <b>iron therapy</b> reduces frequency even without anemia. No EEG or antiepileptic drugs are needed.</p>`,
    app: `Trigger (crying/pain) → color change → brief LOC → rapid recovery = breath-holding spell, not epilepsy.`,
    hy: [
      `Unlike seizures, the event is always provoked and cyanosis/pallor precedes loss of consciousness.`,
      `Parents should avoid reinforcing the behavior.`,
      `Consider ECG in pallid spells or atypical cases (long QT).`
    ],
    obj: `Breath-holding spells are benign; check for and treat iron deficiency, which reduces their frequency.`,
    ref: `Ghai Essential Pediatrics, Ch 3 & 18; Nelson 21e, Part III — Tantrums and Breath-Holding Spells`
  },
  {
    exam: 'USMLE', topic: 'Sleep terrors',
    stem: `<p>A 5-year-old boy wakes about 90 minutes after falling asleep, sits up screaming, is sweaty with a racing heart and appears terrified. He does not respond to his parents' comforting and returns to sleep after 10 minutes. In the morning he has no memory of the event. This happens about once a week.</p><p>What is the most appropriate management?</p>`,
    opts: [`EEG to exclude epilepsy`, `Start a benzodiazepine at bedtime`, `Reassure, ensure a safe environment and adequate sleep; avoid waking him during episodes`, `Refer for psychotherapy for trauma`, `Polysomnography for all children`],
    ans: 2,
    exp: `<p><b>Sleep terrors (night terrors)</b> are a <b>non-REM (stage N3) parasomnia</b>, occurring in the <b>first third of the night</b>, with intense autonomic arousal, inconsolability and <b>no recall</b>. They are common in preschool children, often familial and outgrown. Management: <b>reassurance</b>, a <b>safe environment</b>, avoiding sleep deprivation and not attempting to wake the child. Scheduled awakening before the usual time may help frequent episodes.</p><p><b>Nightmares</b> occur during <b>REM sleep</b> in the <b>last third</b> of the night; the child wakes fully and remembers the dream.</p>`,
    app: `Timing + recall distinguish them: early night + no memory = night terror (NREM); late night + vivid recall = nightmare (REM).`,
    hy: [
      `Sleepwalking and confusional arousals are also NREM parasomnias.`,
      `Nocturnal frontal lobe seizures: stereotyped, brief, multiple per night.`,
      `Obstructive sleep apnea can trigger parasomnias.`
    ],
    obj: `Sleep terrors are NREM parasomnias with no recall; reassurance and safety are the mainstay.`,
    ref: `Nelson 21e, Part III — Sleep Medicine (Parasomnias); First Aid Step 2 CK — Psychiatry`
  },
  {
    exam: 'PG', topic: 'Nocturnal enuresis',
    stem: `<p>A 7-year-old boy wets the bed 4–5 nights a week. He has never been dry at night, is dry during the day and has normal urinalysis and examination. What is the most effective long-term treatment?</p>`,
    opts: [`Imipramine`, `Enuresis alarm`, `Fluid restriction alone`, `Oxybutynin`],
    ans: 1,
    exp: `<p><b>Primary monosymptomatic nocturnal enuresis</b> — never dry at night, no daytime symptoms — is common (normal until about 5 years), more frequent in boys, familial, and often resolves spontaneously (~15% per year). After age 5–6, first-line treatments are the <b>enuresis alarm</b> (highest long-term cure rate, lowest relapse; needs motivated family and several weeks) and <b>desmopressin</b> (rapid effect, useful for sleepovers; higher relapse after stopping; risk of hyponatremia — restrict evening fluids). Imipramine is rarely used (cardiotoxicity in overdose).</p>`,
    app: `Primary monosymptomatic enuresis &gt; 5–6 y → alarm (long-term) or desmopressin (short-term).`,
    hy: [
      `Secondary enuresis (after ≥ 6 months dry): look for UTI, diabetes mellitus/insipidus, constipation, stress, sleep apnea.`,
      `Treat constipation first if present.`,
      `Behavioral measures: voiding before bed, reward charts, avoid punishment.`
    ],
    obj: `The enuresis alarm offers the best long-term cure for primary nocturnal enuresis.`,
    ref: `Ghai Essential Pediatrics, Ch 3; Nelson 21e, Part XXIII — Enuresis and Voiding Dysfunction; ICCS guidelines`
  },
  {
    exam: 'USMLE', topic: 'Tourette syndrome',
    stem: `<p>A 10-year-old boy has had repeated eye blinking, shoulder shrugging and facial grimacing for 2 years, and for the past 14 months has been making throat-clearing and sniffing noises. He can briefly suppress them in class but then feels an urge to release them. Symptoms wax and wane. He also has difficulty concentrating and is very particular about arranging his books.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Provisional tic disorder`, `Persistent (chronic) motor tic disorder`, `Tourette syndrome`, `Sydenham chorea`, `Absence epilepsy`],
    ans: 2,
    exp: `<p><b>Tourette syndrome</b> requires <b>multiple motor tics and at least one vocal tic</b> (not necessarily simultaneously) for <b>more than 1 year</b> since first tic onset, beginning <b>before age 18</b>. Tics are preceded by a premonitory urge, are temporarily suppressible and wax and wane. Common comorbidities: <b>ADHD</b> and <b>OCD</b> (he arranges books). Coprolalia occurs in a minority. First-line treatment for impairing tics: <b>behavioral therapy (CBIT)</b>; medications include <b>α₂-agonists (clonidine, guanfacine)</b>, then aripiprazole.</p><p>Provisional tic disorder: tics &lt; 1 year. Persistent motor tic disorder: motor or vocal tics (not both) &gt; 1 year.</p>`,
    app: `Count tic types and duration: motor + vocal for &gt; 1 year = Tourette.`,
    hy: [
      `Stimulants are not contraindicated in children with ADHD and tics.`,
      `PANDAS/PANS: abrupt-onset OCD/tics after streptococcal infection (controversial).`,
      `Sydenham chorea: involuntary, non-suppressible movements after rheumatic fever.`
    ],
    obj: `Tourette syndrome = multiple motor + ≥ 1 vocal tic for &gt; 1 year, onset &lt; 18 years, often with ADHD/OCD.`,
    ref: `Nelson 21e, Part III — Tic Disorders; DSM-5-TR; First Aid Step 2 CK — Psychiatry`
  },
  {
    exam: 'PG', topic: 'Pica',
    stem: `<p>A 3-year-old child regularly eats mud and paint flakes from the walls of an old house. Which two conditions are most important to screen for?</p>`,
    opts: [`Vitamin D deficiency and rickets`, `Iron-deficiency anemia and lead poisoning`, `Hypothyroidism and celiac disease`, `Zinc toxicity and Wilson disease`],
    ans: 1,
    exp: `<p><b>Pica</b> — persistent eating of non-nutritive substances (soil, clay, paint, chalk) beyond ~2 years of age for at least 1 month — is associated with <b>iron deficiency</b> (both a cause and a consequence) and is a major route of <b>lead poisoning</b> (old lead-based paint, contaminated soil). Screen with <b>CBC/ferritin</b> and <b>blood lead level</b>. Pica also increases the risk of intestinal parasites (toxocariasis, ascariasis) and bezoars.</p>`,
    app: `Pica → iron + lead (+ worms).`,
    hy: [
      `Pica is common in children with intellectual disability and autism.`,
      `Geophagia is associated with iron and zinc deficiency.`,
      `Lead and iron deficiency worsen each other (shared absorption pathways).`
    ],
    obj: `Children with pica should be screened for iron-deficiency anemia and lead poisoning.`,
    ref: `Ghai Essential Pediatrics, Ch 3; Nelson 21e, Part III — Rumination and Pica`
  },
  {
    exam: 'USMLE', topic: 'Oppositional defiant disorder',
    stem: `<p>A 9-year-old boy has been argumentative and defiant with his parents and teachers for 10 months. He often loses his temper, refuses to follow rules, deliberately annoys his sister, blames others for his mistakes and is often spiteful. He has not been physically aggressive, destroyed property, stolen or run away.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Conduct disorder`, `Oppositional defiant disorder`, `Intermittent explosive disorder`, `Antisocial personality disorder`, `Disruptive mood dysregulation disorder`],
    ans: 1,
    exp: `<p><b>Oppositional defiant disorder (ODD)</b>: a pattern of <b>angry/irritable mood, argumentative/defiant behavior and vindictiveness</b> lasting <b>≥ 6 months</b>, directed mainly at authority figures, without serious violation of others' rights. <b>Conduct disorder</b> involves aggression to people or animals, destruction of property, deceitfulness/theft or serious rule violations. <b>Antisocial personality disorder</b> cannot be diagnosed before age 18. <b>DMDD</b> features severe temper outbursts ≥ 3 times/week with persistently irritable mood between outbursts, onset 6–10 years. First-line treatment for ODD: <b>parent management training</b>.</p>`,
    app: `Defiance without violating rights → ODD; violating rights/laws → conduct disorder; ≥ 18 → antisocial PD.`,
    hy: [
      `ADHD commonly coexists with ODD.`,
      `Conduct disorder may progress to antisocial personality disorder.`,
      `DMDD cannot be diagnosed before 6 or after 18 years.`
    ],
    obj: `ODD is defiance, anger and vindictiveness for ≥ 6 months without serious violation of others' rights.`,
    ref: `DSM-5-TR; Nelson 21e, Part III — Disruptive, Impulse-Control, and Conduct Disorders; First Aid Step 2 CK — Psychiatry`
  },
  {
    exam: 'USMLE', topic: 'Physical abuse',
    stem: `<p>A 4-month-old boy is brought because he is "not moving his right leg." His father says the infant rolled off the sofa onto a carpeted floor. The infant cannot yet roll over. Radiographs show a spiral fracture of the right femur. There are bruises of different colors on the infant's chest and ear.</p><p>In addition to treating the fracture and ensuring the child's safety, which is the most appropriate next step?</p>`,
    opts: [`Discharge with orthopedic follow-up`, `Serum calcium and vitamin D only`, `Skeletal survey, consider head imaging and retinal examination, and report to child protective services`, `Bone densitometry`, `Wait for the mother to provide a second history`],
    ans: 2,
    exp: `<p>Red flags for <b>physical abuse</b>: a history inconsistent with the infant's development (a 4-month-old who cannot roll), a <b>femur fracture in a non-ambulatory infant</b>, and <b>bruising in a non-mobile infant</b>, especially on the <b>TEN-4</b> regions (Torso, Ears, Neck in children &lt; 4 years; <b>any bruise in infants &lt; 4 months</b>). Required: <b>skeletal survey</b> (occult fractures — classic metaphyseal lesions, posterior rib fractures), <b>neuroimaging</b> (abusive head trauma is often occult in infants) and <b>dilated retinal examination</b>, coagulation screen, and mandatory <b>report to child protective services</b> on reasonable suspicion. Admission may be needed for safety.</p>`,
    app: `Mechanism doesn't match development + injury pattern → suspect abuse → skeletal survey + report (reasonable suspicion, not proof).`,
    hy: [
      `Highly specific fractures: classic metaphyseal ("corner/bucket-handle") lesions, posterior rib fractures, scapular and sternal fractures.`,
      `Abusive head trauma: subdural hemorrhages, retinal hemorrhages, encephalopathy.`,
      `Differential: osteogenesis imperfecta, bleeding disorders — but evaluation does not delay reporting.`
    ],
    obj: `Suspected abuse in an infant requires a skeletal survey, neuroimaging/retinal exam and a report to child protective services.`,
    ref: `AAP Clinical Report: Evaluating Children With Fractures for Child Physical Abuse; Nelson 21e, Part I — Abused and Neglected Children`
  },
  {
    exam: 'PG', topic: 'Temper tantrums',
    stem: `<p>A 2-year-old child has frequent temper tantrums when denied a toy, lasting 2–5 minutes, with crying and lying on the floor. Development and growth are normal. What is the most appropriate advice to parents?</p>`,
    opts: [`Give the child the toy to stop the tantrum`, `Ignore the tantrum while keeping the child safe, and praise good behavior`, `Physical punishment to discourage recurrence`, `Refer urgently to a child psychiatrist`],
    ans: 1,
    exp: `<p><b>Temper tantrums</b> are a normal part of development between <b>1 and 4 years</b>, peaking around 2–3 years, reflecting frustration as the child seeks autonomy with limited language. Management: <b>remain calm, ensure safety, ignore the tantrum (planned ignoring) or use time-out</b>, do not give in (which reinforces the behavior), and <b>praise positive behavior</b>. Physical punishment is harmful and ineffective. Red flags for referral: tantrums persisting beyond 5 years, very frequent or prolonged tantrums, self-injury, aggression, or associated developmental problems.</p>`,
    app: `Normal behavior at the normal age → behavioral advice, not referral.`,
    hy: [
      `Positive reinforcement is the most effective behavior-shaping tool.`,
      `Time-out: about 1 minute per year of age.`,
      `Consistent responses by all caregivers matter.`
    ],
    obj: `Temper tantrums in toddlers are normal; manage with calm planned ignoring and praise for good behavior.`,
    ref: `Ghai Essential Pediatrics, Ch 3; Nelson 21e, Part III — Tantrums and Breath-Holding Spells`
  }
]);
