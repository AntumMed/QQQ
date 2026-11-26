/* Chapter 21 — Pediatric Neurology (original questions) */
PMM.addQuestions(21, [
  {
    exam: 'USMLE', topic: 'Simple febrile seizure',
    stem: `<p>A 20-month-old girl had a 2-minute generalized tonic-clonic seizure at home on the first day of a febrile illness. On arrival 1 hour later she is alert, playful and interactive, with temperature 39.4°C, a red bulging right tympanic membrane, no meningeal signs and a normal neurological examination. Her immunizations are up to date. This is her first seizure.</p><p>What is the most appropriate management?</p>`,
    opts: [`Lumbar puncture`, `EEG and MRI of the brain`, `Start daily levetiracetam`, `Treat the otitis media, reassure the parents and give seizure first-aid advice`, `Admit for 24 hours of observation and serum electrolytes`],
    ans: 3,
    exp: `<p>This is a <b>simple febrile seizure</b>: age <b>6 months–5 years</b>, <b>generalized</b>, <b>&lt; 15 minutes</b>, <b>single episode in 24 hours</b>, with return to baseline and no CNS infection. The AAP recommends <b>no routine LP, EEG, neuroimaging or blood tests</b> in a well-appearing, immunized child; evaluate and treat the fever source. LP should be considered if there are meningeal signs, the child is 6–12 months with incomplete Hib/pneumococcal immunization, or has been pretreated with antibiotics. <b>Antiepileptics and antipyretics do not prevent recurrence</b> and are not recommended.</p>`,
    app: `Check each feature of "simple" (age, generalized, &lt; 15 min, once in 24 h, normal after). If all met and child is well → reassure.`,
    hy: [
      `Complex febrile seizure: focal, &gt; 15 minutes, or recurrent within 24 hours.`,
      `Risk of later epilepsy after simple febrile seizure ~1–2% (slightly above general population).`,
      `Prolonged seizure at home: rescue benzodiazepine (rectal diazepam, buccal/intranasal midazolam).`
    ],
    obj: `Simple febrile seizures in a well, immunized child need no LP, EEG or imaging; treat the fever source and reassure.`,
    ref: `AAP Clinical Practice Guideline: Febrile Seizures (Pediatrics 2011, reaffirmed); Nelson 21e, Part XXVI — Febrile Seizures; Ghai, Ch 18`
  },
  {
    exam: 'PG', topic: 'Febrile seizure recurrence',
    stem: `<p>Which of the following is a risk factor for recurrence of febrile seizures?</p>`,
    opts: [`First febrile seizure after 3 years of age`, `High-grade fever (&gt; 40°C) at the time of seizure`, `Family history of febrile seizures in a first-degree relative`, `Long duration of fever (&gt; 24 hours) before the seizure`],
    ans: 2,
    exp: `<p>About one-third of children have a recurrence. Major risk factors for <b>recurrence</b>: <b>age &lt; 18 months</b> at first seizure, <b>family history of febrile seizures</b>, <b>low-grade fever</b> at the time of seizure, and <b>short duration of fever (&lt; 1 hour)</b> before the seizure. With none of these, recurrence risk is ~10–15%; with all four, &gt; 70%.</p><p>Risk factors for <b>later epilepsy</b> differ: complex febrile seizures, neurodevelopmental abnormality, family history of epilepsy and short fever duration.</p>`,
    app: `Recurrence: young, family history, low fever, short fever duration. The "opposites" of the options are the true risk factors.`,
    hy: [
      `Most recurrences occur within 1 year.`,
      `Intermittent benzodiazepine prophylaxis is rarely recommended.`,
      `Febrile status epilepticus increases risk of later mesial temporal sclerosis.`
    ],
    obj: `Febrile seizure recurrence risk factors are young age (&lt; 18 mo), family history, low-grade fever and short fever duration.`,
    ref: `Ghai Essential Pediatrics, Ch 18; Nelson 21e, Part XXVI — Febrile Seizures`
  },
  {
    exam: 'USMLE', topic: 'Infantile spasms & tuberous sclerosis',
    stem: `<p>A 6-month-old boy has clusters of sudden flexion of the neck, trunk and arms, especially on waking, for 2 weeks. Since then he has stopped smiling and lost head control. Wood's lamp examination shows four hypopigmented ash-leaf macules. EEG shows high-voltage, chaotic slow waves with multifocal spikes.</p><p>Which is the preferred initial treatment?</p>`,
    opts: [`Carbamazepine`, `Phenytoin`, `Vigabatrin`, `Ethosuximide`, `Ketogenic diet alone`],
    ans: 2,
    exp: `<p>Clusters of flexor spasms, developmental regression and <b>hypsarrhythmia</b> on EEG define <b>infantile spasms (West syndrome)</b>. Ash-leaf macules indicate <b>tuberous sclerosis complex (TSC)</b>, the most common identifiable cause. For infantile spasms due to TSC, <b>vigabatrin</b> is the first-line treatment (monitor for retinal toxicity/visual field loss). For other causes, <b>ACTH or high-dose oral prednisolone</b> (often combined with vigabatrin) is first-line. Rapid treatment improves developmental outcome.</p><p>Carbamazepine and phenytoin can worsen spasms; ethosuximide is for absence seizures.</p>`,
    app: `Infantile spasms: TSC → vigabatrin; other causes → hormonal therapy (ACTH/prednisolone) ± vigabatrin.`,
    hy: [
      `TSC: TSC1 (hamartin) / TSC2 (tuberin); cortical tubers, SEGA, cardiac rhabdomyomas, renal angiomyolipomas, facial angiofibromas.`,
      `mTOR inhibitors (everolimus) for SEGA, angiomyolipoma, refractory seizures.`,
      `Infantile spasms is an epileptic emergency.`
    ],
    obj: `Infantile spasms due to tuberous sclerosis are treated first-line with vigabatrin.`,
    ref: `Nelson 21e, Part XXVI — Seizures in Childhood / Neurocutaneous Syndromes; Ghai Essential Pediatrics, Ch 18`
  },
  {
    exam: 'USMLE', topic: 'Childhood absence epilepsy',
    stem: `<p>A 7-year-old girl's teacher reports she "daydreams" many times a day. During these episodes she stares, flutters her eyelids and does not respond for about 10 seconds, then resumes her activity without confusion. Hyperventilation for 3 minutes in the clinic provokes an episode. Her examination is normal.</p><p>Which EEG finding and treatment are most appropriate?</p>`,
    opts: [`Hypsarrhythmia; ACTH`, `Generalized 3-Hz spike-and-wave discharges; ethosuximide`, `Centrotemporal spikes; no treatment`, `Focal temporal sharp waves; carbamazepine`, `Generalized 4–6 Hz polyspike-wave; carbamazepine`],
    ans: 1,
    exp: `<p><b>Childhood absence epilepsy</b> (age 4–10, girls &gt; boys): brief (&lt; 20 s) staring spells, many times a day, with no aura or postictal state, provoked by <b>hyperventilation</b>. EEG: <b>generalized 3-Hz spike-and-wave</b> discharges. <b>Ethosuximide</b> is first-line (most effective with fewer attentional side effects than valproate; lamotrigine is less effective). <b>Carbamazepine, oxcarbazepine and phenytoin can worsen absence seizures</b>.</p><p>Centrotemporal spikes → self-limited epilepsy with centrotemporal spikes (BECTS). Polyspike-wave with myoclonic jerks on waking → juvenile myoclonic epilepsy (valproate/levetiracetam).</p>`,
    app: `Staring spells + hyperventilation-provoked + no postictal phase = absence → 3-Hz spike-wave → ethosuximide.`,
    hy: [
      `Complex partial (focal impaired awareness) seizures: longer, automatisms, postictal confusion.`,
      `Most children with CAE remit by adolescence.`,
      `Juvenile myoclonic epilepsy: morning myoclonus, GTCS; lifelong treatment.`
    ],
    obj: `Childhood absence epilepsy shows 3-Hz spike-and-wave on EEG and is treated with ethosuximide.`,
    ref: `Nelson 21e, Part XXVI — Generalized Seizures; Ghai Essential Pediatrics, Ch 18`
  },
  {
    exam: 'USMLE', topic: 'Status epilepticus',
    stem: `<p>A 6-year-old boy (20 kg) is having a generalized tonic-clonic seizure that began 15 minutes ago. He received IV lorazepam 2 mg 10 minutes ago and a second dose 5 minutes later, but the seizure continues. Airway is supported, oxygen is given and blood glucose is normal.</p><p>What is the most appropriate next medication?</p>`,
    opts: [`A third dose of lorazepam`, `IV levetiracetam 60 mg/kg`, `Oral carbamazepine`, `IV propofol infusion before any second-line drug`, `Rectal paracetamol`],
    ans: 1,
    exp: `<p><b>Established status epilepticus</b> (persisting after two benzodiazepine doses) requires a <b>second-line antiseizure medication</b>: <b>IV levetiracetam (60 mg/kg, max 4.5 g)</b>, <b>fosphenytoin (20 mg PE/kg)</b> or <b>valproate (40 mg/kg)</b> — the ESETT and ConSEPT/EcLiPSE trials showed similar efficacy (~45–55%). Phenobarbital is an alternative. If seizures continue (refractory SE), proceed to intubation and continuous infusions (midazolam, propofol, pentobarbital) with EEG monitoring. More than two benzodiazepine doses increases respiratory depression without benefit.</p>`,
    app: `Status timeline: 0–5 min stabilize/glucose → 5–20 min benzodiazepine × 2 → 20–40 min second-line (levetiracetam/fosphenytoin/valproate) → refractory: anesthetic infusion.`,
    hy: [
      `First-line without IV access: IM/buccal/intranasal midazolam or rectal diazepam.`,
      `Check glucose early; correct hypoglycemia.`,
      `Avoid valproate in suspected mitochondrial disease or liver disease and in children &lt; 2 years when metabolic disease is possible.`
    ],
    obj: `Status epilepticus not stopped by two benzodiazepine doses is treated with IV levetiracetam, fosphenytoin or valproate.`,
    ref: `American Epilepsy Society status epilepticus guideline; ESETT trial (NEJM 2019); Nelson 21e, Part XXVI — Status Epilepticus`
  },
  {
    exam: 'USMLE', topic: 'Bacterial meningitis — empiric therapy',
    stem: `<p>A 3-year-old boy has fever, vomiting, irritability and neck stiffness. He is drowsy but arousable with no focal deficits and no papilledema. CSF shows 1,800 WBC/µL (90% neutrophils), protein 180 mg/dL and glucose 18 mg/dL (serum 95). Gram stain shows gram-positive diplococci.</p><p>Which empirical antibiotic regimen is most appropriate?</p>`,
    opts: [`Ampicillin and gentamicin`, `Vancomycin and ceftriaxone`, `Ceftriaxone alone`, `IV acyclovir`, `Penicillin G alone`],
    ans: 1,
    exp: `<p>The CSF profile (neutrophilic pleocytosis, high protein, low glucose) indicates <b>bacterial meningitis</b>, and gram-positive diplococci suggest <b>Streptococcus pneumoniae</b>. Because of <b>penicillin- and cephalosporin-resistant pneumococci</b>, empirical therapy for children &gt; 1 month is <b>vancomycin plus a third-generation cephalosporin (ceftriaxone or cefotaxime)</b> until sensitivities are known. <b>Dexamethasone</b> given before or with the first antibiotic dose reduces hearing loss in <b>Hib</b> meningitis and is considered for pneumococcal meningitis.</p><p>Ampicillin + gentamicin (or cefotaxime) is for neonates (GBS, E. coli, Listeria).</p>`,
    app: `Choose empirical meningitis therapy by age: neonate → ampicillin + cefotaxime/gentamicin; &gt; 1 month → vancomycin + ceftriaxone.`,
    hy: [
      `Most common long-term sequela of bacterial meningitis: sensorineural hearing loss — audiology for all.`,
      `Rifampicin/ciprofloxacin prophylaxis for close contacts of meningococcal disease.`,
      `CT before LP only if focal deficits, papilledema, coma or immunocompromise.`
    ],
    obj: `Empirical therapy for bacterial meningitis in children &gt; 1 month is vancomycin plus ceftriaxone.`,
    ref: `Nelson 21e, Part XXVI — Acute Bacterial Meningitis Beyond the Neonatal Period; Ghai Essential Pediatrics, Ch 18`
  },
  {
    exam: 'PG', topic: 'Tuberculous meningitis',
    stem: `<p>A 4-year-old child has had fever, headache, vomiting and personality change for 3 weeks, now with a left sixth nerve palsy. Which CSF picture is most characteristic of the likely diagnosis?</p>`,
    opts: [`Neutrophils 2000/µL, protein 150 mg/dL, glucose very low; organisms on Gram stain`, `Lymphocytes 200/µL, protein 250 mg/dL, glucose low; cobweb clot on standing`, `Lymphocytes 50/µL, normal protein, normal glucose`, `Normal cells, very high protein (albuminocytological dissociation)`],
    ans: 1,
    exp: `<p>A <b>subacute</b> course over weeks with personality change and <b>cranial nerve palsy (commonly VI)</b> suggests <b>tuberculous meningitis</b>. CSF: <b>moderate lymphocytic pleocytosis (usually 50–500/µL)</b>, <b>markedly raised protein</b>, <b>low glucose</b>, and a fine <b>"cobweb" clot</b> on standing. Imaging: <b>basal exudates</b>, hydrocephalus and infarcts. Diagnosis: CSF Xpert MTB/RIF Ultra, AFB smear and culture. Treatment: anti-TB therapy for 12 months (WHO also allows a 6-month intensive regimen in children), plus <b>dexamethasone/prednisolone</b>.</p><p>Neutrophilic CSF with organisms on Gram stain is bacterial meningitis; normal glucose with lymphocytes suggests viral meningitis; albuminocytological dissociation suggests GBS.</p>`,
    app: `CSF: neutrophils + low glucose → bacterial; lymphocytes + low glucose + high protein → TB/fungal; lymphocytes + normal glucose → viral.`,
    hy: [
      `Stages of TBM (BMRC staging) predict outcome.`,
      `Hydrocephalus is the most common complication.`,
      `Hyponatremia (SIADH or cerebral salt wasting) is common.`
    ],
    obj: `TB meningitis shows lymphocytic pleocytosis with high protein, low glucose and a cobweb clot.`,
    ref: `Ghai Essential Pediatrics, Ch 18; Nelson 21e, Part XVI — Tuberculosis (CNS); WHO 2022 TB guidelines for children`
  },
  {
    exam: 'USMLE', topic: 'Duchenne muscular dystrophy',
    stem: `<p>A 4-year-old boy is evaluated for frequent falls and difficulty climbing stairs. He walked at 18 months. He rises from the floor by "walking" his hands up his thighs. His calves are enlarged and firm. Serum CK is 18,000 U/L.</p><p>What is the most appropriate next diagnostic step?</p>`,
    opts: [`Muscle biopsy as first test`, `Electromyography`, `Genetic testing for DMD gene deletions/duplications`, `MRI of the spine`, `Nerve conduction studies`],
    ans: 2,
    exp: `<p>Proximal weakness with a <b>Gowers sign</b>, <b>calf pseudohypertrophy</b>, delayed walking and a <b>very high CK</b> in a boy indicate <b>Duchenne muscular dystrophy</b> (X-linked recessive, absent dystrophin). The first-line confirmatory test is <b>genetic testing of the DMD gene</b> — <b>deletion/duplication analysis (MLPA)</b>, which detects ~70–80%; if negative, sequencing for point mutations. Muscle biopsy (absent dystrophin staining) is reserved for unclear cases. Management: <b>corticosteroids</b> (prednisone, deflazacort, vamorolone) prolong ambulation; monitor cardiac (cardiomyopathy) and respiratory function; exon-skipping therapies for eligible mutations.</p>`,
    app: `Boy + proximal weakness + huge CK → DMD → genetic testing first (non-invasive, high yield).`,
    hy: [
      `Becker muscular dystrophy: in-frame mutations, reduced dystrophin, milder, later onset.`,
      `Loss of ambulation in DMD typically by age 12 (later with steroids).`,
      `Death usually from cardiomyopathy or respiratory failure.`
    ],
    obj: `Duchenne muscular dystrophy is confirmed by DMD gene deletion/duplication testing.`,
    ref: `DMD Care Considerations (Lancet Neurol 2018); Nelson 21e, Part XXVII — Muscular Dystrophies; Ghai, Ch 19`
  },
  {
    exam: 'USMLE', topic: 'Spinal muscular atrophy type 1',
    stem: `<p>A 3-month-old girl has progressive weakness since 6 weeks of age. She lies in a frog-leg posture, cannot lift her head, has paradoxical (abdominal) breathing and tongue fasciculations. Deep tendon reflexes are absent. She is alert, tracks faces and smiles socially. CK is normal.</p><p>Which gene is most likely affected?</p>`,
    opts: [`DMD`, `SMN1`, `PMP22`, `FMR1`, `MECP2`],
    ans: 1,
    exp: `<p>Profound hypotonia and weakness, <b>areflexia</b>, <b>tongue fasciculations</b> and diaphragm-sparing respiratory pattern in an <b>alert, socially interactive</b> infant indicate <b>spinal muscular atrophy type 1</b> (Werdnig–Hoffmann), degeneration of anterior horn cells due to homozygous deletion of <b>SMN1</b> (autosomal recessive). SMN2 copy number modifies severity. Disease-modifying treatments: <b>nusinersen</b> (intrathecal antisense oligonucleotide), <b>onasemnogene abeparvovec</b> (gene therapy) and <b>risdiplam</b> (oral) — most effective when started presymptomatically (newborn screening).</p>`,
    app: `Floppy infant: alert + areflexia + fasciculations → lower motor neuron (SMA). Lethargic + reflexes present → central cause.`,
    hy: [
      `Infant botulism: constipation, descending weakness, ptosis, dilated pupils, honey exposure.`,
      `Prader–Willi: central hypotonia, feeding difficulty, reflexes present.`,
      `SMA type 2 sits but never walks; type 3 walks then loses ambulation.`
    ],
    obj: `SMA type 1 (SMN1) presents with hypotonia, areflexia and tongue fasciculations in an alert infant.`,
    ref: `Nelson 21e, Part XXVII — Spinal Muscular Atrophies; Ghai Essential Pediatrics, Ch 19`
  },
  {
    exam: 'USMLE', topic: 'Guillain–Barré syndrome',
    stem: `<p>An 8-year-old girl has 4 days of progressive, symmetrical leg weakness that has now reached her arms, with back and leg pain. She had diarrhea 2 weeks ago. Reflexes are absent in all limbs. Sensation is mildly reduced distally. CSF shows protein 160 mg/dL with 3 white cells/µL.</p><p>Which is the most important parameter to monitor closely?</p>`,
    opts: [`Serum creatine kinase`, `Forced vital capacity and negative inspiratory force`, `Serum sodium every hour`, `Peripheral blood eosinophil count`, `Visual acuity`],
    ans: 1,
    exp: `<p>Ascending symmetrical flaccid weakness with <b>areflexia</b>, pain, a preceding infection (<b>Campylobacter jejuni</b> diarrhea) and <b>albuminocytological dissociation</b> (high CSF protein with normal cells) indicate <b>Guillain–Barré syndrome</b> (acute inflammatory demyelinating polyradiculoneuropathy). The major danger is <b>respiratory failure</b> — monitor <b>forced vital capacity (FVC)</b> and negative inspiratory force; intubation is needed if FVC &lt; 15–20 mL/kg. <b>Autonomic instability</b> (arrhythmias, BP lability) also requires cardiac monitoring. Treatment: <b>IVIG</b> (2 g/kg) or plasmapheresis for non-ambulant or rapidly progressing patients. Corticosteroids are not effective.</p>`,
    app: `GBS: diagnosis is clinical + CSF/nerve studies; management is about watching breathing and autonomics, then IVIG.`,
    hy: [
      `Miller Fisher variant: ophthalmoplegia, ataxia, areflexia (anti-GQ1b).`,
      `Differential: tick paralysis (look for the tick), transverse myelitis (sensory level, bladder), acute flaccid myelitis.`,
      `Most children recover fully, often within months.`
    ],
    obj: `In GBS, serial vital capacity monitoring is essential because respiratory failure is the main danger.`,
    ref: `Nelson 21e, Part XXVII — Guillain–Barré Syndrome; Ghai Essential Pediatrics, Ch 19`
  },
  {
    exam: 'PG', topic: 'Cerebral palsy — preterm',
    stem: `<p>A 2-year-old child born at 28 weeks has spasticity predominantly affecting both lower limbs, with scissoring and toe-walking, while the arms are only mildly affected. Cognitive function is near-normal. What is the most likely underlying brain lesion?</p>`,
    opts: [`Basal ganglia injury from kernicterus`, `Periventricular leukomalacia`, `Cerebellar hypoplasia`, `Middle cerebral artery stroke`],
    ans: 1,
    exp: `<p><b>Spastic diplegia</b> — legs more affected than arms — is the typical cerebral palsy pattern in <b>preterm infants</b>, caused by <b>periventricular leukomalacia (PVL)</b>, ischemic injury to the periventricular white matter through which the <b>corticospinal fibres to the legs</b> pass (closest to the ventricles). Intelligence is often relatively preserved.</p><p>Kernicterus → <b>dyskinetic (choreoathetoid) CP</b> with gaze palsy and sensorineural hearing loss. MCA stroke → <b>spastic hemiplegia</b>. Severe HIE at term → spastic quadriplegia or dyskinetic CP.</p>`,
    app: `Match CP type to lesion: diplegia ↔ PVL (preterm); hemiplegia ↔ stroke; quadriplegia ↔ severe global injury; dyskinetic ↔ basal ganglia (kernicterus, HIE).`,
    hy: [
      `CP is a non-progressive disorder of movement and posture from injury to the developing brain.`,
      `Spastic CP is the most common type overall.`,
      `Management: physiotherapy, orthoses, botulinum toxin, baclofen, selective dorsal rhizotomy.`
    ],
    obj: `Spastic diplegia in preterm infants results from periventricular leukomalacia.`,
    ref: `Ghai Essential Pediatrics, Ch 18; Nelson 21e, Part XXVI — Cerebral Palsy`
  },
  {
    exam: 'USMLE', topic: 'Neural tube defect prevention',
    stem: `<p>A woman whose first child was born with a lumbosacral myelomeningocele plans another pregnancy in 6 months. She has no other medical problems.</p><p>What is the most appropriate folic acid recommendation?</p>`,
    opts: [`0.4 mg daily, starting when pregnancy is confirmed`, `0.4 mg daily, starting at least 1 month before conception`, `4 mg daily, starting at least 1 month before conception and continuing through the first trimester`, `No supplementation is needed if her diet is adequate`, `Folic acid only in the third trimester`],
    ans: 2,
    exp: `<p>Neural tube closure is complete by <b>28 days after conception</b> — often before pregnancy is recognized — so supplementation must start <b>before conception</b>. All women who could become pregnant should take <b>0.4 mg folic acid daily</b>. Women with a <b>previous NTD-affected pregnancy</b> (high risk) should take <b>4 mg daily</b> starting at least 1 month before conception and through the first trimester, which reduces recurrence by ~70%. Other high-risk groups: those on antiepileptics (valproate, carbamazepine), pregestational diabetes, obesity.</p>`,
    app: `Prior NTD → 10× the usual dose (4 mg), started preconception.`,
    hy: [
      `Myelomeningocele is associated with Chiari II malformation and hydrocephalus (shunt in most).`,
      `Elevated maternal serum AFP suggests an open NTD.`,
      `Neurogenic bladder: clean intermittent catheterization; latex allergy is common.`
    ],
    obj: `Women with a prior NTD-affected pregnancy should take 4 mg folic acid daily from at least 1 month before conception.`,
    ref: `Nelson 21e, Part XXVI — Congenital Anomalies of the CNS (Neural Tube Defects); USPSTF/ACOG folic acid recommendations`
  }
]);
