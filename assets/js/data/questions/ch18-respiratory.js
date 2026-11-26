/* Chapter 18 — Pediatric Respiratory Disorders (original questions) */
PMM.addQuestions(18, [
  {
    exam: 'USMLE', topic: 'Bronchiolitis',
    stem: `<p>A 4-month-old girl has had 3 days of rhinorrhea and cough, now with increased work of breathing and decreased feeding. Temperature is 38.1°C, respiratory rate 58/min and SpO₂ 93% on room air. She has nasal flaring, mild subcostal retractions, diffuse fine crackles and expiratory wheezes. She is taking about 60% of her usual feeds.</p><p>Which is the most appropriate management?</p>`,
    opts: [`Nebulized salbutamol every 4 hours`, `Oral dexamethasone`, `Supportive care: nasal suctioning, hydration support, and oxygen only if SpO₂ falls below 90%`, `Chest radiograph and empiric amoxicillin`, `Nebulized epinephrine scheduled every 2 hours`],
    ans: 2,
    exp: `<p>This is <b>bronchiolitis</b>, usually caused by <b>RSV</b>, in an infant &lt; 2 years. The AAP guideline recommends <b>supportive care</b>: gentle nasal suctioning, maintenance of hydration (nasogastric or IV fluids if intake is inadequate) and <b>supplemental oxygen only if SpO₂ persistently &lt; 90%</b>. <b>Salbutamol, epinephrine, corticosteroids, routine hypertonic saline, chest physiotherapy, antibiotics and routine chest radiographs are not recommended</b>. High-flow nasal cannula or CPAP for increased work of breathing.</p><p>Prevention: <b>nirsevimab</b> (long-acting monoclonal antibody) for all infants entering their first RSV season (if mother did not receive RSV vaccine), and maternal RSV vaccine at 32–36 weeks.</p>`,
    app: `Bronchiolitis = clinical diagnosis → supportive care; resist the urge to give bronchodilators/steroids.`,
    hy: [
      `Peak illness on days 3–5; cough may last 2–4 weeks.`,
      `Risk factors for severe disease: prematurity, age &lt; 12 weeks, CHD, chronic lung disease, immunodeficiency.`,
      `Apnea can be the first sign in young or preterm infants.`
    ],
    obj: `Bronchiolitis is managed supportively; bronchodilators, steroids and antibiotics are not recommended.`,
    ref: `AAP Clinical Practice Guideline: Bronchiolitis (2014, reaffirmed); Nelson 21e, Part XVIII — Wheezing, Bronchiolitis and Bronchitis`
  },
  {
    exam: 'USMLE', topic: 'Croup',
    stem: `<p>A 2-year-old boy wakes at night with a harsh "barking" cough, hoarse voice and inspiratory stridor that is present at rest. He had a runny nose for 2 days. Temperature is 38.0°C, SpO₂ 97% and he has moderate suprasternal retractions. He is not drooling and is not toxic-appearing.</p><p>What is the most appropriate treatment?</p>`,
    opts: [`Oral dexamethasone plus nebulized epinephrine`, `Intubation in the operating room`, `IV ceftriaxone and lateral neck radiograph`, `Cool mist therapy alone`, `Rigid bronchoscopy`],
    ans: 0,
    exp: `<p><b>Croup (laryngotracheobronchitis)</b>, most commonly due to <b>parainfluenza virus</b>, causes a barking cough, hoarseness and inspiratory stridor, worse at night, in children 6 months–3 years. <b>Moderate croup (stridor at rest)</b> is treated with a <b>single dose of dexamethasone (0.15–0.6 mg/kg orally)</b> plus <b>nebulized epinephrine</b>, with observation for 2–4 hours after epinephrine (rebound). Mild croup needs dexamethasone only. Radiographs are not required; if done, AP neck film shows the <b>steeple sign</b>. Humidified air is not effective.</p>`,
    app: `Barking cough + stridor + non-toxic → croup. Stridor at rest → add nebulized epinephrine to dexamethasone.`,
    hy: [
      `Epiglottitis: toxic, drooling, tripod position, no barking cough — airway emergency.`,
      `Bacterial tracheitis: croup-like illness that becomes toxic with high fever, poor response to epinephrine.`,
      `Recurrent croup → consider subglottic stenosis or other airway anomalies.`
    ],
    obj: `Moderate croup (stridor at rest) is treated with dexamethasone plus nebulized epinephrine.`,
    ref: `Nelson 21e, Part XVIII — Acute Inflammatory Upper Airway Obstruction (Croup, Epiglottitis, Laryngitis, and Bacterial Tracheitis); Ghai, Ch 14`
  },
  {
    exam: 'USMLE', topic: 'Epiglottitis',
    stem: `<p>An unimmunized 4-year-old girl develops high fever and a severe sore throat over 6 hours. She is sitting upright, leaning forward on her hands with her neck extended, drooling and speaking in a muffled voice. She has soft inspiratory stridor and appears toxic.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Examine the throat with a tongue depressor`, `Obtain a lateral neck radiograph in the radiology department`, `Keep her calm with her parent and arrange airway control in the operating room by an experienced team`, `Start IV access and draw blood cultures immediately`, `Give nebulized epinephrine and discharge if improved`],
    ans: 2,
    exp: `<p>Rapid-onset high fever, toxicity, <b>drooling</b>, muffled voice and the <b>tripod position</b> indicate <b>acute epiglottitis</b>, classically due to <b>Haemophilus influenzae type b</b> in unimmunized children (now also streptococci, S. aureus). This is an airway emergency: <b>avoid agitating the child</b> (no throat examination, IV lines, blood draws or leaving her alone/supine), keep her with her parent, and secure the <b>airway in the operating room</b> with anesthesia and ENT ready for a surgical airway. After the airway is secured: blood cultures and IV <b>ceftriaxone</b> (± vancomycin). Lateral neck film (if obtained only when stable) shows the <b>thumb sign</b>.</p>`,
    app: `Toxic + drooling + tripod = epiglottitis → do nothing that upsets the child; secure the airway first.`,
    hy: [
      `Rifampicin prophylaxis for unvaccinated household contacts of Hib disease.`,
      `Hib vaccine has made epiglottitis rare.`,
      `Retropharyngeal abscess: fever, neck stiffness/torticollis, widened prevertebral space on lateral film.`
    ],
    obj: `Suspected epiglottitis requires airway control in the operating room before any agitating procedures.`,
    ref: `Nelson 21e, Part XVIII — Acute Inflammatory Upper Airway Obstruction; Ghai Essential Pediatrics, Ch 14; First Aid Step 2 CK`
  },
  {
    exam: 'USMLE', topic: 'Foreign body aspiration',
    stem: `<p>A previously well 18-month-old boy had a sudden choking episode while eating peanuts at a party 2 days ago, which resolved. Since then he has had a persistent cough. Breath sounds are decreased over the right lung with a localized wheeze. Inspiratory chest radiograph is normal; an expiratory film shows hyperinflation of the right lung with mediastinal shift to the left.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Trial of inhaled salbutamol`, `Oral amoxicillin for presumed pneumonia`, `Rigid bronchoscopy`, `CT chest and observation for 1 week`, `Chest physiotherapy to dislodge the object`],
    ans: 2,
    exp: `<p>A witnessed <b>choking episode</b> followed by cough, <b>unilateral decreased breath sounds and wheeze</b> and <b>unilateral air trapping on expiratory films</b> (ball-valve effect) indicates <b>foreign body aspiration</b>, most often into the <b>right main bronchus</b>. Most foreign bodies are radiolucent (food). <b>Rigid bronchoscopy</b> is both diagnostic and therapeutic and should be done promptly; a normal radiograph does not exclude aspiration if the history is suggestive.</p><p>Bronchodilators delay diagnosis; untreated aspiration leads to recurrent pneumonia and bronchiectasis.</p>`,
    app: `Choking history + unilateral signs = foreign body until proven otherwise → rigid bronchoscopy.`,
    hy: [
      `Peak age 1–3 years; nuts and seeds are common culprits.`,
      `Lateral decubitus films: the affected side fails to deflate when dependent.`,
      `Esophageal button battery = emergency endoscopic removal within hours.`
    ],
    obj: `Suspected foreign body aspiration with unilateral air trapping needs rigid bronchoscopy.`,
    ref: `Nelson 21e, Part XVIII — Foreign Bodies in the Airway; Ghai Essential Pediatrics, Ch 14`
  },
  {
    exam: 'USMLE', topic: 'Cystic fibrosis',
    stem: `<p>A 4-month-old boy has poor weight gain despite a good appetite, with frequent greasy, foul-smelling stools and a chronic cough. He had meconium ileus at birth that required surgery. His skin tastes salty when kissed.</p><p>Which is the best test to confirm the diagnosis?</p>`,
    opts: [`Fecal elastase`, `Sweat chloride test`, `Chest CT`, `Serum immunoreactive trypsinogen only`, `Sputum culture`],
    ans: 1,
    exp: `<p><b>Meconium ileus</b>, <b>pancreatic insufficiency</b> (steatorrhea, failure to thrive), respiratory symptoms and salty skin point to <b>cystic fibrosis</b> (autosomal recessive CFTR mutation; ΔF508 most common). The diagnostic test is the <b>sweat chloride test</b> (pilocarpine iontophoresis): <b>≥ 60 mmol/L is diagnostic</b>, 30–59 intermediate (needs genetic testing), &lt; 30 unlikely. Newborn screening uses <b>immunoreactive trypsinogen (IRT)</b>, followed by sweat testing. Fecal elastase confirms pancreatic insufficiency but not CF.</p>`,
    app: `Screen (IRT/DNA) → confirm (sweat chloride ≥ 60) → genotype.`,
    hy: [
      `Common early pathogens: S. aureus, H. influenzae; later Pseudomonas aeruginosa, Burkholderia cepacia.`,
      `CFTR modulators (elexacaftor/tezacaftor/ivacaftor) have transformed outcomes.`,
      `Other features: nasal polyps, rectal prolapse, CF-related diabetes, male infertility (absent vas deferens), hypochloremic alkalosis (pseudo-Bartter).`
    ],
    obj: `Cystic fibrosis is confirmed by a sweat chloride ≥ 60 mmol/L.`,
    ref: `Cystic Fibrosis Foundation Diagnostic Guidelines (2017); Nelson 21e, Part XVIII — Cystic Fibrosis; Ghai, Ch 14`
  },
  {
    exam: 'PG', topic: 'IMNCI pneumonia classification',
    stem: `<p>An 18-month-old child has cough for 3 days. Respiratory rate is 46/min and there is lower chest wall indrawing. SpO₂ is 95%. There are no general danger signs (able to drink, no vomiting everything, no convulsions, not lethargic). According to the revised WHO/IMNCI guidelines, how should this child be managed?</p>`,
    opts: [`Classify as "no pneumonia" — home care only`, `Classify as pneumonia — oral amoxicillin at home with follow-up`, `Classify as severe pneumonia — refer for IV antibiotics`, `Nebulized salbutamol and observe`],
    ans: 1,
    exp: `<p>Since the <b>2014 WHO revision</b>, children 2–59 months with <b>fast breathing and/or chest indrawing</b> but <b>no general danger signs</b> are classified as <b>pneumonia</b> and treated with <b>oral amoxicillin</b> (40 mg/kg/dose twice daily for 5 days; 3 days for fast breathing alone in low-HIV settings) at home, with follow-up. Children with <b>any general danger sign</b> (or SpO₂ &lt; 90%, central cyanosis, severe respiratory distress) have <b>severe pneumonia</b> and need referral, oxygen and injectable antibiotics (ampicillin/penicillin + gentamicin).</p><p>Fast breathing thresholds: ≥ 60/min (&lt; 2 months), ≥ 50/min (2–12 months), ≥ 40/min (1–5 years).</p>`,
    app: `First check danger signs (→ severe), then chest indrawing/fast breathing (→ pneumonia), else cough or cold.`,
    hy: [
      `Infants &lt; 2 months with fast breathing or chest indrawing = possible serious bacterial infection — refer.`,
      `Most common bacterial cause: Streptococcus pneumoniae.`,
      `Wheeze: give a rapid-acting bronchodilator trial before classifying.`
    ],
    obj: `Under revised WHO guidance, chest indrawing without danger signs is "pneumonia" treated with oral amoxicillin.`,
    ref: `WHO Revised Classification and Treatment of Pneumonia in Children at Health Facilities (2014); IMNCI chart booklet; Ghai, Ch 14 & 30`
  },
  {
    exam: 'USMLE', topic: 'Severe asthma exacerbation',
    stem: `<p>A 10-year-old boy with asthma has been wheezing for 2 days. Despite 3 back-to-back doses of nebulized salbutamol with ipratropium and IV methylprednisolone, he is anxious, speaks in single words, has marked retractions and diminished breath sounds with a quiet chest. SpO₂ is 89% on oxygen. ABG: pH 7.32, PaCO₂ 46 mm Hg, PaO₂ 58 mm Hg.</p><p>How should the PaCO₂ be interpreted?</p>`,
    opts: [`Normal and reassuring`, `Indicates impending respiratory failure`, `Indicates metabolic alkalosis`, `Is expected because of salbutamol therapy`, `Suggests hyperventilation from anxiety`],
    ans: 1,
    exp: `<p>In an acute asthma attack, patients <b>hyperventilate</b>, so PaCO₂ is normally <b>low</b>. A <b>"normal" or rising PaCO₂ (≥ 42–45 mm Hg)</b> in a child in severe distress indicates <b>fatigue and impending respiratory failure</b>. A "silent chest" is also ominous. Escalation: <b>IV magnesium sulfate (25–75 mg/kg)</b>, continuous salbutamol, consider IV terbutaline/salbutamol, high-flow/non-invasive ventilation, and ICU admission with preparation for intubation.</p>`,
    app: `In acute asthma: low CO₂ = expected; normal CO₂ = tiring; high CO₂ = failing.`,
    hy: [
      `Pulsus paradoxus &gt; 20 mm Hg indicates severe obstruction.`,
      `Systemic steroids within the first hour reduce hospitalization.`,
      `Intubation is high-risk in asthma — use ketamine, low rates, long expiratory time.`
    ],
    obj: `A normal or rising PaCO₂ during a severe asthma attack signals impending respiratory failure.`,
    ref: `GINA 2025 — Management of Exacerbations; Nelson 21e, Part XIV — Childhood Asthma`
  },
  {
    exam: 'Both', topic: 'Asthma — GINA 2025 (6–11 years)',
    stem: `<p>An 8-year-old girl with asthma uses her salbutamol inhaler for symptoms about 3 times a week. She has no night waking and no exacerbations in the past year. Spirometry confirmed reversible airflow limitation. She is not on any controller.</p><p>According to GINA 2025, which is the most appropriate change?</p>`,
    opts: [`Continue as-needed salbutamol only`, `Add daily low-dose inhaled corticosteroid (with as-needed SABA)`, `Start a daily oral corticosteroid`, `Start a long-acting β₂-agonist alone`, `Start omalizumab`],
    ans: 1,
    exp: `<p><b>GINA no longer recommends SABA-only treatment</b> for asthma at any age ≥ 6 years, because it increases the risk of severe exacerbations. For children <b>6–11 years</b> with symptoms less than daily (Step 2), the preferred controller is <b>daily low-dose ICS</b> with as-needed SABA; an alternative is taking ICS whenever SABA is taken. At Steps 3–4, options include low/medium-dose ICS-LABA or <b>MART with very-low-dose budesonide-formoterol</b>. LABA must never be used without ICS.</p>`,
    app: `Any child ≥ 6 years with asthma should have an ICS-containing regimen; step up by symptom frequency and risk.`,
    hy: [
      `Check inhaler technique and adherence before stepping up.`,
      `Children ≤ 5 years with frequent wheeze: daily low-dose ICS trial for 3 months.`,
      `Montelukast: boxed warning for neuropsychiatric events.`
    ],
    obj: `GINA 2025: children 6–11 years with asthma need ICS-containing treatment; SABA alone is not recommended.`,
    ref: `Global Initiative for Asthma (GINA) 2025 report — Treatment for children 6–11 years; Nelson 21e, Part XIV — Childhood Asthma`
  },
  {
    exam: 'PG', topic: 'Primary ciliary dyskinesia',
    stem: `<p>A child has chronic wet cough since the neonatal period, recurrent sinusitis, chronic otitis media and dextrocardia. CT chest shows bronchiectasis. What is the most likely diagnosis?</p>`,
    opts: [`Cystic fibrosis`, `Primary ciliary dyskinesia (Kartagener syndrome)`, `Bruton agammaglobulinemia`, `α1-Antitrypsin deficiency`],
    ans: 1,
    exp: `<p><b>Primary ciliary dyskinesia</b> (autosomal recessive defects in ciliary structure, e.g., dynein arms) impairs mucociliary clearance, causing <b>neonatal respiratory distress</b>, chronic wet cough, <b>bronchiectasis</b>, chronic <b>sinusitis</b> and <b>otitis media</b>, and <b>infertility</b> later. About half have <b>situs inversus</b> (<b>Kartagener syndrome</b>: situs inversus, sinusitis, bronchiectasis). Screening: <b>low nasal nitric oxide</b>; confirmation by high-speed video microscopy, electron microscopy or genetic testing.</p>`,
    app: `Bronchiectasis + sinusitis + situs inversus → PCD/Kartagener.`,
    hy: [
      `Cystic fibrosis: bronchiectasis with pancreatic insufficiency and positive sweat test.`,
      `Upper-lobe bronchiectasis → CF; lower/middle lobe → PCD.`,
      `Males: immotile sperm; females: subfertility/ectopic pregnancy.`
    ],
    obj: `Primary ciliary dyskinesia causes bronchiectasis, sinusitis and otitis, with situs inversus in Kartagener syndrome.`,
    ref: `Ghai Essential Pediatrics, Ch 14; Nelson 21e, Part XVIII — Primary Ciliary Dyskinesia`
  },
  {
    exam: 'USMLE', topic: 'Laryngomalacia',
    stem: `<p>A 6-week-old boy has had noisy breathing since 2 weeks of age. The inspiratory stridor is worse when he is supine, feeding or crying and improves when he is prone. He is feeding well and gaining weight, with no cyanosis or apnea. SpO₂ is 99%.</p><p>What is the most appropriate management?</p>`,
    opts: [`Urgent tracheostomy`, `Reassurance and monitoring of growth`, `Oral corticosteroids`, `Supraglottoplasty now`, `Nebulized epinephrine as needed`],
    ans: 1,
    exp: `<p><b>Laryngomalacia</b> is the <b>most common cause of chronic stridor in infants</b>. Floppy supraglottic tissues collapse during inspiration, producing stridor that begins in the first weeks, <b>worsens when supine, feeding, crying or agitated</b> and <b>improves prone</b>. Most cases are mild and resolve by <b>12–18 months</b>; management is <b>reassurance</b>, monitoring growth and treating associated reflux. Flexible laryngoscopy confirms (omega-shaped epiglottis). <b>Supraglottoplasty</b> is for severe disease: failure to thrive, apnea, cyanosis or pulmonary hypertension.</p>`,
    app: `Infant stridor: positional + thriving → laryngomalacia (reassure); red flags (FTT, apnea, cyanosis, biphasic stridor) → airway evaluation.`,
    hy: [
      `Biphasic stridor suggests subglottic or tracheal lesions (subglottic stenosis, hemangioma, vascular ring).`,
      `Subglottic hemangioma: beard-distribution hemangiomas, worsening stridor at 1–3 months; treat with propranolol.`,
      `Vocal cord paralysis: weak cry, stridor; associated with Arnold–Chiari malformation.`
    ],
    obj: `Laryngomalacia — positional inspiratory stridor in a thriving infant — is managed with reassurance.`,
    ref: `Nelson 21e, Part XVIII — Congenital Anomalies of the Larynx; Ghai Essential Pediatrics, Ch 13 & 14`
  }
]);
