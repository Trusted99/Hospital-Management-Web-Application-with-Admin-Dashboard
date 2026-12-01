/**
 * Trusted Cares Hospital — Patient Symptom Picker Data
 * ---------------------------------------------------------------
 * Plain-language symptoms mapped to ICD-10 codes, mostly from
 * Chapter XVIII (R00–R99: "Symptoms, signs and abnormal clinical
 * and laboratory findings, not elsewhere classified"), plus a few
 * symptom-level codes from other chapters (eye, ear, joints, etc.).
 *
 * - label:  what the patient sees (plain words)
 * - term:   official ICD-10 description (shown small, sent to doctor)
 * - code:   ICD-10 code
 * - tags:   extra words patients might type when searching
 * - redFlag: true → shows the "may be urgent, call A&E" notice
 *
 * Have your health information / coding officer confirm codes
 * against the ICD-10 edition the hospital uses for NHIS claims.
 * Loaded as a plain script BEFORE script.js.
 */
window.SYMPTOM_CATEGORIES = [
  { id: 'general', name: 'General & Whole Body' },
  { id: 'head', name: 'Head, Brain & Mood' },
  { id: 'chest', name: 'Heart, Chest & Breathing' },
  { id: 'digestive', name: 'Stomach & Digestion' },
  { id: 'urinary', name: 'Urine & Women’s Health' },
  { id: 'skin', name: 'Skin' },
  { id: 'muscle', name: 'Muscles, Joints & Movement' },
  { id: 'eent', name: 'Eyes, Ears, Nose, Throat & Teeth' }
];

window.SYMPTOMS_DATA = [
  /* ---------- General & Whole Body ---------- */
  { code: 'R50.9', label: 'Fever / high temperature', term: 'Fever, unspecified', category: 'general', tags: 'hot body temperature chills malaria' },
  { code: 'R53', label: 'Tiredness or weakness', term: 'Malaise and fatigue', category: 'general', tags: 'fatigue weak tired no energy' },
  { code: 'R52.9', label: 'General body pain', term: 'Pain, unspecified', category: 'general', tags: 'body aches pains all over' },
  { code: 'R55', label: 'Fainting or passing out', term: 'Syncope and collapse', category: 'general', tags: 'faint collapse blackout', redFlag: true },
  { code: 'R61.9', label: 'Heavy or night sweating', term: 'Hyperhidrosis, unspecified', category: 'general', tags: 'sweat night sweats' },
  { code: 'R63.0', label: 'Loss of appetite', term: 'Anorexia', category: 'general', tags: 'not eating no appetite' },
  { code: 'R63.4', label: 'Losing weight without trying', term: 'Abnormal weight loss', category: 'general', tags: 'weight loss thin' },
  { code: 'R63.5', label: 'Unexplained weight gain', term: 'Abnormal weight gain', category: 'general', tags: 'weight gain' },
  { code: 'R63.1', label: 'Always very thirsty', term: 'Polydipsia', category: 'general', tags: 'thirst drinking a lot diabetes' },
  { code: 'R59.0', label: 'Swollen glands (neck, armpit, groin)', term: 'Localized enlarged lymph nodes', category: 'general', tags: 'lymph nodes lumps glands' },
  { code: 'R60.0', label: 'Swollen feet, ankles or legs', term: 'Localized oedema', category: 'general', tags: 'swelling edema oedema legs feet' },

  /* ---------- Head, Brain & Mood ---------- */
  { code: 'R51', label: 'Headache', term: 'Headache', category: 'head', tags: 'head pain migraine' },
  { code: 'R42', label: 'Dizziness or feeling light-headed', term: 'Dizziness and giddiness', category: 'head', tags: 'dizzy spinning vertigo giddy' },
  { code: 'R56.8', label: 'Seizures or fits', term: 'Other and unspecified convulsions', category: 'head', tags: 'convulsion fit epilepsy shaking', redFlag: true },
  { code: 'R41.0', label: 'Confusion', term: 'Disorientation, unspecified', category: 'head', tags: 'confused disoriented' },
  { code: 'R41.3', label: 'Memory problems', term: 'Other amnesia', category: 'head', tags: 'forgetful memory loss' },
  { code: 'R20.2', label: 'Tingling or pins and needles', term: 'Paraesthesia of skin', category: 'head', tags: 'tingling pins needles' },
  { code: 'R20.0', label: 'Numbness', term: 'Anaesthesia of skin', category: 'head', tags: 'numb no feeling' },
  { code: 'R47.0', label: 'Difficulty speaking', term: 'Dysphasia and aphasia', category: 'head', tags: 'speech slurred words stroke', redFlag: true },
  { code: 'R40.0', label: 'Very sleepy or drowsy', term: 'Somnolence', category: 'head', tags: 'drowsy sleepy' },
  { code: 'G47.0', label: 'Difficulty sleeping', term: 'Disorders of initiating and maintaining sleep [insomnias]', category: 'head', tags: 'insomnia cannot sleep' },
  { code: 'R45.0', label: 'Feeling nervous or anxious', term: 'Nervousness', category: 'head', tags: 'anxiety anxious worried stress' },
  { code: 'R45.1', label: 'Restlessness or agitation', term: 'Restlessness and agitation', category: 'head', tags: 'restless agitated' },
  { code: 'R45.4', label: 'Irritability or anger', term: 'Irritability and anger', category: 'head', tags: 'irritable angry mood' },

  /* ---------- Heart, Chest & Breathing ---------- */
  { code: 'R07.4', label: 'Chest pain', term: 'Chest pain, unspecified', category: 'chest', tags: 'chest tightness heart pain', redFlag: true },
  { code: 'R06.0', label: 'Shortness of breath', term: 'Dyspnoea', category: 'chest', tags: 'breathless breathing difficulty', redFlag: true },
  { code: 'R05', label: 'Cough', term: 'Cough', category: 'chest', tags: 'coughing' },
  { code: 'R04.2', label: 'Coughing up blood', term: 'Haemoptysis', category: 'chest', tags: 'blood cough', redFlag: true },
  { code: 'R06.2', label: 'Wheezing', term: 'Wheezing', category: 'chest', tags: 'wheeze whistling asthma' },
  { code: 'R00.2', label: 'Palpitations (pounding heartbeat)', term: 'Palpitations', category: 'chest', tags: 'heart racing pounding' },
  { code: 'R00.0', label: 'Fast heartbeat', term: 'Tachycardia, unspecified', category: 'chest', tags: 'heart racing fast pulse' },
  { code: 'R06.7', label: 'Frequent sneezing', term: 'Sneezing', category: 'chest', tags: 'sneeze catarrh allergy' },

  /* ---------- Stomach & Digestion ---------- */
  { code: 'R10.4', label: 'Stomach / abdominal pain', term: 'Other and unspecified abdominal pain', category: 'digestive', tags: 'stomach ache belly tummy' },
  { code: 'R11', label: 'Nausea or vomiting', term: 'Nausea and vomiting', category: 'digestive', tags: 'vomit throw up nausea sick' },
  { code: 'R19.7', label: 'Diarrhoea / running stomach', term: 'Diarrhoea, unspecified', category: 'digestive', tags: 'diarrhea loose stool running stomach' },
  { code: 'R12', label: 'Heartburn', term: 'Heartburn', category: 'digestive', tags: 'acid reflux burning chest ulcer' },
  { code: 'R14', label: 'Bloating or gas', term: 'Flatulence and related conditions', category: 'digestive', tags: 'bloated gas wind' },
  { code: 'R13', label: 'Difficulty swallowing', term: 'Dysphagia', category: 'digestive', tags: 'swallow' },
  { code: 'R17', label: 'Yellow eyes or skin', term: 'Unspecified jaundice', category: 'digestive', tags: 'jaundice yellow' },
  { code: 'R18', label: 'Swollen belly (fluid)', term: 'Ascites', category: 'digestive', tags: 'ascites swollen abdomen' },
  { code: 'R15', label: 'Unable to control bowels', term: 'Faecal incontinence', category: 'digestive', tags: 'stool leakage' },
  { code: 'R68.2', label: 'Dry mouth', term: 'Dry mouth, unspecified', category: 'digestive', tags: 'dry mouth' },

  /* ---------- Urine & Women's Health ---------- */
  { code: 'R30.0', label: 'Pain or burning when urinating', term: 'Dysuria', category: 'urinary', tags: 'urine burning pee painful UTI' },
  { code: 'R31', label: 'Blood in urine', term: 'Unspecified haematuria', category: 'urinary', tags: 'blood urine red urine' },
  { code: 'R35', label: 'Urinating very often', term: 'Polyuria', category: 'urinary', tags: 'frequent urination pee often' },
  { code: 'R33', label: 'Unable to pass urine', term: 'Retention of urine', category: 'urinary', tags: 'cannot pee retention' },
  { code: 'R32', label: 'Leaking urine', term: 'Unspecified urinary incontinence', category: 'urinary', tags: 'incontinence leakage' },
  { code: 'N94.6', label: 'Painful periods', term: 'Dysmenorrhoea, unspecified', category: 'urinary', tags: 'menstrual cramps period pain' },
  { code: 'N92.6', label: 'Irregular periods', term: 'Irregular menstruation, unspecified', category: 'urinary', tags: 'menstruation period irregular' },
  { code: 'N95.0', label: 'Bleeding after menopause', term: 'Postmenopausal bleeding', category: 'urinary', tags: 'menopause bleeding' },

  /* ---------- Skin ---------- */
  { code: 'R21', label: 'Rash', term: 'Rash and other nonspecific skin eruption', category: 'skin', tags: 'rash spots eruption' },
  { code: 'L29.9', label: 'Itching', term: 'Pruritus, unspecified', category: 'skin', tags: 'itch itchy scratch' },
  { code: 'R22', label: 'Lump or swelling under the skin', term: 'Localized swelling, mass and lump of skin and subcutaneous tissue', category: 'skin', tags: 'lump bump mass swelling' },
  { code: 'R23.1', label: 'Unusually pale skin', term: 'Pallor', category: 'skin', tags: 'pale anaemia' },

  /* ---------- Muscles, Joints & Movement ---------- */
  { code: 'M25.5', label: 'Joint pain', term: 'Pain in joint', category: 'muscle', tags: 'knee hip arthritis joint' },
  { code: 'M54.5', label: 'Lower back pain', term: 'Low back pain', category: 'muscle', tags: 'back waist pain' },
  { code: 'M54.2', label: 'Neck pain', term: 'Cervicalgia', category: 'muscle', tags: 'neck stiff' },
  { code: 'M79.1', label: 'Muscle pain', term: 'Myalgia', category: 'muscle', tags: 'muscle aches' },
  { code: 'R25.1', label: 'Shaking or trembling', term: 'Tremor, unspecified', category: 'muscle', tags: 'tremor shaking hands' },
  { code: 'R26.2', label: 'Difficulty walking', term: 'Difficulty in walking, not elsewhere classified', category: 'muscle', tags: 'walking limping' },
  { code: 'R27.0', label: 'Loss of balance or coordination', term: 'Ataxia, unspecified', category: 'muscle', tags: 'balance coordination clumsy' },

  /* ---------- Eyes, Ears, Nose, Throat & Teeth ---------- */
  { code: 'H53.8', label: 'Blurred vision', term: 'Other visual disturbances', category: 'eent', tags: 'blurry eyesight vision' },
  { code: 'H57.1', label: 'Eye pain', term: 'Ocular pain', category: 'eent', tags: 'eye pain' },
  { code: 'H92.0', label: 'Ear pain', term: 'Otalgia', category: 'eent', tags: 'earache ear' },
  { code: 'H93.1', label: 'Ringing in the ears', term: 'Tinnitus', category: 'eent', tags: 'tinnitus buzzing' },
  { code: 'H91.9', label: 'Hearing loss', term: 'Hearing loss, unspecified', category: 'eent', tags: 'deaf hearing' },
  { code: 'R07.0', label: 'Sore throat', term: 'Pain in throat', category: 'eent', tags: 'throat pain' },
  { code: 'R49.0', label: 'Hoarse voice', term: 'Dysphonia', category: 'eent', tags: 'voice hoarse' },
  { code: 'R04.0', label: 'Nosebleed', term: 'Epistaxis', category: 'eent', tags: 'nose bleeding' },
  { code: 'R09.8', label: 'Blocked or stuffy nose', term: 'Other specified symptoms and signs involving the circulatory and respiratory systems', category: 'eent', tags: 'congestion catarrh blocked nose' },
  { code: 'R43.0', label: 'Loss of smell', term: 'Anosmia', category: 'eent', tags: 'smell' },
  { code: 'K08.8', label: 'Toothache', term: 'Other specified disorders of teeth and supporting structures', category: 'eent', tags: 'tooth teeth dental' }
];
