/* Chapter 14 — Pediatric Hematology (original questions) */
PMM.addQuestions(14, [
  {
    exam: 'USMLE', topic: 'Iron deficiency vs thalassemia trait',
    stem: `<p>A 3-year-old boy of Mediterranean descent has a hemoglobin of 10.6 g/dL found on routine screening. He eats a varied diet with meat. MCV is 62 fL, RBC count 5.9 × 10⁶/µL, RDW normal (13%), ferritin normal. Peripheral smear shows target cells and basophilic stippling.</p><p>Which is the most likely diagnosis?</p>`,
    opts: [`Iron-deficiency anemia`, `β-thalassemia trait (minor)`, `Lead poisoning`, `Anemia of chronic disease`, `Hereditary spherocytosis`],
    ans: 1,
    exp: `<p>Microcytosis with a <b>high RBC count</b>, <b>normal RDW</b>, normal ferritin and target cells suggests <b>thalassemia trait</b>. The <b>Mentzer index</b> (MCV ÷ RBC in millions) = 62 ÷ 5.9 ≈ <b>10.5 (&lt; 13)</b> favours thalassemia; &gt; 13 favours iron deficiency. β-thalassemia trait is confirmed by <b>raised HbA₂ (&gt; 3.5%)</b> on hemoglobin electrophoresis/HPLC. No treatment is needed; avoid unnecessary iron, and offer genetic counselling.</p>`,
    app: `Microcytic anemia: check ferritin, RDW, RBC count, Mentzer index → iron deficiency vs thalassemia trait vs lead.`,
    hy: [
      `Iron deficiency: low ferritin, high RDW, Mentzer &gt; 13, low RBC count.`,
      `HbA₂ may be falsely normal if iron deficiency coexists — correct iron first.`,
      `Lead poisoning: basophilic stippling, elevated blood lead, history of pica/old paint.`
    ],
    obj: `Thalassemia trait shows microcytosis with high RBC count, normal RDW and ferritin, and Mentzer index &lt; 13.`,
    ref: `Nelson 21e, Part XX — Thalassemia Syndromes; Ghai Essential Pediatrics, Ch 12`
  },
  {
    exam: 'PG', topic: 'β-thalassemia major — transfusion',
    stem: `<p>In a child with β-thalassemia major on a regular transfusion program, what pre-transfusion hemoglobin level is recommended (TIF guidelines)?</p>`,
    opts: [`7–8 g/dL`, `9–10.5 g/dL`, `12–13 g/dL`, `14–15 g/dL`],
    ans: 1,
    exp: `<p>The Thalassaemia International Federation recommends maintaining a <b>pre-transfusion hemoglobin of 9–10.5 g/dL</b> (11–12 g/dL in patients with cardiac complications), with a post-transfusion target not exceeding 14–15 g/dL. This suppresses ineffective erythropoiesis (preventing bone deformities, hepatosplenomegaly, extramedullary hematopoiesis) while limiting iron loading. <b>Iron chelation</b> (deferasirox, deferiprone or desferrioxamine) is started after ~10–20 transfusions or when serum ferritin exceeds ~1000 ng/mL.</p>`,
    app: `Know the transfusion target (9–10.5) and the chelation trigger (ferritin &gt; 1000 or 10–20 transfusions).`,
    hy: [
      `β-thalassemia major presents at 6–12 months (as HbF falls) with severe anemia and hepatosplenomegaly.`,
      `"Hair-on-end" skull radiograph and chipmunk facies with inadequate transfusion.`,
      `HSCT is curative; gene therapy now available in some countries.`,
      `Cardiac iron overload (T2* MRI) is the leading cause of death.`
    ],
    obj: `Thalassemia major: maintain pre-transfusion Hb 9–10.5 g/dL and chelate iron when ferritin exceeds about 1000 ng/mL.`,
    ref: `TIF Guidelines for the Management of Transfusion Dependent Thalassaemia (4th ed., 2021); Ghai Essential Pediatrics, Ch 12`
  },
  {
    exam: 'USMLE', topic: 'Sickle cell disease — preventive care',
    stem: `<p>A 9-month-old girl with sickle cell anemia (HbSS), diagnosed by newborn screening, comes for a routine visit. She takes oral penicillin twice daily and has had one episode of painful swelling of the hands and feet. She is otherwise well.</p><p>Which additional therapy should be offered now?</p>`,
    opts: [`Monthly red cell transfusions`, `Hydroxyurea`, `Splenectomy`, `Iron supplementation`, `Stop penicillin because she is now older than 6 months`],
    ans: 1,
    exp: `<p>The NHLBI recommends offering <b>hydroxyurea to all children with HbSS or HbSβ⁰-thalassemia from 9 months of age</b>, regardless of symptoms. It increases <b>HbF</b>, reducing pain crises, dactylitis, acute chest syndrome, hospitalizations and transfusion needs. Continue <b>penicillin prophylaxis from 2 months to at least 5 years</b> (functional asplenia → risk of pneumococcal sepsis), complete pneumococcal (PCV + PPSV23) and meningococcal vaccination, give folic acid, and screen with <b>transcranial Doppler annually from 2–16 years</b> for stroke risk.</p><p>Chronic transfusion is reserved for abnormal TCD or prior stroke.</p>`,
    app: `Sickle cell preventive bundle: penicillin (2 mo–5 y), vaccines, hydroxyurea (≥ 9 mo), TCD (2–16 y), family education (spleen palpation, fever = emergency).`,
    hy: [
      `Dactylitis (hand–foot syndrome) is often the first manifestation (6–12 months).`,
      `Fever ≥ 38.5°C in sickle cell = emergency: blood culture + IV ceftriaxone.`,
      `Acute chest syndrome: new infiltrate + fever/respiratory symptoms; leading cause of death.`,
      `Aplastic crisis: parvovirus B19 (reticulocytopenia).`
    ],
    obj: `Hydroxyurea should be offered to children with HbSS from 9 months of age, with penicillin prophylaxis until at least age 5.`,
    ref: `NHLBI Evidence-Based Management of Sickle Cell Disease; ASH 2020 guidelines; Nelson 21e, Part XX — Sickle Cell Disease`
  },
  {
    exam: 'USMLE', topic: 'Immune thrombocytopenia',
    stem: `<p>A 4-year-old boy has had widespread petechiae and a few bruises for 2 days. Three weeks ago he had a viral upper respiratory infection. He appears well, with no hepatosplenomegaly or lymphadenopathy and no mucosal bleeding. Platelet count is 14,000/µL; hemoglobin and white cell count and differential are normal. Peripheral smear shows large platelets and no blasts.</p><p>What is the most appropriate management?</p>`,
    opts: [`Platelet transfusion`, `Bone marrow aspiration before any decision`, `Observation with close follow-up`, `Splenectomy`, `IV methylprednisolone and IVIG together`],
    ans: 2,
    exp: `<p>A well child with isolated thrombocytopenia, large platelets, normal other cell lines and a preceding viral illness has <b>newly diagnosed immune thrombocytopenia (ITP)</b>. The <b>ASH 2019</b> guideline recommends <b>observation</b> for children with <b>no or only mild bleeding (skin manifestations)</b>, regardless of platelet count. Treatment (short-course corticosteroids, IVIG or anti-D) is reserved for mucosal or significant bleeding. Most children recover within 6–12 months.</p><p>Bone marrow examination is not needed when features are typical. Platelet transfusion is used only for life-threatening bleeding. Avoid NSAIDs/aspirin and contact sports.</p>`,
    app: `Treat the bleeding, not the platelet count. Atypical features (organomegaly, other cytopenias, systemic symptoms) → marrow to exclude leukemia.`,
    hy: [
      `Chronic ITP: &gt; 12 months; more common in adolescents.`,
      `Intracranial hemorrhage is rare (&lt; 1%).`,
      `Thrombopoietin receptor agonists (eltrombopag, romiplostim) for chronic/refractory ITP.`
    ],
    obj: `Childhood ITP with no or mild skin bleeding is managed with observation (ASH 2019).`,
    ref: `ASH 2019 Guidelines for Immune Thrombocytopenia; Nelson 21e, Part XX — Immune Thrombocytopenia; Ghai, Ch 12`
  },
  {
    exam: 'USMLE', topic: 'Hemophilia A',
    stem: `<p>A 14-month-old boy has a swollen, warm, painful right knee after a minor fall while learning to walk. He bled excessively after circumcision. His maternal uncle had "bleeding problems." Platelet count is normal.</p><p>Which pattern of coagulation tests is expected?</p>`,
    opts: [`Prolonged PT, normal aPTT, normal bleeding time`, `Normal PT, prolonged aPTT, normal bleeding time`, `Prolonged PT and aPTT, low fibrinogen`, `Normal PT and aPTT, prolonged bleeding time`, `All tests normal`],
    ans: 1,
    exp: `<p><b>Hemarthrosis</b> in a boy with a history of bleeding after circumcision and an affected maternal uncle suggests <b>hemophilia</b> (X-linked recessive): <b>hemophilia A (factor VIII)</b> is about 5 times more common than hemophilia B (factor IX). Both affect the <b>intrinsic pathway</b>: <b>prolonged aPTT, normal PT, normal platelet count and bleeding time</b>. Severity depends on factor level: severe &lt; 1%, moderate 1–5%, mild 5–40%. Management: factor replacement (on demand and prophylaxis), <b>emicizumab</b> (bispecific antibody, subcutaneous prophylaxis), desmopressin for mild hemophilia A. Avoid IM injections and NSAIDs.</p>`,
    app: `Deep bleeding (joints, muscles) → coagulation factor defect; mucocutaneous bleeding → platelet/vWF defect.`,
    hy: [
      `Mixing study corrects in factor deficiency, not with an inhibitor.`,
      `Inhibitors (alloantibodies) develop in ~30% of severe hemophilia A.`,
      `Recurrent hemarthrosis → target joint → hemophilic arthropathy.`
    ],
    obj: `Hemophilia shows isolated prolonged aPTT with normal PT and platelets, presenting with hemarthrosis in boys.`,
    ref: `Nelson 21e, Part XX — Hemophilia; Ghai Essential Pediatrics, Ch 12`
  },
  {
    exam: 'PG', topic: 'G6PD deficiency',
    stem: `<p>A 5-year-old boy develops dark urine, pallor and jaundice 2 days after eating fava beans. Peripheral smear shows "bite cells"; supravital staining shows Heinz bodies. What is the mode of inheritance of the underlying disorder?</p>`,
    opts: [`Autosomal dominant`, `Autosomal recessive`, `X-linked recessive`, `Mitochondrial`],
    ans: 2,
    exp: `<p><b>G6PD deficiency</b> is <b>X-linked recessive</b>, the most common RBC enzyme defect. Without G6PD, RBCs cannot generate NADPH to keep glutathione reduced, so oxidant stress (fava beans, infections, primaquine, dapsone, sulfonamides, nitrofurantoin, rasburicase, naphthalene) causes <b>acute intravascular hemolysis</b>: hemoglobinuria, Heinz bodies (denatured Hb) and bite cells. G6PD levels can be falsely normal during acute hemolysis (young RBCs have more enzyme) — repeat after 2–3 months.</p>`,
    app: `Oxidant trigger + intravascular hemolysis + Heinz bodies/bite cells = G6PD deficiency (X-linked).`,
    hy: [
      `Neonatal G6PD deficiency is an important cause of severe jaundice/kernicterus.`,
      `Check G6PD before primaquine/tafenoquine for P. vivax radical cure.`,
      `Pyruvate kinase deficiency: autosomal recessive, chronic hemolysis, echinocytes.`
    ],
    obj: `G6PD deficiency is X-linked recessive and causes oxidant-induced hemolysis with Heinz bodies and bite cells.`,
    ref: `Ghai Essential Pediatrics, Ch 12; Nelson 21e, Part XX — Glucose-6-Phosphate Dehydrogenase Deficiency`
  },
  {
    exam: 'USMLE', topic: 'Hereditary spherocytosis',
    stem: `<p>A 7-year-old girl has intermittent jaundice and fatigue. Her father had a splenectomy as a teenager. She has splenomegaly. Hemoglobin is 9.8 g/dL, reticulocytes 9%, MCHC 37.5 g/dL (elevated), indirect bilirubin 3.1 mg/dL and DAT negative. The smear shows many small round RBCs without central pallor.</p><p>Which test best confirms the diagnosis?</p>`,
    opts: [`Hemoglobin electrophoresis`, `Eosin-5-maleimide (EMA) binding by flow cytometry`, `G6PD enzyme assay`, `Bone marrow biopsy`, `Sickle solubility test`],
    ans: 1,
    exp: `<p>Extravascular hemolysis with <b>spherocytes</b>, <b>raised MCHC</b>, negative DAT, splenomegaly and an affected parent (autosomal dominant in ~75%) indicates <b>hereditary spherocytosis</b> — defects in membrane proteins (ankyrin, spectrin, band 3). The preferred confirmatory test is <b>EMA binding by flow cytometry</b> (reduced fluorescence), which has replaced the <b>osmotic fragility test</b> (increased fragility). A negative DAT excludes autoimmune hemolysis, which also produces spherocytes.</p><p>Complications: <b>aplastic crisis (parvovirus B19)</b>, pigment gallstones, hemolytic crises. Splenectomy (usually partial, after age 6, with vaccination) is reserved for moderate–severe disease.</p>`,
    app: `Spherocytes: if DAT negative + family history → HS; if DAT positive → autoimmune hemolytic anemia.`,
    hy: [
      `MCHC elevation is a characteristic RBC index in HS.`,
      `Folic acid supplementation for chronic hemolysis.`,
      `Neonatal HS can present with significant jaundice.`
    ],
    obj: `Hereditary spherocytosis (DAT-negative, high MCHC) is confirmed by EMA binding flow cytometry.`,
    ref: `Nelson 21e, Part XX — Hereditary Spherocytosis; Ghai Essential Pediatrics, Ch 12`
  },
  {
    exam: 'USMLE', topic: 'Fanconi anemia',
    stem: `<p>A 6-year-old girl with short stature, several café-au-lait macules and an absent right thumb is evaluated for easy bruising and fatigue. Hemoglobin is 7.8 g/dL with MCV 104 fL, white cell count 2,800/µL and platelets 32,000/µL. HbF is elevated.</p><p>Which test is most appropriate to confirm the diagnosis?</p>`,
    opts: [`Chromosome breakage test with diepoxybutane or mitomycin C`, `Erythrocyte adenosine deaminase level`, `Parvovirus B19 PCR`, `Osmotic fragility test`, `Serum vitamin B12 and folate`],
    ans: 0,
    exp: `<p>Progressive <b>pancytopenia (bone marrow failure)</b> with macrocytosis and raised HbF, plus <b>radial ray/thumb anomalies</b>, café-au-lait spots and short stature indicates <b>Fanconi anemia</b> — an inherited DNA repair defect (mostly autosomal recessive). Diagnosis: <b>increased chromosomal breakage</b> after exposure to DNA cross-linking agents (<b>DEB or mitomycin C</b>). Patients have high risks of <b>AML/MDS</b> and squamous cell carcinomas. HSCT is the only cure for the hematologic disease.</p><p><b>Diamond–Blackfan anemia</b> causes isolated red cell aplasia (often with triphalangeal thumbs) and elevated <b>erythrocyte ADA</b>; it presents in infancy.</p>`,
    app: `Pancytopenia + thumb anomalies → Fanconi (chromosome breakage). Isolated anemia in infancy + thumb anomalies → Diamond–Blackfan (eADA).`,
    hy: [
      `Fanconi anemia usually presents at 5–10 years.`,
      `Avoid unnecessary radiation and alkylating agents (hypersensitivity).`,
      `Thrombocytopenia–absent radius (TAR): thumbs present, platelets low, normal marrow cellularity otherwise.`
    ],
    obj: `Fanconi anemia (marrow failure + thumb/radial anomalies) is confirmed by chromosome breakage testing.`,
    ref: `Nelson 21e, Part XX — Inherited Marrow Failure Syndromes; Ghai Essential Pediatrics, Ch 12`
  },
  {
    exam: 'PG', topic: 'Von Willebrand disease',
    stem: `<p>A 13-year-old girl has heavy menstrual bleeding since menarche, recurrent nosebleeds and prolonged bleeding after a tooth extraction. Her mother has a similar history. Platelet count is normal. What is the most common inherited bleeding disorder that explains this?</p>`,
    opts: [`Hemophilia A`, `Glanzmann thrombasthenia`, `Von Willebrand disease`, `Factor XIII deficiency`],
    ans: 2,
    exp: `<p><b>Von Willebrand disease</b> is the <b>most common inherited bleeding disorder</b> (type 1, autosomal dominant, is most common). vWF mediates platelet adhesion and carries factor VIII, so patients have <b>mucocutaneous bleeding</b> (epistaxis, menorrhagia, gum and post-dental bleeding). Tests: low vWF antigen and ristocetin cofactor activity, low factor VIII, normal platelet count; aPTT may be normal or prolonged. Type 1 responds to <b>desmopressin (DDAVP)</b>; tranexamic acid helps mucosal bleeding; vWF-containing concentrates for severe types.</p>`,
    app: `Mucocutaneous bleeding in a female with a family history → vWD.`,
    hy: [
      `Blood group O individuals have lower vWF levels.`,
      `Glanzmann: GP IIb/IIIa defect, no aggregation with any agonist except ristocetin.`,
      `Bernard–Soulier: GP Ib defect, giant platelets, no ristocetin aggregation.`
    ],
    obj: `Von Willebrand disease is the most common inherited bleeding disorder and causes mucocutaneous bleeding.`,
    ref: `Ghai Essential Pediatrics, Ch 12; Nelson 21e, Part XX — Von Willebrand Disease; ASH/ISTH/NHF/WFH 2021 vWD guidelines`
  },
  {
    exam: 'USMLE', topic: 'Lead poisoning',
    stem: `<p>A 2-year-old girl living in an old house with peeling paint is found on screening to have a venous blood lead level of 52 µg/dL. She is asymptomatic, with a normal neurological examination. Hemoglobin is 10.2 g/dL with basophilic stippling.</p><p>In addition to removing the lead source, what is the most appropriate treatment?</p>`,
    opts: [`No treatment; repeat the level in 3 months`, `Oral succimer (DMSA)`, `IM dimercaprol plus IV CaNa₂EDTA in the ICU`, `Oral penicillamine as first line`, `Whole-bowel irrigation only`],
    ans: 1,
    exp: `<p>Chelation is indicated for a blood lead level <b>≥ 45 µg/dL</b>. For asymptomatic children with <b>45–69 µg/dL</b>, use <b>oral succimer (DMSA)</b> after ensuring the environment is lead-free. For <b>≥ 70 µg/dL or lead encephalopathy</b>, hospitalize and give <b>dimercaprol (BAL) followed by CaNa₂EDTA</b>. Levels below 45 µg/dL are managed with environmental investigation, nutritional optimization (iron, calcium) and follow-up. The CDC blood lead <b>reference value is 3.5 µg/dL</b> (2021).</p>`,
    app: `Treat by the level: &lt; 45 → environment; 45–69 → succimer; ≥ 70 or encephalopathy → BAL + EDTA.`,
    hy: [
      `Lead inhibits ferrochelatase and ALA dehydratase → microcytic anemia, basophilic stippling, raised zinc protoporphyrin.`,
      `"Lead lines" at the metaphyses on radiographs.`,
      `No safe level of lead — even low levels lower IQ.`
    ],
    obj: `Asymptomatic children with blood lead 45–69 µg/dL are chelated with oral succimer.`,
    ref: `CDC Childhood Lead Poisoning Prevention guidance (reference value 3.5 µg/dL, 2021); Nelson 21e, Part XXXIII — Lead Poisoning`
  }
]);
