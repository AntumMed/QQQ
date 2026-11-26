/* Chapter 6 — Inborn Errors of Metabolism (original questions) */
PMM.addQuestions(6, [
  {
    exam: 'USMLE', topic: 'Classic galactosemia',
    stem: `<p>A 6-day-old breastfed girl is brought to the emergency department with vomiting, poor feeding, lethargy and jaundice. She has hepatomegaly. Blood culture grows <i>Escherichia coli</i>. Urine tests positive for reducing substances but negative for glucose on a glucose-oxidase dipstick. Slit-lamp examination shows bilateral "oil-drop" cataracts.</p><p>In addition to antibiotics, which of the following is the most important intervention?</p>`,
    opts: [`Switch to a soy-based (lactose-free) formula`, `Start a low-protein diet with arginine supplementation`, `Give IV glucagon`, `Begin phototherapy only`, `Start a low-phenylalanine formula`],
    ans: 0,
    exp: `<p>Vomiting, jaundice, hepatomegaly, cataracts and <b>E. coli sepsis</b> after starting milk feeds, with <b>reducing substances in urine (non-glucose)</b>, indicate <b>classic galactosemia</b> — deficiency of <b>galactose-1-phosphate uridyltransferase (GALT)</b>. Galactose-1-phosphate accumulates in the liver, kidney, lens and brain, and impairs neutrophil function (E. coli sepsis). <b>Immediately stop all lactose/galactose</b> — stop breastfeeding and switch to a <b>soy-based or elemental formula</b>.</p>`,
    app: `Neonate sick after milk feeds + liver dysfunction + cataracts + E. coli sepsis → galactosemia → remove galactose now; confirm with GALT enzyme assay.`,
    hy: [
      `Long-term problems despite diet: speech delay, learning difficulties, primary ovarian insufficiency in girls.`,
      `Galactokinase deficiency: cataracts only (milder).`,
      `Breastfeeding is absolutely contraindicated in classic galactosemia.`
    ],
    obj: `Classic galactosemia (GALT deficiency) requires immediate removal of lactose with a soy-based formula.`,
    ref: `Nelson 21e, Part X — Defects in Galactose Metabolism; Ghai Essential Pediatrics, Ch 23`
  },
  {
    exam: 'PG', topic: 'Phenylketonuria',
    stem: `<p>In a child with classic phenylketonuria due to phenylalanine hydroxylase deficiency, which amino acid becomes conditionally essential in the diet?</p>`,
    opts: [`Tryptophan`, `Tyrosine`, `Leucine`, `Methionine`],
    ans: 1,
    exp: `<p>Phenylalanine hydroxylase converts <b>phenylalanine to tyrosine</b> (cofactor tetrahydrobiopterin, BH4). In PKU this conversion is blocked, so <b>tyrosine must be supplied in the diet</b> while phenylalanine is restricted. Untreated PKU causes intellectual disability, seizures, eczema, fair skin and hair (reduced melanin) and a <b>musty/mousy odor</b> (phenylacetate).</p>`,
    app: `Identify the product downstream of the blocked enzyme — it becomes essential.`,
    hy: [
      `Diagnosed by newborn screening (tandem mass spectrometry).`,
      `Diet should be lifelong; target phenylalanine 120–360 µmol/L.`,
      `Maternal PKU: high maternal phenylalanine causes microcephaly, heart defects and ID in the fetus — strict control before conception.`,
      `Sapropterin (BH4) helps responsive patients; avoid aspartame.`
    ],
    obj: `In PKU, phenylalanine is restricted and tyrosine becomes an essential dietary amino acid.`,
    ref: `Ghai Essential Pediatrics, Ch 23; Nelson 21e, Part X — Phenylalanine`
  },
  {
    exam: 'USMLE', topic: 'Urea cycle defect — OTC deficiency',
    stem: `<p>A 3-day-old boy who fed well for 36 hours becomes lethargic, vomits and develops tachypnea, then becomes comatose. Laboratory studies show:</p><table><tr><th>Arterial pH</th><td>7.50</td></tr><tr><th>PaCO₂</th><td>28 mm Hg</td></tr><tr><th>Glucose</th><td>82 mg/dL</td></tr><tr><th>Anion gap</th><td>12</td></tr><tr><th>Plasma ammonia</th><td>620 µmol/L</td></tr><tr><th>Plasma citrulline</th><td>Very low</td></tr><tr><th>Urine orotic acid</th><td>Markedly elevated</td></tr></table><p>Which enzyme is most likely deficient?</p>`,
    opts: [`Carbamoyl phosphate synthetase I`, `Argininosuccinate synthetase`, `Propionyl-CoA carboxylase`, `Medium-chain acyl-CoA dehydrogenase`, `Ornithine transcarbamylase`],
    ans: 4,
    exp: `<p>Severe <b>hyperammonemia</b> with <b>respiratory alkalosis</b> (ammonia stimulates the respiratory center), normal glucose and no metabolic acidosis in a newborn after protein feeding indicates a <b>urea cycle defect</b>. Low citrulline localizes the block proximal to citrulline (CPS I or OTC). <b>Elevated urinary orotic acid</b> — carbamoyl phosphate spills into pyrimidine synthesis — distinguishes <b>OTC deficiency</b> (orotic acid high) from <b>CPS I deficiency</b> (orotic acid low). OTC deficiency is <b>X-linked</b> and the most common urea cycle disorder.</p><p>Organic acidemias (propionic) cause a high anion gap metabolic acidosis with ketosis. MCAD deficiency causes hypoketotic hypoglycemia.</p>`,
    app: `Hyperammonemia algorithm: acidosis? → organic acidemia. No acidosis → urea cycle. Then citrulline (low/high) and orotic acid (high in OTC) localize the enzyme.`,
    hy: [
      `Treatment: stop protein, high-calorie glucose ± lipids, sodium benzoate/phenylacetate, arginine; hemodialysis if ammonia very high.`,
      `Citrulline very high → argininosuccinate synthetase (citrullinemia).`,
      `Heterozygous females with OTC can present later with episodic encephalopathy, protein aversion.`
    ],
    obj: `Neonatal hyperammonemia with respiratory alkalosis, low citrulline and high orotic acid indicates OTC deficiency.`,
    ref: `Nelson 21e, Part X — Urea Cycle and Hyperammonemia; Ghai Essential Pediatrics, Ch 23`
  },
  {
    exam: 'USMLE', topic: 'MCAD deficiency',
    stem: `<p>A previously healthy 18-month-old boy is brought to the emergency department after he could not be awakened in the morning. He had a viral illness with vomiting and ate very little the day before. Blood glucose is 32 mg/dL. Urine ketones are negative. Liver enzymes and ammonia are mildly elevated. An older sibling died suddenly in infancy.</p><p>Which finding is most likely on further evaluation?</p>`,
    opts: [`Elevated plasma C8 (octanoyl) acylcarnitine`, `Elevated plasma leucine and alloisoleucine`, `Elevated urine succinylacetone`, `Low plasma citrulline with high orotic acid`, `Elevated very-long-chain fatty acids`],
    ans: 0,
    exp: `<p><b>Hypoketotic hypoglycemia</b> after fasting during an intercurrent illness, with mild liver dysfunction and a sibling with sudden infant death, suggests a <b>fatty acid oxidation defect</b> — most commonly <b>medium-chain acyl-CoA dehydrogenase (MCAD) deficiency</b>. Without β-oxidation the body cannot produce ketones when glycogen runs out. Diagnosis: <b>elevated C8 (octanoylcarnitine)</b> on acylcarnitine profile, urinary dicarboxylic acids and hexanoylglycine; it is detected on newborn screening.</p><p>Treatment: avoid fasting, frequent carbohydrate feeds during illness, IV dextrose when unable to eat.</p>`,
    app: `Hypoglycemia + inappropriately low/absent ketones = fatty acid oxidation defect (or hyperinsulinism). Then use the acylcarnitine profile.`,
    hy: [
      `Elevated leucine/alloisoleucine → maple syrup urine disease.`,
      `Succinylacetone → tyrosinemia type 1.`,
      `VLCFA → X-linked adrenoleukodystrophy / peroxisomal disorders.`
    ],
    obj: `MCAD deficiency causes fasting hypoketotic hypoglycemia with elevated C8 acylcarnitine.`,
    ref: `Nelson 21e, Part X — Disorders of Mitochondrial Fatty Acid β-Oxidation; Ghai Essential Pediatrics, Ch 23`
  },
  {
    exam: 'PG', topic: 'Glycogen storage disease type I',
    stem: `<p>A 6-month-old infant with a "doll-like" face and protuberant abdomen has massive hepatomegaly, fasting hypoglycemia, lactic acidosis, hyperuricemia and hypertriglyceridemia. The spleen and heart are normal. Which enzyme is deficient?</p>`,
    opts: [`Acid α-glucosidase`, `Glucose-6-phosphatase`, `Debranching enzyme`, `Muscle glycogen phosphorylase`],
    ans: 1,
    exp: `<p><b>Von Gierke disease (GSD type Ia)</b> results from deficiency of <b>glucose-6-phosphatase</b>, the final step of both glycogenolysis and gluconeogenesis. This causes severe <b>fasting hypoglycemia</b>, <b>lactic acidosis</b>, <b>hyperuricemia</b> and <b>hyperlipidemia</b>, with massive hepatomegaly and renomegaly. Treatment: frequent feeds and uncooked cornstarch, avoiding fructose and galactose.</p><p>Acid α-glucosidase → Pompe (GSD II, cardiomegaly). Debranching enzyme → Cori (GSD III, milder, no lactic acidosis, raised CK). Muscle phosphorylase → McArdle (GSD V, exercise intolerance, myoglobinuria).</p>`,
    app: `Hypoglycemia + lactic acidosis + urate + lipids + hepatomegaly = GSD I. Cardiomegaly = Pompe.`,
    hy: [
      `GSD Ib: also neutropenia and recurrent infections (G6P translocase defect).`,
      `Glucagon does not raise glucose in GSD I.`,
      `Long-term: hepatic adenomas, renal disease, gout.`
    ],
    obj: `GSD type I (glucose-6-phosphatase) causes fasting hypoglycemia with lactic acidosis, hyperuricemia and hyperlipidemia.`,
    ref: `Ghai Essential Pediatrics, Ch 23; Nelson 21e, Part X — Defects in Metabolism of Carbohydrates`
  },
  {
    exam: 'USMLE', topic: 'Pompe disease',
    stem: `<p>A 4-month-old girl has poor feeding, a weak cry and marked hypotonia ("floppy infant"). She has macroglossia and moderate hepatomegaly. Chest radiograph shows massive cardiomegaly. ECG shows a short PR interval and very large QRS complexes. Serum CK is elevated. Blood glucose is normal.</p><p>Which of the following is the most likely diagnosis?</p>`,
    opts: [`Spinal muscular atrophy type 1`, `Hurler syndrome`, `Pompe disease`, `Congenital hypothyroidism`, `Von Gierke disease`],
    ans: 2,
    exp: `<p><b>Infantile-onset Pompe disease (GSD II)</b> is a <b>lysosomal</b> glycogen storage disorder due to <b>acid α-glucosidase (acid maltase)</b> deficiency. Glycogen accumulates in cardiac and skeletal muscle: <b>hypertrophic cardiomyopathy (massive cardiomegaly)</b>, short PR with giant QRS voltages, profound hypotonia, macroglossia, hepatomegaly and raised CK. Glucose is normal (cytosolic glycogenolysis is intact). <b>Enzyme replacement therapy (alglucosidase/avalglucosidase alfa)</b> started early improves survival.</p><p>SMA type 1 has no cardiomegaly or macroglossia. Congenital hypothyroidism causes macroglossia and hypotonia but not giant QRS complexes and cardiomyopathy.</p>`,
    app: `Floppy infant + big heart + big tongue = Pompe.`,
    hy: [
      `Pompe is included in newborn screening programs in many countries.`,
      `Late-onset Pompe: limb-girdle weakness and respiratory failure without cardiomyopathy.`,
      `Only GSD that is a lysosomal storage disease.`
    ],
    obj: `Pompe disease presents in infancy with hypotonia, macroglossia and massive hypertrophic cardiomyopathy.`,
    ref: `Nelson 21e, Part X — Glycogen Storage Diseases; Ghai Essential Pediatrics, Ch 23`
  },
  {
    exam: 'PG', topic: 'Lysosomal storage — cherry-red spot',
    stem: `<p>A 9-month-old infant with progressive developmental regression, exaggerated startle to noise (hyperacusis), macrocephaly and seizures has a cherry-red spot on fundoscopy. There is no hepatosplenomegaly. Which enzyme is deficient?</p>`,
    opts: [`Glucocerebrosidase`, `Sphingomyelinase`, `Hexosaminidase A`, `α-Galactosidase A`],
    ans: 2,
    exp: `<p><b>Tay–Sachs disease</b> (GM2 gangliosidosis) — deficiency of <b>hexosaminidase A</b> — presents at 3–6 months with hyperacusis, regression, macrocephaly, seizures and a <b>cherry-red macula</b>, but <b>no hepatosplenomegaly</b>.</p><p><b>Niemann–Pick type A</b> (sphingomyelinase) also has a cherry-red spot but with <b>hepatosplenomegaly</b> and foam cells. <b>Gaucher</b> (glucocerebrosidase): hepatosplenomegaly, bone crises, Erlenmeyer-flask femur; no cherry-red spot. <b>Fabry</b> (α-galactosidase A, X-linked): acroparesthesias, angiokeratomas, renal failure.</p>`,
    app: `Cherry-red spot: with organomegaly → Niemann–Pick; without organomegaly → Tay–Sachs (also Sandhoff has organomegaly).`,
    hy: [
      `Tay–Sachs: onion-skin lysosomes; common in Ashkenazi Jews.`,
      `Sandhoff disease (hexosaminidase A and B): cherry-red spot with hepatosplenomegaly.`,
      `Gaucher is the most common lysosomal storage disorder; ERT available (imiglucerase).`
    ],
    obj: `Cherry-red spot with hyperacusis and no organomegaly indicates Tay–Sachs (hexosaminidase A deficiency).`,
    ref: `Ghai Essential Pediatrics, Ch 23; Nelson 21e, Part X — Lipidoses (Lysosomal Storage Disorders)`
  },
  {
    exam: 'USMLE', topic: 'Mucopolysaccharidoses',
    stem: `<p>A 4-year-old boy has coarse facial features, short stature, stiff joints, hepatosplenomegaly, hearing loss and developmental delay. Clear corneas are noted on slit-lamp examination. Small ivory-colored papules are present over his scapulae. His maternal uncle had similar features.</p><p>Which enzyme is most likely deficient?</p>`,
    opts: [`α-L-iduronidase`, `Iduronate-2-sulfatase`, `Hexosaminidase A`, `Arylsulfatase A`, `Galactocerebrosidase`],
    ans: 1,
    exp: `<p>Coarse facies, dysostosis multiplex, joint stiffness, hepatosplenomegaly and hearing loss indicate a <b>mucopolysaccharidosis</b>. <b>Clear corneas</b>, <b>X-linked</b> inheritance (affected maternal uncle) and pebbly skin lesions point to <b>Hunter syndrome (MPS II)</b> — deficiency of <b>iduronate-2-sulfatase</b>, with dermatan and heparan sulfate in urine.</p><p><b>Hurler syndrome (MPS I)</b> — α-L-iduronidase — is autosomal recessive and has <b>corneal clouding</b>. Arylsulfatase A → metachromatic leukodystrophy; galactocerebrosidase → Krabbe disease.</p>`,
    app: `"Hunters see clearly (no corneal clouding) and aim for the X." All other MPS are autosomal recessive.`,
    hy: [
      `Urinary glycosaminoglycans are the screening test; confirm with enzyme assay.`,
      `Treatment: enzyme replacement (idursulfase for MPS II); HSCT for severe MPS I before age 2.`,
      `Cardiac valve disease and airway obstruction are major causes of morbidity.`
    ],
    obj: `Hunter syndrome (MPS II, iduronate-2-sulfatase) is X-linked and lacks corneal clouding, unlike Hurler syndrome.`,
    ref: `Nelson 21e, Part X — Mucopolysaccharidoses; Ghai Essential Pediatrics, Ch 23`
  },
  {
    exam: 'PG', topic: 'Maple syrup urine disease',
    stem: `<p>A 6-day-old neonate has poor feeding, alternating hypertonia and hypotonia, "bicycling" movements and seizures. The urine and cerumen have a sweet, burnt-sugar odor. Which amino acid is most neurotoxic in this disorder?</p>`,
    opts: [`Valine`, `Isoleucine`, `Leucine`, `Phenylalanine`],
    ans: 2,
    exp: `<p><b>Maple syrup urine disease</b> is caused by deficiency of the <b>branched-chain α-ketoacid dehydrogenase</b> complex (thiamine-dependent), with accumulation of leucine, isoleucine and valine and their ketoacids. <b>Leucine</b> is the most neurotoxic and correlates with cerebral edema and encephalopathy. <b>Alloisoleucine</b> in plasma is diagnostic. Acute treatment: stop protein, high-calorie intake, BCAA-free formula, hemodialysis in crisis; some forms respond to thiamine.</p>`,
    app: `Sweet urine odor + neonatal encephalopathy → MSUD; think of leucine.`,
    hy: [
      `Odors: mousy → PKU; sweaty feet → isovaleric acidemia; cabbage → tyrosinemia; boiled cabbage → hypermethioninemia; cat urine → multiple carboxylase deficiency.`,
      `MSUD: ketosis and metabolic acidosis may be present; ammonia usually normal.`,
      `High prevalence among Old Order Mennonites (founder mutation).`
    ],
    obj: `In MSUD, leucine is the principal neurotoxin; alloisoleucine is diagnostic.`,
    ref: `Ghai Essential Pediatrics, Ch 23; Nelson 21e, Part X — Valine, Leucine, Isoleucine`
  },
  {
    exam: 'USMLE', topic: 'Homocystinuria',
    stem: `<p>A 12-year-old tall, thin girl with mild intellectual disability is admitted with a deep vein thrombosis of the left leg. She has long limbs, arachnodactyly and pectus excavatum. Ophthalmology reports bilateral lens dislocation in an inferonasal direction.</p><p>Which of the following is the most appropriate initial treatment in addition to anticoagulation?</p>`,
    opts: [`Losartan`, `High-dose pyridoxine (vitamin B6)`, `Low-tyrosine diet`, `Biotin`, `Enzyme replacement therapy`],
    ans: 1,
    exp: `<p>Marfanoid habitus with <b>intellectual disability</b>, <b>thromboembolism</b> and <b>downward (inferonasal) lens dislocation</b> indicates <b>homocystinuria</b> due to <b>cystathionine β-synthase deficiency</b> (autosomal recessive). Plasma homocysteine and methionine are elevated. About half of patients respond to <b>high-dose pyridoxine</b> (B6 is the enzyme's cofactor), which should be tried first; others need a methionine-restricted, cystine-supplemented diet, folate, vitamin B12 and <b>betaine</b>.</p>`,
    app: `"Marfan with clots and low IQ" = homocystinuria. Try the cofactor (B6) first.`,
    hy: [
      `Marfan: AD, normal intelligence, lens up and out, aortic root disease.`,
      `Homocystinuria: AR, ID, lens down and in, thrombosis, osteoporosis.`,
      `Avoid estrogen-containing contraceptives (thrombosis risk).`
    ],
    obj: `Homocystinuria (CBS deficiency) causes marfanoid habitus with thrombosis and downward lens dislocation; first try pyridoxine.`,
    ref: `Nelson 21e, Part X — Methionine (Homocystinuria); Ghai Essential Pediatrics, Ch 23`
  }
]);
