/* Chapter 24 — Pediatric Surgical Disorders (original questions) */
PMM.addQuestions(24, [
  {
    exam: 'USMLE', topic: 'Pyloric stenosis',
    stem: `<p>A 4-week-old first-born boy has had forceful non-bilious vomiting after every feed for 5 days and is hungry immediately afterwards. He appears mildly dehydrated. A small, firm, mobile mass is palpable in the epigastrium after vomiting. Ultrasound shows a pyloric muscle thickness of 5 mm and channel length of 18 mm. Serum chloride is 88 mEq/L, potassium 3.0 mEq/L and bicarbonate 34 mEq/L.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Immediate pyloromyotomy`, `IV fluid resuscitation and correction of electrolytes, then pyloromyotomy`, `Upper GI contrast study`, `Trial of thickened feeds`, `Start oral erythromycin`],
    ans: 1,
    exp: `<p><b>Infantile hypertrophic pyloric stenosis</b>: first-born boys at <b>2–8 weeks</b>, projectile <b>non-bilious</b> vomiting, a hungry infant, a palpable "olive", ultrasound with pyloric thickness ≥ 3–4 mm and length ≥ 14–16 mm, and <b>hypochloremic hypokalemic metabolic alkalosis</b>. Pyloric stenosis is <b>a medical, not a surgical, emergency</b>: correct dehydration and electrolytes first with IV saline boluses then dextrose-saline with potassium (once urine output is established), then perform <b>Ramstedt pyloromyotomy</b> (open or laparoscopic). Anesthesia with uncorrected alkalosis risks post-operative apnea.</p>`,
    app: `Diagnose with ultrasound, then fix the alkalosis before surgery.`,
    hy: [
      `Associated with early macrolide exposure (erythromycin/azithromycin).`,
      `Bilious vomiting in a neonate → malrotation with volvulus until proven otherwise.`,
      `Prognosis after pyloromyotomy is excellent.`
    ],
    obj: `In pyloric stenosis, correct fluid and electrolyte abnormalities before pyloromyotomy.`,
    ref: `Nelson 21e, Part XVII — Pyloric Stenosis; First Aid Step 2 CK — Pediatrics: GI`
  },
  {
    exam: 'USMLE', topic: 'Intussusception',
    stem: `<p>A 10-month-old boy has episodes of sudden inconsolable crying with drawing up of his legs every 15–20 minutes, between which he is lethargic. He vomited twice and passed a stool with blood and mucus. A sausage-shaped mass is palpable in the right upper quadrant. Ultrasound shows a "target sign." He is hemodynamically stable with no signs of peritonitis.</p><p>What is the most appropriate management?</p>`,
    opts: [`Immediate laparotomy`, `Air (pneumatic) or hydrostatic contrast enema reduction`, `Barium meal and follow-through`, `IV antibiotics and observation`, `Colonoscopy`],
    ans: 1,
    exp: `<p><b>Intussusception</b> — usually <b>ileocolic</b> — is the most common cause of intestinal obstruction in children <b>6 months–3 years</b>. Features: <b>intermittent colicky pain</b> with legs drawn up, lethargy between episodes, vomiting, <b>"red currant jelly" stools</b> (late) and a <b>sausage-shaped RUQ mass</b>. <b>Ultrasound (target/doughnut sign)</b> is the diagnostic test of choice. In a stable child without peritonitis or perforation, <b>image-guided air or hydrostatic enema</b> is both diagnostic and therapeutic (success ~80–90%). <b>Surgery</b> is required for peritonitis, perforation, shock or failed reduction.</p>`,
    app: `Stable child → enema reduction; unstable/perforated → surgery.`,
    hy: [
      `Most cases are idiopathic (lymphoid hyperplasia after viral infection).`,
      `Pathological lead points (more likely &gt; 3 years): Meckel diverticulum, polyp, lymphoma, HSP.`,
      `Recurrence ~10% after enema reduction.`
    ],
    obj: `Stable intussusception is treated with air or hydrostatic enema reduction; surgery for perforation, peritonitis or failure.`,
    ref: `Nelson 21e, Part XVII — Intussusception; Ghai Essential Pediatrics, Ch 11; First Aid Step 2 CK`
  },
  {
    exam: 'USMLE', topic: 'Malrotation with volvulus',
    stem: `<p>A 5-day-old term infant who had been feeding well suddenly develops bilious (green) vomiting. The abdomen is initially soft and not distended. He is irritable. Plain abdominal radiograph shows a few dilated loops with paucity of distal gas.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Observation with thickened feeds`, `Emergency upper GI contrast study`, `Contrast enema`, `Abdominal CT in 24 hours`, `Rectal suction biopsy`],
    ans: 1,
    exp: `<p><b>Bilious vomiting in a newborn is a surgical emergency</b> until proven otherwise, because of the risk of <b>midgut volvulus complicating malrotation</b>, which can cause necrosis of the entire midgut within hours. The abdomen may initially look normal. The investigation of choice is an emergency <b>upper GI contrast study</b> showing an abnormal position of the duodenojejunal junction (to the right of the spine) or a <b>"corkscrew"</b> appearance of the duodenum. Treatment: urgent <b>Ladd procedure</b> (detorsion, division of Ladd bands, widening of the mesentery, appendectomy). If the infant is unstable with peritonitis, proceed directly to laparotomy.</p>`,
    app: `Newborn + bilious vomiting → upper GI series now (or straight to surgery if unstable).`,
    hy: [
      `Duodenal atresia: bilious vomiting from day 1, double-bubble, Down syndrome.`,
      `Ultrasound may show reversal of SMA/SMV relationship ("whirlpool sign").`,
      `Delay → short bowel syndrome or death.`
    ],
    obj: `Bilious vomiting in a neonate demands an emergency upper GI study to exclude malrotation with volvulus.`,
    ref: `Nelson 21e, Part XVII — Malrotation; First Aid Step 2 CK — Pediatrics: GI`
  },
  {
    exam: 'USMLE', topic: 'Hirschsprung disease',
    stem: `<p>A 3-day-old term boy with Down syndrome has not passed meconium since birth. He has abdominal distension and bilious vomiting. On rectal examination the rectum is empty and tight, and withdrawal of the finger is followed by an explosive release of gas and stool.</p><p>Which investigation confirms the diagnosis?</p>`,
    opts: [`Abdominal ultrasound`, `Sweat chloride test`, `Rectal suction biopsy showing absent ganglion cells`, `Barium swallow`, `Serum thyroid function tests`],
    ans: 2,
    exp: `<p><b>Hirschsprung disease</b> results from failure of neural crest cell migration, leaving an <b>aganglionic distal segment</b> (always involving the rectum) that cannot relax. Clues: <b>failure to pass meconium within 48 hours</b>, distension, bilious vomiting, an empty rectum with the <b>"squirt sign"</b>, association with <b>Down syndrome</b> and RET mutations. <b>Rectal suction biopsy</b> showing <b>absent ganglion cells</b> and hypertrophied nerve fibres (increased acetylcholinesterase staining; absent calretinin) is the gold standard. Contrast enema shows a transition zone; anorectal manometry shows absent recto-anal inhibitory reflex. Treatment: surgical pull-through.</p><p>Life-threatening complication: <b>Hirschsprung-associated enterocolitis</b>.</p>`,
    app: `Delayed meconium + squirt sign → rectal suction biopsy.`,
    hy: [
      `Meconium ileus: cystic fibrosis; meconium plug: small left colon (IDM).`,
      `Most cases (~80%) are short-segment (rectosigmoid).`,
      `Functional constipation, by contrast, has normal meconium passage and stool in the rectal vault.`
    ],
    obj: `Hirschsprung disease is confirmed by rectal suction biopsy showing absence of ganglion cells.`,
    ref: `Nelson 21e, Part XVII — Hirschsprung Disease; Ghai Essential Pediatrics, Ch 11`
  },
  {
    exam: 'PG', topic: 'Duodenal atresia',
    stem: `<p>A newborn with Down syndrome has bilious vomiting within hours of birth. The mother had polyhydramnios. Abdominal X-ray shows two air-filled bubbles in the upper abdomen with no distal gas. What is the most likely diagnosis?</p>`,
    opts: [`Jejunal atresia`, `Duodenal atresia`, `Hypertrophic pyloric stenosis`, `Meconium ileus`],
    ans: 1,
    exp: `<p>The <b>"double-bubble" sign</b> (gas in the stomach and proximal duodenum) with <b>no distal gas</b> indicates <b>duodenal atresia</b>. It results from failure of <b>recanalization</b> of the duodenum, is usually distal to the ampulla (so vomiting is <b>bilious</b>), and is associated with <b>polyhydramnios</b>, <b>Down syndrome</b> (~30%), annular pancreas, malrotation and cardiac defects. Treatment: NG decompression, fluids, then <b>duodenoduodenostomy</b>.</p><p>Jejunal atresia shows a "triple bubble" with multiple dilated loops; pyloric stenosis is non-bilious and presents at weeks 2–8.</p>`,
    app: `Double bubble + Down syndrome = duodenal atresia.`,
    hy: [
      `Jejunoileal atresia is due to in-utero vascular accidents ("apple-peel" deformity).`,
      `A double bubble with distal gas suggests partial obstruction (stenosis, web, or malrotation) — urgent UGI.`,
      `Polyhydramnios occurs with high GI obstructions and esophageal atresia.`
    ],
    obj: `Duodenal atresia presents with a double-bubble sign and is strongly associated with Down syndrome.`,
    ref: `Ghai Essential Pediatrics, Ch 11; Nelson 21e, Part XVII — Intestinal Atresia, Stenosis, and Malrotation`
  },
  {
    exam: 'USMLE', topic: 'Esophageal atresia / TEF',
    stem: `<p>A newborn born after pregnancy complicated by polyhydramnios has excessive frothy oral secretions and chokes and becomes cyanotic with the first feed. A nasogastric tube cannot be advanced beyond 10 cm; chest radiograph shows the tube coiled in the upper chest and gas in the stomach and bowel.</p><p>Which is the most likely anatomical variant?</p>`,
    opts: [`Isolated esophageal atresia without fistula`, `H-type tracheoesophageal fistula without atresia`, `Proximal esophageal atresia with distal tracheoesophageal fistula`, `Proximal fistula with distal atresia`, `Laryngotracheoesophageal cleft`],
    ans: 2,
    exp: `<p>Inability to pass an NG tube (coiled in the upper pouch), drooling, choking/cyanosis with feeds and polyhydramnios indicate <b>esophageal atresia</b>. <b>Gas in the stomach</b> means air reaches the GI tract through a <b>distal tracheoesophageal fistula</b> — the <b>most common type (~85%, Gross type C)</b>. Isolated EA (no fistula) shows a <b>gasless abdomen</b>. An <b>H-type fistula</b> without atresia presents later with recurrent pneumonia and coughing with feeds. Management: keep NPO, upper pouch suction (Replogle tube), head up, evaluate for <b>VACTERL</b> anomalies (echocardiography, renal ultrasound, spine/limb films), then surgical repair.</p>`,
    app: `Coiled NG tube + gas in stomach = EA with distal TEF; gasless abdomen = isolated EA.`,
    hy: [
      `VACTERL: Vertebral, Anorectal, Cardiac, TracheoEsophageal, Renal, Limb anomalies.`,
      `Long-term: anastomotic stricture, GERD, tracheomalacia.`,
      `Never feed an infant with suspected EA before evaluation.`
    ],
    obj: `EA with distal TEF (most common) shows a coiled NG tube with gas in the stomach.`,
    ref: `Nelson 21e, Part XVII — Esophageal Atresia and Tracheoesophageal Fistula; Ghai Essential Pediatrics, Ch 11`
  },
  {
    exam: 'USMLE', topic: 'Congenital diaphragmatic hernia',
    stem: `<p>A term newborn develops severe respiratory distress and cyanosis immediately after birth. The abdomen is scaphoid, breath sounds are absent on the left with bowel sounds heard in the left chest, and heart sounds are best heard on the right.</p><p>What is the most appropriate immediate management?</p>`,
    opts: [`Bag-and-mask ventilation`, `Endotracheal intubation and placement of an orogastric tube for decompression`, `Emergency surgical repair within the first hour`, `Chest tube insertion on the left`, `Nasal CPAP`],
    ans: 1,
    exp: `<p>Respiratory distress at birth with a <b>scaphoid abdomen</b>, absent breath sounds and bowel sounds in the left chest and a shifted heart indicate <b>congenital diaphragmatic hernia</b> (usually <b>left posterolateral Bochdalek</b>). Immediate management: <b>avoid bag-mask ventilation</b> (it inflates the stomach and bowel in the chest, worsening compression), perform <b>immediate endotracheal intubation</b> and insert an <b>orogastric tube</b> on continuous suction. Use gentle ventilation (permissive hypercapnia) to limit lung injury. Surgery is <b>delayed until physiological stabilization</b> (pulmonary hypertension and pulmonary hypoplasia determine survival); ECMO for refractory cases.</p><p>A chest tube could perforate herniated bowel.</p>`,
    app: `Scaphoid abdomen + bowel sounds in chest → intubate + decompress the stomach; no bag-mask.`,
    hy: [
      `Morgagni hernia: anterior, retrosternal, usually right-sided and less severe.`,
      `Prognosis depends on lung hypoplasia and PPHN (lung-to-head ratio on prenatal ultrasound).`,
      `Fetal endoscopic tracheal occlusion (FETO) for severe cases.`
    ],
    obj: `In CDH, avoid bag-mask ventilation; intubate immediately and decompress the stomach; repair after stabilization.`,
    ref: `Nelson 21e, Part XVIII — Congenital Diaphragmatic Hernia; Ghai Essential Pediatrics, Ch 8`
  },
  {
    exam: 'PG', topic: 'Undescended testis',
    stem: `<p>A 6-month-old boy has a unilateral non-palpable right testis that has not descended since birth. What is the recommended timing of surgical correction (orchiopexy)?</p>`,
    opts: [`At birth, immediately`, `Between 6 and 18 months of age`, `At 5 years, before school entry`, `At puberty`],
    ans: 1,
    exp: `<p>Spontaneous descent is unlikely after <b>6 months</b> (corrected age). Guidelines (AUA, EAU) recommend <b>orchiopexy between 6 and 18 months</b> (preferably before 12–18 months) to optimize <b>fertility</b> and allow examination for <b>malignancy</b> (risk of testicular germ cell tumor is increased, and is reduced if orchiopexy is done before puberty). <b>Non-palpable</b> testes are evaluated by <b>diagnostic laparoscopy</b> rather than ultrasound. Hormonal therapy is not recommended. <b>Bilateral non-palpable testes</b> in a newborn require urgent evaluation for a disorder of sex development (e.g., CAH in a virilized female).</p>`,
    app: `Cryptorchidism: wait until 6 months, operate by 18 months; non-palpable → laparoscopy.`,
    hy: [
      `Retractile testis: can be brought into the scrotum and stays there — normal variant (follow up).`,
      `Most common tumor in undescended testis: seminoma.`,
      `Preterm infants have a much higher incidence of cryptorchidism.`
    ],
    obj: `Orchiopexy for undescended testis is recommended between 6 and 18 months of age.`,
    ref: `AUA Guideline on Cryptorchidism; EAU Pediatric Urology Guidelines; Nelson 21e, Part XXIII — Disorders and Anomalies of the Scrotal Contents`
  },
  {
    exam: 'USMLE', topic: 'Testicular torsion',
    stem: `<p>A 14-year-old boy wakes with sudden severe left scrotal pain and vomiting that began 3 hours ago. The left testis is high-riding, horizontally oriented and very tender. The left cremasteric reflex is absent. Elevating the testis does not relieve the pain.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Antibiotics for epididymitis`, `Urinalysis and urine culture, then decide`, `Immediate surgical exploration with detorsion and bilateral orchiopexy`, `Analgesia and outpatient follow-up`, `Nuclear scintigraphy in 24 hours`],
    ans: 2,
    exp: `<p>Sudden severe scrotal pain with vomiting, a <b>high-riding, horizontal ("bell-clapper") testis</b>, and an <b>absent cremasteric reflex</b> indicate <b>testicular torsion</b> — a surgical emergency. Testicular salvage is &gt; 90% if detorsion occurs within <b>6 hours</b>, falling sharply afterwards. With a typical presentation, proceed to <b>immediate surgical exploration</b>, detorsion and <b>bilateral orchiopexy</b> (the contralateral testis has the same anatomical predisposition). Doppler ultrasound may be used only if the diagnosis is uncertain and it does not delay surgery. Manual detorsion ("open the book") may be attempted while awaiting surgery.</p>`,
    app: `Acute scrotum: high clinical suspicion of torsion → OR now; don't let imaging delay surgery.`,
    hy: [
      `Torsion of the appendix testis: "blue dot" sign, preserved cremasteric reflex, self-limited.`,
      `Epididymitis: gradual onset, dysuria, Prehn sign positive (pain relief on elevation).`,
      `TWIST score helps risk-stratify.`
    ],
    obj: `Suspected testicular torsion requires immediate surgical exploration with bilateral orchiopexy.`,
    ref: `Nelson 21e, Part XXIII — Disorders of the Scrotal Contents; First Aid Step 2 CK — Urology`
  },
  {
    exam: 'PG', topic: 'Abdominal wall defects',
    stem: `<p>A newborn has bowel loops herniating through a defect to the right of an intact umbilical cord, with no covering membrane. Which statement about this condition is correct?</p>`,
    opts: [`It is frequently associated with trisomies and Beckwith–Wiedemann syndrome`, `The bowel is covered by peritoneum and amnion`, `It is commonly associated with young maternal age, and other major anomalies are uncommon (except intestinal atresia)`, `It always contains the liver`],
    ans: 2,
    exp: `<p>A full-thickness defect <b>to the right of an intact umbilical cord</b> with exposed bowel and <b>no sac</b> is <b>gastroschisis</b>. It is associated with <b>young maternal age</b>, smoking and vasoactive drugs; associated anomalies are uncommon except <b>intestinal atresia</b> (~10%). The exposed bowel may be thickened and matted (amniotic fluid exposure). Immediate care: cover bowel in sterile plastic wrap, keep warm, fluid support (large insensible losses), NG decompression, then primary closure or silo with staged reduction.</p><p><b>Omphalocele</b>: midline herniation through the umbilical ring <b>covered by a sac</b> (peritoneum and amnion), may contain liver, and is strongly associated with <b>chromosomal anomalies (trisomy 13, 18), Beckwith–Wiedemann syndrome</b> and cardiac defects.</p>`,
    app: `Sac or no sac? Sac → omphalocele (associated anomalies, karyotype + echo). No sac, right of cord → gastroschisis (isolated, bowel issues).`,
    hy: [
      `Elevated maternal serum AFP in both.`,
      `Gastroschisis prognosis depends on bowel condition; omphalocele prognosis on associated anomalies.`,
      `Umbilical hernia: skin-covered, usually closes spontaneously by 4–5 years.`
    ],
    obj: `Gastroschisis lies right of the cord without a sac and has few associated anomalies; omphalocele has a sac and frequent associations.`,
    ref: `Ghai Essential Pediatrics, Ch 8 & 11; Nelson 21e, Part XVII — Abdominal Wall Defects`
  },
  {
    exam: 'USMLE', topic: 'Inguinal hernia vs hydrocele',
    stem: `<p>A 2-month-old boy born at 32 weeks has an intermittent right groin swelling that appears when he cries and extends into the scrotum. It reduces easily with gentle pressure. The testes are both descended. Transillumination is not helpful.</p><p>What is the most appropriate management?</p>`,
    opts: [`Observe until 12–18 months; most close spontaneously`, `Elective surgical repair soon (without long delay), because of incarceration risk`, `Truss application`, `Aspiration of the swelling`, `Repair only if it becomes incarcerated`],
    ans: 1,
    exp: `<p>A reducible groin swelling extending into the scrotum is an <b>indirect inguinal hernia</b> (patent processus vaginalis), especially common in <b>preterm</b> boys. Unlike hydroceles, inguinal hernias <b>do not resolve spontaneously</b> and carry a high risk of <b>incarceration</b> (greatest in the first year), which can cause bowel and testicular ischemia. Therefore <b>prompt elective surgical repair</b> (herniotomy) is recommended soon after diagnosis. An incarcerated hernia should be manually reduced if possible and repaired within 24–48 hours; strangulation needs emergency surgery.</p><p>A <b>non-communicating hydrocele</b> in an infant is observed until 12–18 months, as most resolve; communicating hydroceles that persist need repair.</p>`,
    app: `Hernia → repair promptly; simple hydrocele → observe.`,
    hy: [
      `Indirect hernias are far more common than direct hernias in children.`,
      `Transillumination is unreliable — bowel can also transilluminate in infants.`,
      `Contralateral exploration is debated; laparoscopy allows inspection.`
    ],
    obj: `Inguinal hernias in infants need prompt elective repair because they do not close and risk incarceration.`,
    ref: `Nelson 21e, Part XVII — Inguinal Hernias; Ghai Essential Pediatrics, Ch 11`
  }
]);
