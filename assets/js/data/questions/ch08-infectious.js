/* Chapter 8 — Infectious Diseases (original questions) */
PMM.addQuestions(8, [
  {
    exam: 'Both', topic: 'Measles',
    stem: `<p>An unimmunized 2-year-old girl has had high fever, cough, coryza and red, watery eyes for 4 days. Today a maculopapular rash appeared behind the ears and on the face and is spreading downward. Small bluish-white spots on a red base are seen on the buccal mucosa opposite the lower molars.</p><p>In addition to supportive care, which intervention has been shown to reduce mortality in this illness?</p>`,
    opts: [`Oral acyclovir`, `Intravenous immunoglobulin`, `Oral amoxicillin prophylaxis`, `Vitamin A supplementation`, `Oral ribavirin`],
    ans: 3,
    exp: `<p>Prodrome of the <b>three Cs (cough, coryza, conjunctivitis)</b>, <b>Koplik spots</b> and a <b>cephalocaudal</b> maculopapular rash indicate <b>measles (rubeola)</b>. WHO recommends <b>vitamin A for all children with measles</b> (once daily for 2 days: 50,000 IU &lt; 6 months; 100,000 IU 6–11 months; 200,000 IU ≥ 12 months; a third dose 2–4 weeks later if eye signs of deficiency), which reduces mortality and eye complications.</p><p>There is no proven specific antiviral therapy (ribavirin is not routine). Antibiotics are given only for secondary bacterial infection.</p>`,
    app: `Diagnose from the prodrome + Koplik spots + rash pattern, then remember: "measles = vitamin A".`,
    hy: [
      `Infectious from 4 days before to 4 days after rash onset; airborne isolation.`,
      `Most common complication: otitis media; most common cause of death: pneumonia.`,
      `Post-exposure: MMR within 72 h or immunoglobulin within 6 days.`,
      `SSPE: years later, progressive neurodegeneration, periodic EEG complexes, high CSF measles antibody.`
    ],
    obj: `Vitamin A reduces morbidity and mortality in children with measles.`,
    ref: `Nelson 21e, Part XVI — Measles; Ghai Essential Pediatrics, Ch 10; WHO measles position paper`
  },
  {
    exam: 'USMLE', topic: 'Diphtheria',
    stem: `<p>A 5-year-old unimmunized boy has fever, sore throat and marked neck swelling ("bull neck"). A grey-white membrane covers the tonsils and posterior pharynx and bleeds when scraped. He has a nasal voice.</p><p>Which is the most important immediate treatment after airway assessment?</p>`,
    opts: [`Diphtheria antitoxin`, `High-dose oral prednisolone`, `IV ceftriaxone alone`, `Tonsillectomy`, `DTaP vaccine dose`],
    ans: 0,
    exp: `<p>A <b>grey adherent pseudomembrane that bleeds on removal</b>, bull neck and an unimmunized child indicate <b>diphtheria</b> (<i>Corynebacterium diphtheriae</i> exotoxin, which inhibits EF-2 via ADP-ribosylation). <b>Diphtheria antitoxin</b> should be given as early as possible on clinical suspicion — it neutralizes <b>only unbound toxin</b>, so delay increases the risk of <b>myocarditis</b> (week 1–2) and <b>neuropathy</b> (palatal palsy, later peripheral). Antibiotics (penicillin or erythromycin for 14 days) eradicate the organism and stop toxin production but do not neutralize existing toxin. Vaccinate after recovery (disease does not confer immunity).</p>`,
    app: `Toxin-mediated disease → neutralize the toxin first (antitoxin), then kill the organism (antibiotics).`,
    hy: [
      `Culture on Loeffler/tellurite media; Elek test for toxigenicity.`,
      `Myocarditis is the most common cause of death — monitor ECG.`,
      `Close contacts: erythromycin/penicillin prophylaxis + vaccine booster.`
    ],
    obj: `Diphtheria antitoxin must be given immediately on clinical suspicion, along with antibiotics.`,
    ref: `Nelson 21e, Part XVI — Diphtheria; Ghai Essential Pediatrics, Ch 10`
  },
  {
    exam: 'USMLE', topic: 'Pertussis',
    stem: `<p>A 3-week-old girl is admitted with episodes of coughing followed by cyanosis and a brief apnea, and post-tussive vomiting. She is afebrile between episodes. Her mother has had a persistent cough for 3 weeks. White cell count is 32,000/µL with 75% lymphocytes. Nasopharyngeal PCR is positive for <i>Bordetella pertussis</i>.</p><p>Which antibiotic is preferred for this infant?</p>`,
    opts: [`Erythromycin`, `Amoxicillin`, `Azithromycin`, `Trimethoprim-sulfamethoxazole`, `Ceftriaxone`],
    ans: 2,
    exp: `<p><b>Pertussis</b> in young infants often presents with <b>apnea and cyanosis</b> rather than a classic whoop, with marked <b>lymphocytosis</b> (pertussis toxin). <b>Azithromycin</b> is the drug of choice for infants &lt; 1 month (10 mg/kg/day × 5 days) because <b>erythromycin is associated with infantile hypertrophic pyloric stenosis</b> in this age group. TMP-SMX is an alternative only for patients older than 2 months (risk of kernicterus in neonates). Treat household contacts regardless of vaccination status.</p>`,
    app: `Age matters: &lt; 1 month → azithromycin; avoid erythromycin (pyloric stenosis) and TMP-SMX (kernicterus).`,
    hy: [
      `Stages: catarrhal (most infectious) → paroxysmal (whoop) → convalescent ("100-day cough").`,
      `Very high WBC (&gt; 50,000) is associated with pulmonary hypertension and death in infants.`,
      `Prevention: Tdap during every pregnancy (27–36 weeks) to protect the newborn.`
    ],
    obj: `Azithromycin is the preferred treatment for pertussis in infants younger than 1 month.`,
    ref: `Nelson 21e, Part XVI — Pertussis; Ghai Essential Pediatrics, Ch 10; CDC Pink Book`
  },
  {
    exam: 'PG', topic: 'Dengue — warning signs',
    stem: `<p>A 9-year-old child with confirmed dengue is on day 4 of illness. According to WHO, which of the following is NOT a warning sign?</p>`,
    opts: [`Persistent vomiting`, `Mucosal bleeding`, `Retro-orbital pain`, `Rising hematocrit with a rapid fall in platelet count`],
    ans: 2,
    exp: `<p>WHO dengue <b>warning signs</b>: abdominal pain or tenderness, <b>persistent vomiting</b>, clinical fluid accumulation (ascites, pleural effusion), <b>mucosal bleeding</b>, lethargy/restlessness, liver enlargement &gt; 2 cm, and a <b>rise in hematocrit with rapid decrease in platelets</b>. Their presence — usually around defervescence (critical phase, days 3–7) — mandates hospital admission and careful IV fluid management.</p><p><b>Retro-orbital pain</b>, headache, myalgia and rash are features of the febrile phase of dengue but are not warning signs.</p>`,
    app: `Warning signs predict plasma leakage/severe dengue; general symptoms of dengue fever do not.`,
    hy: [
      `Critical phase begins around defervescence — watch for shock.`,
      `Dengue shock: isotonic crystalloid 10–20 mL/kg; titrate to hematocrit and perfusion.`,
      `Avoid NSAIDs and IM injections; paracetamol for fever.`,
      `NS1 antigen positive in the first 5 days; IgM after day 5.`
    ],
    obj: `WHO dengue warning signs include abdominal pain, persistent vomiting, mucosal bleeding, fluid accumulation, lethargy, hepatomegaly and rising Hct with falling platelets.`,
    ref: `WHO Dengue Guidelines; Nelson 21e, Part XVI — Dengue Fever, Dengue Hemorrhagic Fever, and Severe Dengue; Ghai, Ch 10`
  },
  {
    exam: 'Both', topic: 'Enteric fever',
    stem: `<p>A 10-year-old boy from Kathmandu has had a step-ladder rising fever for 6 days with headache, abdominal discomfort and constipation. Pulse is 88/min at a temperature of 39.6°C. He has a coated tongue and a soft, palpable spleen. White cell count is 4,200/µL.</p><p>Which investigation is most useful to confirm the diagnosis at this stage?</p>`,
    opts: [`Widal test`, `Stool culture`, `Urine culture`, `Bone marrow aspiration as the first test`, `Blood culture`],
    ans: 4,
    exp: `<p>Prolonged step-ladder fever, <b>relative bradycardia</b>, coated tongue, splenomegaly and leukopenia suggest <b>enteric (typhoid) fever</b>. In the <b>first week</b>, <b>blood culture</b> is the investigation of choice (positive in 60–80%). Bone marrow culture is the most sensitive (~90%, even after antibiotics) but invasive and not the first test. Stool and urine cultures become positive in the 2nd–3rd weeks. The <b>Widal test</b> has poor sensitivity and specificity, especially in endemic areas.</p><p>Treatment in South Asia: high fluoroquinolone resistance — use <b>ceftriaxone</b> (IV) or <b>azithromycin</b> (oral, uncomplicated); XDR typhoid (Pakistan) → carbapenem/azithromycin.</p>`,
    app: `"BASU" for typhoid tests by week: Blood (1st), Antibodies/Widal (2nd), Stool (3rd), Urine (4th).`,
    hy: [
      `Complications (3rd week): intestinal perforation and hemorrhage (Peyer patches).`,
      `Chronic carriers harbor organisms in the gallbladder.`,
      `Typhoid conjugate vaccine (TCV): single dose from 6 months of age.`
    ],
    obj: `Blood culture is the diagnostic test of choice in the first week of enteric fever.`,
    ref: `Nelson 21e, Part XVI — Salmonella (Enteric Fever); Ghai Essential Pediatrics, Ch 10`
  },
  {
    exam: 'USMLE', topic: 'Perinatal varicella',
    stem: `<p>A woman develops a vesicular rash typical of chickenpox 2 days before delivering a healthy term baby. The infant has no lesions at birth.</p><p>Which is the most appropriate management of the newborn?</p>`,
    opts: [`No intervention; monitor for lesions`, `Varicella vaccine at birth`, `Varicella-zoster immune globulin (VariZIG) as soon as possible`, `Oral acyclovir for the mother only`, `Separate the infant and give formula; no other treatment`],
    ans: 2,
    exp: `<p>When maternal varicella begins <b>5 days before to 2 days after delivery</b>, the infant is exposed to a high viral load <b>before maternal antibodies have formed and crossed the placenta</b>, so neonatal varicella can be severe (mortality up to ~30% untreated). The newborn should receive <b>VariZIG</b> as soon as possible (ideally within 96 hours, up to 10 days). If the infant develops lesions, treat with <b>IV acyclovir</b>.</p><p>Varicella vaccine is not given to newborns. Maternal rash &gt; 5 days before delivery allows transfer of protective IgG.</p>`,
    app: `Remember the window "5 days before to 2 days after" delivery → passive immunization of the neonate.`,
    hy: [
      `Congenital varicella syndrome (maternal infection 8–20 weeks): limb hypoplasia, cicatricial skin scars, cataracts, microcephaly.`,
      `VariZIG is also indicated for exposed preterm infants ≥ 28 weeks with a non-immune mother, and all &lt; 28 weeks or &lt; 1000 g.`,
      `Avoid aspirin in varicella (Reye syndrome).`
    ],
    obj: `Neonates whose mothers develop varicella from 5 days before to 2 days after delivery need VariZIG.`,
    ref: `Nelson 21e, Part XVI — Varicella-Zoster Virus; Ghai Essential Pediatrics, Ch 10`
  },
  {
    exam: 'PG', topic: 'Childhood tuberculosis — diagnosis',
    stem: `<p>A 6-year-old child with 3 weeks of fever and cough, weight loss and a household contact with sputum-positive TB is unable to produce sputum. What is the preferred initial microbiological test?</p>`,
    opts: [`Mantoux test`, `Interferon-γ release assay`, `Rapid molecular test (Xpert MTB/RIF Ultra) on gastric aspirate or induced sputum`, `Serum antibody (serology) test for TB`],
    ans: 2,
    exp: `<p>WHO recommends <b>rapid molecular tests such as Xpert MTB/RIF (Ultra)</b> as the initial diagnostic test for children with presumptive TB, on <b>induced sputum, gastric aspirate, nasopharyngeal aspirate or stool</b>. It detects M. tuberculosis and <b>rifampicin resistance</b> within hours. Mantoux and IGRA detect infection (not disease) and cannot distinguish latent from active TB. Commercial serological tests are <b>not recommended</b> (WHO).</p><p>Children often have paucibacillary disease; a negative test does not exclude TB, and clinical/radiological diagnosis with treatment decision algorithms is acceptable.</p>`,
    app: `"Confirm disease and resistance" → molecular test on the best available specimen.`,
    hy: [
      `Mantoux positive: ≥ 10 mm (≥ 5 mm in HIV, severe malnutrition, close contact in some guidelines).`,
      `Most common extrapulmonary TB in children: TB lymphadenitis (cervical).`,
      `Standard treatment: 2HRZE + 4HR; WHO 2022 allows 4 months (2HRZ(E)/2HR) for non-severe TB in children 3 months–16 years.`
    ],
    obj: `Xpert MTB/RIF on gastric aspirate or induced sputum is the preferred initial test for pulmonary TB in children.`,
    ref: `WHO consolidated guidelines on tuberculosis: Module 5 — Management in children and adolescents (2022); Nelson 21e, Part XVI — Tuberculosis; Ghai, Ch 10`
  },
  {
    exam: 'USMLE', topic: 'Congenital CMV',
    stem: `<p>A newborn is small for gestational age with microcephaly, petechiae and hepatosplenomegaly. Cranial ultrasound shows periventricular calcifications. He fails the newborn hearing screen in both ears. Urine PCR is positive for cytomegalovirus within the first week of life.</p><p>Which of the following is the most common long-term sequela of this infection?</p>`,
    opts: [`Chorioretinitis with blindness`, `Patent ductus arteriosus`, `Cataracts`, `Sensorineural hearing loss`, `Hydrocephalus requiring a shunt`],
    ans: 3,
    exp: `<p><b>Congenital CMV</b> is the most common congenital infection and the leading <b>non-genetic cause of sensorineural hearing loss</b> (SNHL), which may be present at birth or develop/progress later even in asymptomatic infants. Classic findings: IUGR, microcephaly, <b>periventricular calcifications</b>, petechiae ("blueberry muffin"), hepatosplenomegaly and chorioretinitis. Diagnosis: CMV PCR of urine or saliva within <b>3 weeks</b> of birth. Symptomatic infants are treated with <b>oral valganciclovir for 6 months</b>, which improves hearing and developmental outcomes.</p><p>Toxoplasmosis: diffuse intracranial calcifications, hydrocephalus and chorioretinitis. Rubella: cataracts, PDA, SNHL.</p>`,
    app: `Calcification location helps: periventricular → CMV; diffuse/scattered → toxoplasmosis.`,
    hy: [
      `Rubella triad: cataracts, PDA/peripheral pulmonary stenosis, SNHL.`,
      `Congenital syphilis: snuffles, rash on palms/soles, periostitis, Hutchinson teeth later.`,
      `Serial audiology for all CMV-infected infants through early childhood.`
    ],
    obj: `SNHL is the most common long-term sequela of congenital CMV; treat symptomatic infants with valganciclovir.`,
    ref: `Nelson 21e, Part XVI — Cytomegalovirus; Ghai Essential Pediatrics, Ch 8 & 10`
  },
  {
    exam: 'USMLE', topic: 'Infectious mononucleosis',
    stem: `<p>A 16-year-old boy has fever, severe sore throat with exudative tonsillitis, and bilateral posterior cervical lymphadenopathy for 1 week. The spleen tip is palpable. Blood smear shows atypical lymphocytes, and a heterophile antibody test is positive. He plays on the school football team.</p><p>Which is the most appropriate advice?</p>`,
    opts: [`Start amoxicillin for 10 days`, `Return to football immediately if he feels well`, `Avoid contact sports for at least 3–4 weeks from symptom onset and until the spleen is no longer enlarged`, `Start oral acyclovir`, `Admit for IV corticosteroids`],
    ans: 2,
    exp: `<p>This is <b>EBV infectious mononucleosis</b>. <b>Splenic rupture</b>, though rare, is most likely in the first 3–4 weeks and can follow minor trauma; patients should <b>avoid contact sports and strenuous activity for at least 3–4 weeks</b> and until splenomegaly has resolved. Treatment is supportive. <b>Amoxicillin/ampicillin</b> causes a pruritic maculopapular rash in most patients with EBV. Corticosteroids are reserved for impending airway obstruction, severe hemolytic anemia or thrombocytopenia. Antivirals are not effective.</p>`,
    app: `IM in an athlete → the key risk is splenic rupture → restrict contact sports.`,
    hy: [
      `Heterophile (Monospot) test is often negative in children &lt; 4 years — use EBV-specific serology (VCA IgM).`,
      `Atypical lymphocytes are reactive CD8+ T cells.`,
      `EBV associations: Burkitt lymphoma, nasopharyngeal carcinoma, Hodgkin lymphoma, PTLD.`
    ],
    obj: `Patients with infectious mononucleosis should avoid contact sports for at least 3–4 weeks due to splenic rupture risk.`,
    ref: `Nelson 21e, Part XVI — Epstein–Barr Virus; First Aid Step 2 CK — Infectious Disease`
  },
  {
    exam: 'PG', topic: 'Severe malaria',
    stem: `<p>A 7-year-old child with <i>Plasmodium falciparum</i> malaria has impaired consciousness and repeated convulsions. What is the drug of choice according to WHO?</p>`,
    opts: [`Oral artemether-lumefantrine`, `IV quinine as first choice`, `IV/IM artesunate`, `Oral chloroquine`],
    ans: 2,
    exp: `<p>Impaired consciousness and repeated convulsions define <b>severe (cerebral) malaria</b>. WHO recommends <b>parenteral artesunate (IV or IM) for at least 24 hours</b> — <b>3 mg/kg per dose for children &lt; 20 kg</b> and 2.4 mg/kg for others — at 0, 12 and 24 hours, then daily until oral therapy is tolerated, followed by a full 3-day course of an <b>artemisinin-based combination therapy (ACT)</b>. Artesunate reduces mortality compared with quinine. Watch for post-artesunate delayed hemolysis.</p>`,
    app: `Severe malaria in any age → parenteral artesunate, then complete with an oral ACT.`,
    hy: [
      `Severe malaria criteria include impaired consciousness, convulsions, severe anemia, hypoglycemia, acidosis, shock, jaundice, AKI, hyperparasitemia.`,
      `Check and treat hypoglycemia (common in children with severe malaria).`,
      `P. vivax: chloroquine (where sensitive) or ACT + primaquine (radical cure; check G6PD).`
    ],
    obj: `Parenteral artesunate is the treatment of choice for severe falciparum malaria in children.`,
    ref: `WHO Guidelines for Malaria (2023); Nelson 21e, Part XVI — Malaria (Plasmodium); Ghai Essential Pediatrics, Ch 10`
  },
  {
    exam: 'USMLE', topic: 'Scarlet fever / GAS',
    stem: `<p>A 6-year-old girl has fever, sore throat and a fine, sandpaper-like erythematous rash that began on the neck and spread to the trunk, with accentuation in skin folds (Pastia lines) and circumoral pallor. Her tongue is red with prominent papillae. A rapid antigen detection test is positive.</p><p>Which is the primary reason for antibiotic treatment?</p>`,
    opts: [`To prevent post-streptococcal glomerulonephritis`, `To prevent acute rheumatic fever`, `To prevent the rash from desquamating`, `To prevent toxic shock syndrome`, `To prevent Kawasaki disease`],
    ans: 1,
    exp: `<p><b>Scarlet fever</b> is group A streptococcal (GAS) pharyngitis with an erythrogenic toxin–mediated rash. Treating GAS pharyngitis with <b>penicillin V or amoxicillin for 10 days</b> (or one IM benzathine penicillin G) <b>prevents acute rheumatic fever</b> if started within 9 days of symptom onset, shortens symptoms and reduces transmission and suppurative complications. Antibiotics do <b>not</b> prevent post-streptococcal glomerulonephritis.</p>`,
    app: `GAS sequelae: rheumatic fever — preventable by antibiotics; PSGN — not preventable.`,
    hy: [
      `Penicillin-allergic: cephalexin (non-anaphylactic) or azithromycin/clindamycin.`,
      `Desquamation of fingers and toes occurs in the convalescent phase.`,
      `Strawberry tongue also occurs in Kawasaki disease and toxic shock syndrome.`
    ],
    obj: `Antibiotics for streptococcal pharyngitis prevent rheumatic fever but not post-streptococcal glomerulonephritis.`,
    ref: `Nelson 21e, Part XVI — Group A Streptococcus; Ghai Essential Pediatrics, Ch 10 & 15`
  }
]);
