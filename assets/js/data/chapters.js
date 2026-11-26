/*
 * Chapter map — follows the 24-chapter structure of the PG review
 * (General Pediatrics / Neonatology / Systemic Pediatrics) with the
 * review's yield rating (stars). Cross-references point to the matching
 * chapters of Ghai Essential Pediatrics (8th ed.) and the sections of
 * Nelson Textbook of Pediatrics (21st ed.).
 */
(function () {
  'use strict';
  PMM.sections = [
    { id: 'gen', title: 'General Pediatrics' },
    { id: 'neo', title: 'Neonatology' },
    { id: 'sys', title: 'Systemic Pediatrics' }
  ];

  PMM.chapters = [
    { id: 1,  section: 'gen', stars: 5, title: 'Normal and Abnormal Growth',            ghai: 'Ch 2 Normal Growth and its Disorders', nelson: 'Part II Growth, Development & Behavior' },
    { id: 2,  section: 'gen', stars: 5, title: 'Development',                            ghai: 'Ch 3 Development', nelson: 'Part II Growth, Development & Behavior' },
    { id: 3,  section: 'gen', stars: 5, title: 'Nutrition and Malnutrition',             ghai: 'Ch 6 Nutrition; Ch 7 Micronutrients', nelson: 'Part V Nutrition' },
    { id: 4,  section: 'gen', stars: 3, title: 'Fluid and Electrolyte Disturbances',     ghai: 'Ch 5 Fluid and Electrolyte Disturbances', nelson: 'Part VI Fluid and Electrolyte Disorders' },
    { id: 5,  section: 'gen', stars: 4, title: 'Genetics and Genetic Disorders',         ghai: 'Ch 22 Genetic Disorders', nelson: 'Part IX Human Genetics' },
    { id: 6,  section: 'gen', stars: 5, title: 'Inborn Errors of Metabolism',            ghai: 'Ch 23 Inborn Errors of Metabolism', nelson: 'Part X Metabolic Disorders' },
    { id: 7,  section: 'gen', stars: 4, title: 'Diseases of Immune System',              ghai: 'Ch 9 Immunodeficiency; Ch 21 Rheumatological Disorders', nelson: 'Parts XIII–XV Immunology, Allergy, Rheumatic Diseases' },
    { id: 8,  section: 'gen', stars: 5, title: 'Infectious Diseases',                    ghai: 'Ch 10 Infections and Infestations', nelson: 'Part XVI Infectious Diseases' },
    { id: 9,  section: 'gen', stars: 5, title: 'Immunization',                           ghai: 'Ch 9 Immunization', nelson: 'Part XVI Infectious Diseases — Immunization Practices' },
    { id: 10, section: 'gen', stars: 3, title: 'Pediatric Basic & Advanced Life Support', ghai: 'Ch 27 Pediatric Critical Care', nelson: 'Part VIII Emergency Medicine and Critical Care' },
    { id: 11, section: 'neo', stars: 5, title: 'Normal Neonate and Neonatal Resuscitation', ghai: 'Ch 8 Newborn Infants', nelson: 'Part XI The Fetus and the Neonatal Infant' },
    { id: 12, section: 'neo', stars: 5, title: 'Diseases of Newborn',                    ghai: 'Ch 8 Newborn Infants', nelson: 'Part XI The Fetus and the Neonatal Infant' },
    { id: 13, section: 'sys', stars: 4, title: 'Pediatric Cardiology',                   ghai: 'Ch 15 Disorders of Cardiovascular System', nelson: 'Part XIX The Cardiovascular System' },
    { id: 14, section: 'sys', stars: 3, title: 'Pediatric Hematology',                   ghai: 'Ch 12 Hematological Disorders', nelson: 'Part XX Diseases of the Blood' },
    { id: 15, section: 'sys', stars: 3, title: 'Tumors of Infancy and Childhood',        ghai: 'Ch 20 Childhood Malignancies', nelson: 'Part XXI Cancer and Benign Tumors' },
    { id: 16, section: 'sys', stars: 4, title: 'Pediatric Gastroenterology',             ghai: 'Ch 11 Diseases of Gastrointestinal System', nelson: 'Part XVII The Digestive System' },
    { id: 17, section: 'sys', stars: 3, title: 'Pediatric Hepatology',                   ghai: 'Ch 11 Diseases of GI System and Liver', nelson: 'Part XVII — Liver and Biliary System' },
    { id: 18, section: 'sys', stars: 5, title: 'Pediatric Respiratory Disorders',        ghai: 'Ch 14 Disorders of Respiratory System', nelson: 'Part XVIII The Respiratory System' },
    { id: 19, section: 'sys', stars: 5, title: 'Disorders of Kidney and Urinary Tract',  ghai: 'Ch 16 Disorders of Kidney and Urinary Tract', nelson: 'Parts XXII–XXIII Nephrology & Urologic Disorders' },
    { id: 20, section: 'sys', stars: 4, title: 'Pediatric Endocrinology',                ghai: 'Ch 17 Endocrine and Metabolic Disorders', nelson: 'Part XXV The Endocrine System' },
    { id: 21, section: 'sys', stars: 5, title: 'Pediatric Neurology',                    ghai: 'Ch 18 Central Nervous System; Ch 19 Neuromuscular', nelson: 'Parts XXVI–XXVII Nervous System & Neuromuscular' },
    { id: 22, section: 'sys', stars: 4, title: 'Behavioral Disorders in Children',       ghai: 'Ch 3 Development (behavior)', nelson: 'Part III Behavioral and Psychiatric Disorders' },
    { id: 23, section: 'sys', stars: 4, title: 'Musculoskeletal System',                 ghai: 'Ch 21 Rheumatological; Ch 19 Neuromuscular', nelson: 'Part XXXI Bone and Joint Disorders' },
    { id: 24, section: 'sys', stars: 3, title: 'Pediatric Surgical Disorders',           ghai: 'Ch 11 GI System (surgical conditions)', nelson: 'Part XVII Digestive System — congenital anomalies' }
  ];
})();
