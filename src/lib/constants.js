export const CHAPTER_GROUPS = {  // { CourseCode: { GroupName: { Textbook: [ Chapter1, Chapter2, ... ] }}}
  BSCN9300: {
    "Final Exam": {
      "Pharmacology for Canadian Health Care Practice": [ "3 - Legal & Ethical Considerations", "26 - Diuretic Drugs", "27 - Antidysrhythmic Drugs", "28 - Coagulation Modifier Drugs", "33 - Antidiabetic Drugs", "39 - Acid-Controlling Drugs", "43 - Antibiotics Part 1: Sulfonamides, Penicillins, Cephalosporins, Macrolides, & Tetracyclines", "49 - Anti-Inflammatory & Antigout Drugs" ]
    }
  },
  BSCN9310: {
    "Unit Test #2": {
      "Understanding Pathophysiology": [ "19 - Alterations of Hormonal Regulation", "21 - Alterations of Hematological Function", "27 - Alterations of Pulmonary Function", "28 - Developmental Alterations of Pulmonary Function" ],
      "Presentations": [ "Amyotrophic Lateral Sclerosis (ALS)", "Cerebrovascular Disease", "COPD (Chronic Obstructive Pulmonary Disorder)", "Diabetic Ketoacidosis", "Heart Failure", "Leukemia", "Lymphoma", "Multiple Sclerosis (MS)" ]
    } 
  },
  BSCN9320: {
    "Final Exam (2nd Half Only)": {
      "Physical Examination & Health Assessment": [ "6 - Mental Health Assessment", "12 - Nutritional Assessment & Nursing Practice", "14 - Head, Face, & Neck, Including Regional Lymphatic System", "15 - Eyes", "16 - Ears", "17 - Nose, Mouth, & Throat", "22 - The Abdomen", "24 - Musculo-Skeletal System", "25 - Neurological System", "26 - Male Genitourinary System", "27 - Female Genitourinary System", "28 - The Complete Health Assessment: Putting It All Together", "29 - Bedside Assessment & Reporting", "30 - Pregnancy", "31 - Assessment of the Older Adult" ]
    },
    "Final Exam (Cumulative)": {
      "Physical Examination & Health Assessment": [ "1 - Critical Thinking & Evidence-Informed Assessment", "2 - Health Promotion in the Context of Health Assessment", "3 - A Relational Approach to Cultural & Social Considerations in Health Assessment", "4 - The Interview", "5 - The Complete Health History", "6 - Mental Health Assessment", "9 - Assessment Techniques & the Clinical Setting", "10 - General Survey, Measurement, & Vital Signs", "11 - Pain Assessment", "12 - Nutritional Assessment & Nursing Practice", "13 - Skin, Hair, & Nails", "14 - Head, Face, & Neck, Including Regional Lymphatic System", "15 - Eyes", "16 - Ears", "17 - Nose, Mouth, & Throat", "18 - Breasts & Regional Lymphatic System", "19 - Thorax & Lungs", "20 - Heart & Neck Vessels", "21 - Peripheral Vascular System & Lymphatic System", "22 - The Abdomen", "24 - Musculo-Skeletal System", "25 - Neurological System", "26 - Male Genitourinary System", "27 - Female Genitourinary System", "28 - The Complete Health Assessment: Putting It All Together", "29 - Bedside Assessment & Reporting", "30 - Pregnancy", "31 - Assessment of the Older Adult" ]
    }
  },
  BSCN9330: {
    "Final Exam": {
      "Canadian Clinical Nursing Skills and Techniques": [ "20 - Safe Medication Preparation", "21 - Nonparenteral Medications", "22 - Parenteral Medications", "29 - Vascular Access & Infusion Therapy", "30 - Blood Therapy" ]
    }
  },
  BSCN9370: {
    "Final Exam": { 
      "Medical-Surgical Nursing in Canada": [ "27 - Nursing Management: Burns", "30 - Nursing Management: Lower Respiratory Conditions", "31 - Nursing Management: Obstructive Pulmonary Diseases", "35 - Nursing Management: Hypertension", "36 - Nursing Management: Coronary Artery Disease & Acute Coronary Syndrome", "37 - Nursing Management: Heart Failure", "44 - Nursing Management: Upper Gastrointestinal Conditions", "45 - Nursing Management: Lower Gastrointestinal Conditions", "46 - Nursing Management: Liver, Pancreas, & Biliary Tract Conditions", "48 - Nursing Management: Renal & Urological Conditions", "49 - Nursing Management: Acute Kidney Injury & Chronic Kidney Disease" ],
      "Presentations": [ "Tuberculosis", "COPD", "Asthma", "Cystic Fibrosis", "Pancreatitis", "Ulcerative Colitis","Cholecystitis", "Hiatal Hernia", "Acute Pyelonephritis", "Interstitial Cystitis", "Urethral Diverticula" ]
    } 
  }
}

// This should be complete for all courses (Finals Fall 2026)
export const STORAGE_KEY = "SM_Blacklist";