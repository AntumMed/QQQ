/* Chapter 23 — Musculoskeletal System (original questions) */
PMM.addQuestions(23, [
  {
    exam: 'USMLE', topic: 'Developmental dysplasia of the hip',
    stem: `<p>A 3-week-old girl born in breech presentation is seen for a routine check. With the hip flexed and abducted, gentle anterior pressure on the greater trochanter produces a palpable "clunk" as the left femoral head relocates into the acetabulum.</p><p>What is the most appropriate management?</p>`,
    opts: [`Reassurance; recheck at 6 months`, `Triple diapering`, `Pavlik harness with ultrasound monitoring`, `Closed reduction and spica cast under anesthesia`, `Pelvic radiograph and observe until 6 months`],
    ans: 2,
    exp: `<p>A positive <b>Ortolani sign</b> (relocation of a dislocated hip with abduction) indicates <b>developmental dysplasia of the hip (DDH)</b>; the <b>Barlow test</b> dislocates an unstable hip. Risk factors: <b>female sex, breech presentation, family history</b>, first-born, oligohydramnios, tight swaddling. <b>Ultrasound</b> is the imaging of choice before 4–6 months (femoral head is not ossified). A clinically dislocated/dislocatable hip in an infant &lt; 6 months is treated with a <b>Pavlik harness</b>, which holds the hips flexed and abducted. Closed reduction/spica cast is used at 6–18 months or after harness failure; open reduction after 18 months.</p><p>Triple diapering is ineffective. Late diagnosis leads to limp, leg-length discrepancy and early arthritis.</p>`,
    app: `Age dictates DDH treatment: &lt; 6 months Pavlik → 6–18 months closed reduction + spica → &gt; 18 months open reduction.`,
    hy: [
      `Barlow = dislocates (Back); Ortolani = relocates (Out → in).`,
      `After 3 months: limited abduction, Galeazzi sign (unequal knee heights), asymmetric thigh folds.`,
      `Radiograph (not ultrasound) after ~4–6 months.`
    ],
    obj: `DDH with a positive Ortolani sign in an infant &lt; 6 months is treated with a Pavlik harness.`,
    ref: `AAP Clinical Practice Guideline: Early Detection of DDH; Nelson 21e, Part XXXI — Developmental Dysplasia of the Hip; First Aid Step 2 CK`
  },
  {
    exam: 'USMLE', topic: 'Slipped capital femoral epiphysis',
    stem: `<p>A 13-year-old obese boy has had a limp and pain in his left knee for 3 weeks. There was no trauma. The knee examination is normal. Internal rotation of the left hip is limited, and when the hip is flexed it rotates externally.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Knee MRI`, `Anteroposterior and frog-leg lateral radiographs of both hips, and keep the child non–weight-bearing`, `Physiotherapy and NSAIDs`, `Aspiration of the knee joint`, `Reassure; Osgood–Schlatter disease`],
    ans: 1,
    exp: `<p><b>Slipped capital femoral epiphysis (SCFE)</b> typically affects <b>obese adolescents</b> (especially boys) during the growth spurt. Hip pathology often presents as <b>referred knee pain</b> (obturator nerve). Signs: limited internal rotation and <b>obligatory external rotation on hip flexion</b>. Diagnosis: <b>AP and frog-leg lateral radiographs of both hips</b> (bilateral in ~20–40%; "ice cream falling off the cone"; Klein line fails to intersect the epiphysis). Management: <b>immediate non–weight-bearing</b> (crutches/wheelchair) and urgent <b>surgical in-situ screw fixation</b>. Complications: avascular necrosis, chondrolysis.</p><p>Associations: hypothyroidism, GH therapy, renal osteodystrophy — consider endocrine work-up in atypical patients (young, thin).</p>`,
    app: `"Knee pain in a child → examine the hip." Obese adolescent + limited internal rotation = SCFE → hip X-rays + no weight bearing.`,
    hy: [
      `Unstable SCFE (cannot bear weight) has the highest AVN risk.`,
      `Legg–Calvé–Perthes: 4–8 years, AVN of femoral head, painless limp.`,
      `Never manipulate the slip (raises AVN risk).`
    ],
    obj: `SCFE presents with hip or knee pain in an obese adolescent; obtain AP/frog-leg hip films and keep non–weight-bearing pending surgery.`,
    ref: `Nelson 21e, Part XXXI — Slipped Capital Femoral Epiphysis; First Aid Step 2 CK — Pediatrics: Orthopedics`
  },
  {
    exam: 'USMLE', topic: 'Legg–Calvé–Perthes disease',
    stem: `<p>A 6-year-old boy has had an intermittent limp for 2 months with mild pain in the groin and thigh that worsens with activity. He is afebrile and otherwise well. Hip abduction and internal rotation are limited. ESR and CBC are normal. Radiograph shows a flattened, sclerotic and fragmented right femoral head.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Transient synovitis`, `Septic arthritis`, `Legg–Calvé–Perthes disease`, `Slipped capital femoral epiphysis`, `Juvenile idiopathic arthritis`],
    ans: 2,
    exp: `<p><b>Legg–Calvé–Perthes disease</b> is <b>idiopathic avascular necrosis of the femoral head</b>, typically in boys aged <b>4–8 years</b>, presenting with an insidious <b>painless or mildly painful limp</b> (pain may refer to thigh/knee) and limited abduction and internal rotation. Early radiographs may be normal (MRI detects early disease); later, sclerosis, fragmentation and flattening ("crescent sign"). Management aims to keep the femoral head contained in the acetabulum (activity modification, physiotherapy, bracing, osteotomy). Younger age at onset (&lt; 6 years) has a better prognosis.</p>`,
    app: `Hip by age: newborn → DDH; 3–10 y with fever → septic arthritis vs transient synovitis; 4–8 y insidious → Perthes; obese adolescent → SCFE.`,
    hy: [
      `Bilateral AVN should prompt evaluation for hypothyroidism, sickle cell disease, steroid use, or skeletal dysplasia.`,
      `Lateral pillar classification predicts outcome.`,
      `Long-term risk: early osteoarthritis.`
    ],
    obj: `Legg–Calvé–Perthes is avascular necrosis of the femoral head in boys aged 4–8 years presenting with an insidious limp.`,
    ref: `Nelson 21e, Part XXXI — Legg–Calvé–Perthes Disease; First Aid Step 2 CK — Orthopedics`
  },
  {
    exam: 'USMLE', topic: 'Septic arthritis vs transient synovitis',
    stem: `<p>A 4-year-old girl refuses to bear weight on her right leg. She has had fever for 2 days, now 39.2°C. The right hip is held flexed, abducted and externally rotated and any movement is very painful. WBC is 17,500/µL, ESR 58 mm/h and CRP 9 mg/dL. Ultrasound shows a hip effusion.</p><p>What is the most appropriate next step?</p>`,
    opts: [`NSAIDs and rest; review in 48 hours`, `Ultrasound-guided hip aspiration (arthrocentesis) followed by IV antibiotics and surgical drainage`, `Oral amoxicillin and outpatient follow-up`, `MRI of the pelvis in 1 week`, `Bone scan`],
    ans: 1,
    exp: `<p>The <b>Kocher criteria</b> for septic arthritis of the hip: (1) <b>non–weight-bearing</b>, (2) <b>fever &gt; 38.5°C</b>, (3) <b>ESR &gt; 40 mm/h</b>, (4) <b>WBC &gt; 12,000/µL</b> (CRP &gt; 2 mg/dL adds value). With all four, the probability of septic arthritis is &gt; 90%. This is a <b>surgical emergency</b>: urgent <b>arthrocentesis</b> (synovial WBC often &gt; 50,000/µL, Gram stain, culture), followed by <b>surgical irrigation/drainage</b> and <b>IV antibiotics</b> covering <b>S. aureus</b> (most common; Kingella kingae in &lt; 4 years). Delay risks femoral head destruction (AVN).</p><p><b>Transient synovitis</b>: well-appearing child after a viral illness, low-grade/no fever, can usually bear some weight, normal or mildly raised markers — managed with NSAIDs.</p>`,
    app: `Count the Kocher criteria; 3–4 positive → aspirate the joint now.`,
    hy: [
      `Hip held in flexion, abduction and external rotation maximizes joint capsule volume.`,
      `Neonatal septic hip: GBS, S. aureus, gram negatives.`,
      `Gonococcal arthritis in sexually active adolescents.`
    ],
    obj: `Febrile child with non–weight-bearing, high ESR and WBC suggests septic hip — aspirate urgently and drain.`,
    ref: `Nelson 21e, Part XXXI — Septic Arthritis; First Aid Step 2 CK — Orthopedics`
  },
  {
    exam: 'USMLE', topic: 'Osteomyelitis in sickle cell disease',
    stem: `<p>A 7-year-old boy with sickle cell anemia has had fever and severe pain and swelling over the left tibia for 5 days, not improving with analgesia and hydration. MRI shows marrow edema with a subperiosteal collection in the tibial diaphysis.</p><p>Besides Staphylococcus aureus, which organism must be covered empirically?</p>`,
    opts: [`Pseudomonas aeruginosa`, `Salmonella species`, `Kingella kingae`, `Streptococcus pyogenes`, `Bartonella henselae`],
    ans: 1,
    exp: `<p>Children with <b>sickle cell disease</b> are at increased risk of <b>osteomyelitis</b> due to bone infarction and functional asplenia. <b>Salmonella</b> is a characteristic cause (gut translocation through infarcted bowel), and <b>S. aureus</b> remains common. Empirical therapy should cover both — e.g., a <b>third-generation cephalosporin plus an anti-staphylococcal agent</b> (or as guided by cultures). Distinguishing osteomyelitis from vaso-occlusive bone infarction is difficult; persistent fever, a single site and failure to improve favour infection; blood culture and bone aspirate guide therapy.</p>`,
    app: `Osteomyelitis organisms by host: most children → S. aureus; &lt; 4 years → also Kingella; sickle cell → Salmonella; puncture through sneaker → Pseudomonas.`,
    hy: [
      `Acute hematogenous osteomyelitis affects the metaphysis of long bones.`,
      `MRI is the most sensitive imaging; X-ray changes appear after 10–14 days.`,
      `Early switch to oral antibiotics is acceptable once improving.`
    ],
    obj: `Osteomyelitis in sickle cell disease requires coverage for Salmonella as well as S. aureus.`,
    ref: `Nelson 21e, Part XXXI — Osteomyelitis; Ghai Essential Pediatrics, Ch 12`
  },
  {
    exam: 'PG', topic: 'Clubfoot',
    stem: `<p>A newborn has a rigid deformity of the right foot with the forefoot adducted and supinated, the hindfoot in varus and the ankle in equinus. What is the treatment of choice?</p>`,
    opts: [`Observation; it corrects spontaneously`, `Ponseti method of serial manipulation and casting, usually with percutaneous Achilles tenotomy and foot-abduction bracing`, `Immediate posteromedial soft-tissue release`, `Night splints only`],
    ans: 1,
    exp: `<p><b>Congenital talipes equinovarus (clubfoot)</b> has the deformities <b>CAVE</b>: <b>C</b>avus, forefoot <b>A</b>dductus, hindfoot <b>V</b>arus and <b>E</b>quinus. It is rigid (unlike positional deformities). The <b>Ponseti method</b> — weekly serial manipulation and casting correcting in the CAVE sequence, followed in most cases by <b>percutaneous Achilles tenotomy</b> and then <b>foot-abduction brace</b> (full time for 3 months, then nights until 4–5 years) — is the treatment of choice, with &gt; 90% success. Non-compliance with bracing is the main cause of relapse.</p>`,
    app: `Rigid foot deformity at birth → clubfoot → Ponseti. Flexible deformity (metatarsus adductus, positional) → often observation/stretching.`,
    hy: [
      `Check for associated conditions: myelomeningocele, arthrogryposis, DDH.`,
      `Metatarsus adductus: forefoot adducted, flexible, normal hindfoot — most resolve.`,
      `Calcaneovalgus foot: dorsiflexed, benign positional deformity.`
    ],
    obj: `Clubfoot (CAVE) is treated with the Ponseti method of serial casting, tenotomy and bracing.`,
    ref: `Ghai Essential Pediatrics (Orthopedic problems); Nelson 21e, Part XXXI — The Foot and Toes; First Aid Step 2 CK`
  },
  {
    exam: 'USMLE', topic: 'Radial head subluxation',
    stem: `<p>A 2-year-old girl began crying and refused to use her left arm after her mother pulled her up by the hand to stop her from stepping into the road. She holds the arm slightly flexed at the elbow and pronated against her body. There is no swelling, bruising or point tenderness.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Radiographs of the elbow before any manipulation`, `Reduction by hyperpronation (or supination with flexion) of the forearm`, `Long-arm cast for 3 weeks`, `Orthopedic referral for open reduction`, `MRI of the elbow`],
    ans: 1,
    exp: `<p><b>Radial head subluxation ("nursemaid's elbow")</b> occurs in children 1–4 years after <b>axial traction on an extended, pronated arm</b>; the annular ligament slips over the radial head. The child holds the arm pronated and refuses to use it, without swelling or deformity. With a typical history and examination, <b>no radiographs are needed</b> — perform <b>reduction</b> by <b>hyperpronation</b> (slightly more successful) or <b>supination followed by flexion</b>; a click is often felt and the child uses the arm within minutes. Advise caregivers to avoid lifting by the hands.</p>`,
    app: `Classic pull mechanism + no swelling + pronated arm → reduce without imaging. Swelling/bruising or atypical history → X-ray.`,
    hy: [
      `Recurrence is common until about age 5.`,
      `If the child does not use the arm after reduction, obtain radiographs.`,
      `Supracondylar fracture: fall on outstretched hand, swelling, point tenderness.`
    ],
    obj: `Nursemaid's elbow is reduced by hyperpronation or supination–flexion without imaging when the history is typical.`,
    ref: `Nelson 21e, Part XXXI — Common Fractures (Elbow); First Aid Step 2 CK — Orthopedic injuries`
  },
  {
    exam: 'PG', topic: 'Osgood–Schlatter disease',
    stem: `<p>A 13-year-old boy who plays football has pain and a tender bony prominence just below the knee on the tibial tuberosity, worse after running and kneeling. What is the most likely diagnosis?</p>`,
    opts: [`Osteosarcoma of the proximal tibia`, `Osgood–Schlatter disease`, `Sinding-Larsen–Johansson syndrome`, `Patellar dislocation`],
    ans: 1,
    exp: `<p><b>Osgood–Schlatter disease</b> is a <b>traction apophysitis of the tibial tubercle</b> at the patellar tendon insertion, common in active adolescents during the growth spurt, especially in jumping and running sports. Features: localized pain, swelling and tenderness over the tubercle, worse with activity and kneeling. Treatment: <b>activity modification, ice, NSAIDs, quadriceps/hamstring stretching</b>; it resolves when the apophysis closes (a prominent tubercle may persist). <b>Sinding-Larsen–Johansson</b> is apophysitis at the <b>inferior pole of the patella</b>. <b>Sever disease</b> is calcaneal apophysitis.</p>`,
    app: `Activity-related pain at an apophysis in an adolescent athlete = traction apophysitis (name it by location).`,
    hy: [
      `Red flags (night pain, systemic symptoms, mass) → imaging to exclude tumor.`,
      `Usually self-limited over 12–24 months.`,
      `Bilateral in ~25–50%.`
    ],
    obj: `Osgood–Schlatter disease is a traction apophysitis of the tibial tubercle in active adolescents.`,
    ref: `Nelson 21e, Part XXXI — The Knee; First Aid Step 2 CK — Orthopedics`
  },
  {
    exam: 'USMLE', topic: 'Adolescent idiopathic scoliosis',
    stem: `<p>A 12-year-old premenarchal girl has a rib hump on the Adams forward-bend test. She has no back pain and a normal neurological examination. Standing radiographs show a right thoracic curve with a Cobb angle of 30°. Risser sign is 0 (skeletally immature).</p><p>What is the most appropriate management?</p>`,
    opts: [`Observation with radiographs in 2 years`, `Bracing with regular follow-up radiographs`, `Spinal fusion surgery now`, `MRI of the spine before any treatment`, `Physical therapy alone`],
    ans: 1,
    exp: `<p><b>Adolescent idiopathic scoliosis</b> is most common in girls during the growth spurt; a typical curve is <b>right thoracic</b>, painless, with normal neurology. Management depends on <b>curve magnitude and remaining growth</b>: <b>&lt; 20–25°</b> → observation with serial radiographs; <b>25–40°</b> in a <b>skeletally immature</b> patient (Risser 0–2, premenarchal) → <b>bracing</b> (reduces progression to surgery); <b>&gt; 45–50°</b> → <b>surgical spinal fusion</b>. MRI is indicated for red flags: pain, neurological signs, left thoracic curve, rapid progression or very young age.</p>`,
    app: `Use Cobb angle + skeletal maturity: 25–40° with growth remaining → brace.`,
    hy: [
      `Screening: Adams forward bend with scoliometer (≥ 7° rotation → radiograph).`,
      `Severe curves (&gt; 70–90°) can cause restrictive lung disease.`,
      `Neuromuscular scoliosis (DMD, CP, SMA) progresses after growth ends.`
    ],
    obj: `Idiopathic scoliosis of 25–40° in a skeletally immature adolescent is treated with bracing.`,
    ref: `Nelson 21e, Part XXXI — Idiopathic Scoliosis; First Aid Step 2 CK — Orthopedics`
  },
  {
    exam: 'USMLE', topic: 'Supracondylar fracture',
    stem: `<p>A 6-year-old boy fell from monkey bars onto his outstretched right hand. The elbow is markedly swollen and deformed. Radiographs show a displaced extension-type supracondylar humerus fracture. The radial pulse is palpable. He cannot make an "OK" sign with his thumb and index finger, but sensation in the hand is normal.</p><p>Which nerve is most likely injured?</p>`,
    opts: [`Ulnar nerve`, `Radial nerve (superficial branch)`, `Anterior interosseous nerve`, `Axillary nerve`, `Musculocutaneous nerve`],
    ans: 2,
    exp: `<p><b>Supracondylar humerus fractures</b> are the most common elbow fractures in children (FOOSH, age 5–8). In extension-type fractures, the <b>anterior interosseous nerve</b> (branch of the median nerve) is most commonly injured: inability to flex the thumb IP joint and index DIP joint (<b>cannot make an "OK" sign</b>) with <b>no sensory loss</b> (purely motor). The <b>brachial artery</b> may also be injured — check pulses and perfusion; watch for <b>compartment syndrome</b> (Volkmann ischemic contracture). Displaced fractures need closed reduction and percutaneous pinning. Ulnar nerve injury is more common with flexion-type fractures or medial pin placement.</p>`,
    app: `Supracondylar fracture: check AIN (OK sign), radial, ulnar nerves and the brachial artery; pain on passive finger extension = compartment syndrome.`,
    hy: [
      `Posterior fat pad sign on a lateral elbow X-ray suggests an occult fracture.`,
      `Cubitus varus ("gunstock") deformity is a common malunion.`,
      `Lateral condyle fractures are intra-articular and need anatomic reduction.`
    ],
    obj: `The anterior interosseous nerve (motor only) is most commonly injured in extension-type supracondylar fractures.`,
    ref: `Nelson 21e, Part XXXI — Common Fractures; First Aid Step 2 CK — Common pediatric orthopedic injuries`
  }
]);
