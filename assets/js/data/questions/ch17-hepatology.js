/* Chapter 17 — Pediatric Hepatology (original questions) */
PMM.addQuestions(17, [
  {
    exam: 'USMLE', topic: 'Biliary atresia',
    stem: `<p>A 5-week-old girl has had jaundice since 2 weeks of age. She is feeding well and gaining weight. Her stools have become pale, clay-colored and her urine is dark. The liver is firm and enlarged. Total bilirubin is 8.2 mg/dL with direct bilirubin 6.1 mg/dL; GGT is markedly elevated. Ultrasound shows an absent gallbladder and a "triangular cord" sign at the porta hepatis.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Continue observation; this is breast milk jaundice`, `Start phototherapy`, `Intraoperative cholangiography with Kasai portoenterostomy if confirmed`, `Liver transplantation as the first procedure`, `Repeat ultrasound in 4 weeks`],
    ans: 2,
    exp: `<p>Persistent jaundice beyond 2 weeks with <b>conjugated hyperbilirubinemia</b>, <b>acholic stools</b>, dark urine, firm hepatomegaly, high GGT, and an absent gallbladder/<b>triangular cord sign</b> indicate <b>biliary atresia</b> — progressive obliterative cholangiopathy and the most common indication for pediatric liver transplantation. Diagnosis is confirmed by <b>intraoperative cholangiography</b>, followed immediately by <b>Kasai hepatoportoenterostomy</b>. Outcomes are best when Kasai is done <b>before 45–60 days</b> of age. Many children still need transplantation later.</p><p>Phototherapy is contraindicated in conjugated hyperbilirubinemia (bronze baby syndrome) and does not treat it.</p>`,
    app: `Any infant jaundiced beyond 2 weeks → measure direct bilirubin. Conjugated + pale stools → biliary atresia until proven otherwise → time-critical surgery.`,
    hy: [
      `Stool color cards help early detection.`,
      `HIDA scan: no excretion into the bowel (high sensitivity, low specificity).`,
      `Liver biopsy: bile duct proliferation, bile plugs, portal fibrosis.`
    ],
    obj: `Biliary atresia needs intraoperative cholangiography and Kasai portoenterostomy, ideally before 60 days of age.`,
    ref: `Nelson 21e, Part XVII — Biliary Atresia; NASPGHAN/ESPGHAN 2017 Guideline on Cholestatic Jaundice in Infants; Ghai, Ch 11`
  },
  {
    exam: 'PG', topic: 'Neonatal cholestasis — definition',
    stem: `<p>According to the 2017 NASPGHAN/ESPGHAN guideline, cholestasis in an infant is defined as a serum direct (conjugated) bilirubin level above:</p>`,
    opts: [`0.5 mg/dL`, `1.0 mg/dL`, `2.0 mg/dL or 20% of total`, `5.0 mg/dL`],
    ans: 1,
    exp: `<p>The 2017 NASPGHAN/ESPGHAN guideline defines an abnormal direct/conjugated bilirubin as <b>&gt; 1.0 mg/dL (17 µmol/L)</b>, regardless of total bilirubin (replacing the older "&gt; 2 mg/dL or &gt; 20% of total" definition). Any infant jaundiced at <b>2 weeks</b> (3 weeks if breastfed and otherwise well) should have a fractionated bilirubin measured. Causes: biliary atresia, choledochal cyst, Alagille syndrome, PFIC, α1-antitrypsin deficiency, galactosemia, hypothyroidism, infections (TORCH, UTI/sepsis), parenteral nutrition.</p>`,
    app: `Neonatal cholestasis = direct bilirubin &gt; 1.0 mg/dL. Then rule out treatable causes quickly (biliary atresia, sepsis, galactosemia, hypothyroidism).`,
    hy: [
      `Give vitamin K promptly — cholestatic infants are at risk of bleeding.`,
      `Fat-soluble vitamin (A, D, E, K) supplementation in chronic cholestasis.`,
      `α1-Antitrypsin deficiency (PiZZ) is the most common genetic cause of neonatal cholestasis.`
    ],
    obj: `Infant cholestasis is defined by direct bilirubin &gt; 1.0 mg/dL.`,
    ref: `NASPGHAN/ESPGHAN Guideline for the Evaluation of Cholestatic Jaundice in Infants (2017); Ghai Essential Pediatrics, Ch 11`
  },
  {
    exam: 'USMLE', topic: 'Wilson disease',
    stem: `<p>A 14-year-old girl has a 3-month decline in school performance, mood swings, tremor and slurred speech. She has mild jaundice and hepatomegaly. ALT is 180 U/L, and she has a Coombs-negative hemolytic anemia. Slit-lamp examination reveals golden-brown rings at the corneal periphery.</p><p>Which set of laboratory findings is most likely?</p>`,
    opts: [`High serum ceruloplasmin, low urinary copper`, `Low serum ceruloplasmin, high 24-hour urinary copper`, `High serum ferritin and transferrin saturation`, `Low α1-antitrypsin level`, `Positive anti-smooth-muscle antibody with high IgG only`],
    ans: 1,
    exp: `<p>Liver disease with <b>neuropsychiatric symptoms</b>, <b>Kayser–Fleischer rings</b> and <b>Coombs-negative hemolysis</b> in an adolescent indicate <b>Wilson disease</b> — autosomal recessive mutation of <b>ATP7B</b>, impairing biliary copper excretion and incorporation into ceruloplasmin. Typical findings: <b>low serum ceruloplasmin</b>, <b>high 24-hour urinary copper (&gt; 100 µg/day, often lower threshold of 40 µg in children)</b>, and high hepatic copper on biopsy. Treatment: chelation (D-penicillamine or trientine) and zinc (blocks absorption); liver transplant for acute liver failure.</p>`,
    app: `Liver + brain + eyes (KF rings) + hemolysis → Wilson disease. Always consider it in unexplained liver disease after age 3–5.`,
    hy: [
      `Acute Wilsonian liver failure: very low ALP : bilirubin ratio, hemolysis.`,
      `Basal ganglia (putamen) involvement on MRI ("face of the giant panda").`,
      `Screen siblings of affected patients.`
    ],
    obj: `Wilson disease shows low ceruloplasmin and high urinary copper, with KF rings and neuropsychiatric features.`,
    ref: `Nelson 21e, Part XVII — Wilson Disease; Ghai Essential Pediatrics, Ch 11; ESPGHAN 2018 Wilson disease position paper`
  },
  {
    exam: 'USMLE', topic: 'Reye syndrome',
    stem: `<p>A 9-year-old boy recovering from chickenpox develops persistent vomiting, followed by confusion and combativeness. He was given aspirin for fever. He is not jaundiced. ALT is 520 U/L, ammonia 180 µmol/L, glucose 50 mg/dL and PT prolonged. Bilirubin is normal.</p><p>What is the most likely diagnosis?</p>`,
    opts: [`Fulminant hepatitis A`, `Reye syndrome`, `Varicella encephalitis without liver disease`, `Acetaminophen hepatotoxicity`, `Wilson disease`],
    ans: 1,
    exp: `<p><b>Reye syndrome</b>: acute <b>non-inflammatory encephalopathy</b> and <b>hepatic dysfunction</b> (raised transaminases, hyperammonemia, hypoglycemia, prolonged PT) <b>without jaundice</b>, typically after <b>influenza or varicella</b> in children given <b>aspirin</b>. Pathology: <b>microvesicular fatty infiltration</b> of the liver and mitochondrial injury. Avoid aspirin in children except specific indications (Kawasaki disease, some rheumatic conditions). Similar presentations ("Reye-like") occur in inborn errors such as fatty acid oxidation and urea cycle defects.</p>`,
    app: `Encephalopathy + hepatic dysfunction + no jaundice + aspirin + viral illness = Reye syndrome.`,
    hy: [
      `Children on long-term aspirin (Kawasaki) should receive influenza and varicella vaccines.`,
      `CSF is normal (non-inflammatory encephalopathy).`,
      `Management: supportive, control intracranial pressure, correct glucose and coagulopathy.`
    ],
    obj: `Reye syndrome is encephalopathy with anicteric liver dysfunction after viral illness and aspirin use.`,
    ref: `Nelson 21e, Part XVII — Mitochondrial Hepatopathies / Reye Syndrome; Ghai Essential Pediatrics, Ch 11`
  },
  {
    exam: 'PG', topic: 'Acute viral hepatitis',
    stem: `<p>Which virus is the most common cause of acute viral hepatitis (and of viral acute liver failure) in children in South Asia?</p>`,
    opts: [`Hepatitis A virus`, `Hepatitis B virus`, `Hepatitis C virus`, `Hepatitis E virus`],
    ans: 0,
    exp: `<p><b>Hepatitis A</b> is the most common cause of acute viral hepatitis in children in India and South Asia and the leading viral cause of <b>pediatric acute liver failure</b> there. It spreads faeco-orally; most young children have mild or anicteric illness and recovery is complete (no chronic infection). <b>Hepatitis E</b> is more important in adults and carries high mortality in <b>pregnant women</b>. HBV and HCV cause chronic infection.</p>`,
    app: `"Child + acute hepatitis + endemic area" → HAV. "Pregnant woman + acute liver failure" → HEV.`,
    hy: [
      `HAV diagnosis: anti-HAV IgM.`,
      `HAV vaccine: inactivated or live attenuated (India) from 12 months.`,
      `Perinatal HBV → ~90% chronicity; adult HBV → ~5%.`
    ],
    obj: `Hepatitis A is the most common cause of acute viral hepatitis and viral acute liver failure in South Asian children.`,
    ref: `Ghai Essential Pediatrics, Ch 11; Nelson 21e, Part XVII — Viral Hepatitis`
  },
  {
    exam: 'USMLE', topic: 'Acetaminophen overdose',
    stem: `<p>A 15-year-old girl presents 3 hours after intentionally ingesting about 40 tablets of 500-mg acetaminophen after an argument. She feels nauseated but is otherwise asymptomatic. Vital signs and examination are normal.</p><p>What is the most appropriate next step?</p>`,
    opts: [`Reassure and discharge, as she is asymptomatic`, `Measure serum acetaminophen at 4 hours after ingestion and start N-acetylcysteine if above the treatment line`, `Give syrup of ipecac`, `Start hemodialysis immediately`, `Measure liver enzymes only and treat if raised`],
    ans: 1,
    exp: `<p>Acetaminophen toxicity is often <b>asymptomatic early</b> (stage 1: nausea, vomiting), with hepatotoxicity at 24–72 hours. A known single acute ingestion requires a serum level <b>at 4 hours or later</b>, plotted on the <b>Rumack–Matthew nomogram</b>; levels above the treatment line need <b>N-acetylcysteine</b> (replenishes glutathione). With a large reported ingestion (here ~20 g, well above 150 mg/kg), NAC can be started immediately while awaiting the level, and is most effective within <b>8 hours</b>. Activated charcoal can be given within 1–2 hours. A psychiatric evaluation is required after medical stabilization.</p>`,
    app: `Acetaminophen: timed level (≥ 4 h) → nomogram → NAC. Never be reassured by early lack of symptoms.`,
    hy: [
      `Toxic dose: ≥ 150 mg/kg (or 7.5–10 g) acute ingestion.`,
      `Toxic metabolite NAPQI is detoxified by glutathione; centrilobular (zone 3) necrosis.`,
      `King's College criteria for liver transplant referral.`
    ],
    obj: `Acute acetaminophen overdose: measure a 4-hour level, plot on the nomogram and give NAC if above the line.`,
    ref: `Nelson 21e, Part VIII — Poisoning; First Aid Step 2 CK — Emergency Medicine`
  },
  {
    exam: 'PG', topic: 'Alagille syndrome',
    stem: `<p>An infant with cholestatic jaundice and severe pruritus has a broad forehead and pointed chin, butterfly vertebrae on spine X-ray, posterior embryotoxon on eye examination and a murmur of peripheral pulmonary stenosis. Liver biopsy shows paucity of interlobular bile ducts. Which gene is most commonly mutated?</p>`,
    opts: [`JAG1`, `ATP7B`, `CFTR`, `SERPINA1`],
    ans: 0,
    exp: `<p><b>Alagille syndrome</b> is an autosomal dominant disorder (variable expressivity) due to mutations in <b>JAG1</b> (most cases) or NOTCH2 in the Notch signalling pathway. Features: <b>cholestasis with bile duct paucity</b>, characteristic <b>triangular facies</b>, <b>butterfly vertebrae</b>, <b>posterior embryotoxon</b>, <b>peripheral pulmonary artery stenosis</b> (or TOF) and renal anomalies. Pruritus and xanthomas can be severe; IBAT inhibitors (maralixibat, odevixibat) reduce pruritus.</p><p>ATP7B → Wilson disease; CFTR → cystic fibrosis; SERPINA1 → α1-antitrypsin deficiency.</p>`,
    app: `Cholestasis + heart (PPS) + spine (butterfly) + eye (embryotoxon) + face = Alagille (JAG1).`,
    hy: [
      `Bile duct paucity distinguishes Alagille from biliary atresia (proliferation).`,
      `Severe intractable pruritus may require partial biliary diversion or transplant.`,
      `Screen parents — mild features are common.`
    ],
    obj: `Alagille syndrome (JAG1) features bile duct paucity, butterfly vertebrae, posterior embryotoxon and peripheral pulmonary stenosis.`,
    ref: `Ghai Essential Pediatrics, Ch 11; Nelson 21e, Part XVII — Cholestasis (Alagille Syndrome)`
  },
  {
    exam: 'USMLE', topic: 'Gilbert syndrome',
    stem: `<p>A healthy 16-year-old boy has mild yellowing of his eyes during a viral illness when he was not eating well. Examination is otherwise normal. Total bilirubin is 3.0 mg/dL with direct bilirubin 0.2 mg/dL. CBC, reticulocyte count, smear and liver enzymes are normal.</p><p>What is the most appropriate management?</p>`,
    opts: [`Liver biopsy`, `Phenobarbital`, `Reassurance; no treatment needed`, `MRCP`, `Plasmapheresis`],
    ans: 2,
    exp: `<p>Mild, intermittent <b>unconjugated hyperbilirubinemia</b> triggered by <b>fasting, illness, stress or exertion</b>, with no hemolysis and normal liver enzymes, is <b>Gilbert syndrome</b> — reduced UGT1A1 activity (promoter TA-repeat polymorphism). It is benign and needs only <b>reassurance</b>. Some drugs (irinotecan) are metabolized via UGT1A1 and may cause toxicity.</p><p><b>Crigler–Najjar type I</b> (absent UGT1A1) causes severe neonatal unconjugated hyperbilirubinemia and kernicterus; type II responds to phenobarbital.</p>`,
    app: `Isolated mild unconjugated bilirubin rise + normal CBC/LFTs + trigger (fasting/illness) = Gilbert → reassure.`,
    hy: [
      `Dubin–Johnson: conjugated, black liver; Rotor: conjugated, normal liver.`,
      `Always exclude hemolysis (CBC, reticulocytes, smear) in unconjugated hyperbilirubinemia.`,
      `Gilbert affects ~5–10% of the population.`
    ],
    obj: `Gilbert syndrome causes benign mild unconjugated hyperbilirubinemia with fasting or illness; reassurance is sufficient.`,
    ref: `Nelson 21e, Part XVII — Metabolic Diseases of the Liver (Inherited Hyperbilirubinemias); First Aid Step 2 CK`
  },
  {
    exam: 'PG', topic: 'Portal hypertension — EHPVO',
    stem: `<p>A 6-year-old child presents with a large hematemesis. He had umbilical vein catheterization in the neonatal period. He has splenomegaly, no jaundice, no ascites and normal liver function tests. What is the most likely cause?</p>`,
    opts: [`Cirrhosis due to Wilson disease`, `Extrahepatic portal vein obstruction`, `Budd–Chiari syndrome`, `Peptic ulcer disease`],
    ans: 1,
    exp: `<p><b>Extrahepatic portal vein obstruction (EHPVO)</b> is the most common cause of <b>portal hypertension and upper GI bleeding in children</b> in India and South Asia. Risk factors: <b>umbilical vein catheterization</b>, omphalitis, neonatal sepsis and dehydration. Liver function is preserved (pre-hepatic), so children present with <b>variceal bleeding and splenomegaly with normal liver tests</b> (no jaundice or ascites). Ultrasound Doppler shows a portal cavernoma. Treatment: endoscopic variceal ligation/sclerotherapy; <b>meso-Rex bypass</b> is the definitive surgical option.</p>`,
    app: `Big spleen + variceal bleed + normal liver = pre-hepatic portal hypertension (EHPVO).`,
    hy: [
      `Portal cavernoma: network of collateral vessels replacing the portal vein.`,
      `Hypersplenism may cause thrombocytopenia and leukopenia.`,
      `Non-selective β-blockers are used less consistently in children; endoscopic therapy is mainstay.`
    ],
    obj: `EHPVO is the commonest cause of pediatric portal hypertension in South Asia: variceal bleed, splenomegaly, normal LFTs.`,
    ref: `Ghai Essential Pediatrics, Ch 11 (Portal hypertension); Nelson 21e, Part XVII — Portal Hypertension and Varices`
  },
  {
    exam: 'PG', topic: 'Autoimmune hepatitis',
    stem: `<p>Type 2 autoimmune hepatitis, which typically affects young children and may present as acute liver failure, is characterized by which autoantibody?</p>`,
    opts: [`Anti-smooth muscle antibody`, `Anti-mitochondrial antibody`, `Anti-liver kidney microsomal type 1 (anti-LKM1)`, `p-ANCA alone`],
    ans: 2,
    exp: `<p><b>Autoimmune hepatitis</b>: <b>type 1</b> — ANA and/or <b>anti-smooth muscle antibody (ASMA)</b>, any age; <b>type 2</b> — <b>anti-LKM1</b> (and/or anti-LC1), mostly in <b>young children</b>, more often presents acutely (even as acute liver failure) and is associated with IgA deficiency. Both have <b>elevated IgG</b> and interface hepatitis with plasma cells on biopsy. Treatment: prednisolone ± azathioprine; most respond well. Anti-mitochondrial antibody is the marker of primary biliary cholangitis (adults).</p>`,
    app: `AIH antibodies: Type 1 = ANA/ASMA; Type 2 = LKM1/LC1.`,
    hy: [
      `Hypergammaglobulinemia (raised IgG) supports AIH.`,
      `Overlap with sclerosing cholangitis (autoimmune sclerosing cholangitis) is common in children.`,
      `Always exclude Wilson disease in suspected AIH.`
    ],
    obj: `Type 2 autoimmune hepatitis is marked by anti-LKM1 antibodies and presents in young children.`,
    ref: `Ghai Essential Pediatrics, Ch 11; Nelson 21e, Part XVII — Autoimmune Hepatitis`
  }
]);
