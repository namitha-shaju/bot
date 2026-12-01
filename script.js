(() => {
  const departmentData = [
  {
    "name": "Cardiology",
    "slug": "cardiology",
    "description": "Heart and cardiovascular care.",
    "image": "departments/cardiology.jpg",
    "services": [
      "Heart health assessment",
      "ECG and cardiac evaluation",
      "Blood pressure management",
      "Preventive cardiology"
    ],
    "doctors": [
      {
        "name": "Dr. Aarav Menon",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Cardiology Specialist",
        "experience": 8,
        "bio": "Provides patient-focused cardiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-01.svg"
      },
      {
        "name": "Dr. Divya Varma",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Cardiology Consultant",
        "experience": 18,
        "bio": "Provides patient-focused cardiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-02.svg"
      },
      {
        "name": "Dr. Ishaan Joshi",
        "qualification": "MBBS, DM",
        "speciality": "Associate Cardiology Specialist",
        "experience": 14,
        "bio": "Provides patient-focused cardiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-03.svg"
      }
    ]
  },
  {
    "name": "Orthopedics",
    "slug": "orthopedics",
    "description": "Bone, joint and mobility care.",
    "image": "departments/orthopedics.jpg",
    "services": [
      "Joint pain assessment",
      "Fracture care",
      "Sports injury evaluation",
      "Spine and back care"
    ],
    "doctors": [
      {
        "name": "Dr. Lakshmi Bose",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Orthopedics Specialist",
        "experience": 13,
        "bio": "Provides patient-focused orthopedics care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-04.svg"
      },
      {
        "name": "Dr. Aarav George",
        "qualification": "MBBS, MS",
        "speciality": "Senior Orthopedics Consultant",
        "experience": 16,
        "bio": "Provides patient-focused orthopedics care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-05.svg"
      },
      {
        "name": "Dr. Divya Sharma",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Orthopedics Specialist",
        "experience": 6,
        "bio": "Provides patient-focused orthopedics care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-06.svg"
      }
    ]
  },
  {
    "name": "Neurology",
    "slug": "neurology",
    "description": "Brain and nervous system care.",
    "image": "departments/neurology.jpg",
    "services": [
      "Headache assessment",
      "Seizure evaluation",
      "Stroke assessment",
      "Nerve and muscle disorders"
    ],
    "doctors": [
      {
        "name": "Dr. Rahul Reddy",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Neurology Specialist",
        "experience": 7,
        "bio": "Provides patient-focused neurology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-07.svg"
      },
      {
        "name": "Dr. Lakshmi Chatterjee",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Neurology Consultant",
        "experience": 11,
        "bio": "Provides patient-focused neurology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-08.svg"
      },
      {
        "name": "Dr. Aarav Bhat",
        "qualification": "MBBS, DM",
        "speciality": "Associate Neurology Specialist",
        "experience": 10,
        "bio": "Provides patient-focused neurology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-09.svg"
      }
    ]
  },
  {
    "name": "Pediatrics",
    "slug": "pediatrics",
    "description": "Healthcare for infants, children and adolescents.",
    "image": "departments/pediatrics.jpg",
    "services": [
      "Well-child visits",
      "Vaccination guidance",
      "Growth and development",
      "Childhood illness care"
    ],
    "doctors": [
      {
        "name": "Dr. Aishwarya Rao",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Pediatrics Specialist",
        "experience": 9,
        "bio": "Provides patient-focused pediatrics care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-10.svg"
      },
      {
        "name": "Dr. Rahul Kapoor",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Pediatrics Consultant",
        "experience": 15,
        "bio": "Provides patient-focused pediatrics care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-11.svg"
      },
      {
        "name": "Dr. Lakshmi Patel",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Pediatrics Specialist",
        "experience": 12,
        "bio": "Provides patient-focused pediatrics care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-12.svg"
      }
    ]
  },
  {
    "name": "General Medicine",
    "slug": "general-medicine",
    "description": "Comprehensive adult health consultations.",
    "image": "departments/general-medicine.jpg",
    "services": [
      "General consultations",
      "Diabetes and thyroid review",
      "Fever assessment",
      "Preventive health checks"
    ],
    "doctors": [
      {
        "name": "Dr. Manav Mathew",
        "qualification": "MBBS, MD",
        "speciality": "Consultant General Medicine Specialist",
        "experience": 8,
        "bio": "Provides patient-focused general medicine care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-13.svg"
      },
      {
        "name": "Dr. Aishwarya Iyer",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior General Medicine Consultant",
        "experience": 18,
        "bio": "Provides patient-focused general medicine care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-14.svg"
      },
      {
        "name": "Dr. Rahul Thomas",
        "qualification": "MBBS, DNB",
        "speciality": "Associate General Medicine Specialist",
        "experience": 14,
        "bio": "Provides patient-focused general medicine care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-15.svg"
      }
    ]
  },
  {
    "name": "Ophthalmology",
    "slug": "ophthalmology",
    "description": "Eye health and vision care.",
    "image": "departments/ophthalmology.jpg",
    "services": [
      "Vision testing",
      "Eye infection care",
      "Cataract evaluation",
      "Glaucoma screening"
    ],
    "doctors": [
      {
        "name": "Dr. Ira Kulkarni",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Ophthalmology Specialist",
        "experience": 13,
        "bio": "Provides patient-focused ophthalmology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-16.svg"
      },
      {
        "name": "Dr. Manav Suresh",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Ophthalmology Consultant",
        "experience": 16,
        "bio": "Provides patient-focused ophthalmology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-17.svg"
      },
      {
        "name": "Dr. Aishwarya Nair",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Ophthalmology Specialist",
        "experience": 6,
        "bio": "Provides patient-focused ophthalmology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-18.svg"
      }
    ]
  },
  {
    "name": "Dentistry",
    "slug": "dentistry",
    "description": "Oral health, teeth and gum care.",
    "image": "departments/dentistry.jpg",
    "services": [
      "Dental check-ups",
      "Tooth restoration",
      "Gum care",
      "Oral hygiene guidance"
    ],
    "doctors": [
      {
        "name": "Dr. Vivek Varma",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Dentistry Specialist",
        "experience": 7,
        "bio": "Provides patient-focused dentistry care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-19.svg"
      },
      {
        "name": "Dr. Ira Joshi",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Dentistry Consultant",
        "experience": 11,
        "bio": "Provides patient-focused dentistry care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-20.svg"
      },
      {
        "name": "Dr. Manav Mishra",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Dentistry Specialist",
        "experience": 10,
        "bio": "Provides patient-focused dentistry care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-21.svg"
      }
    ]
  },
  {
    "name": "Dermatology",
    "slug": "dermatology",
    "description": "Skin, hair and nail care.",
    "image": "departments/dermatology.jpg",
    "services": [
      "Skin condition assessment",
      "Acne care",
      "Hair and scalp concerns",
      "Rash evaluation"
    ],
    "doctors": [
      {
        "name": "Dr. Ananya George",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Dermatology Specialist",
        "experience": 9,
        "bio": "Provides patient-focused dermatology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-22.svg"
      },
      {
        "name": "Dr. Vivek Sharma",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Dermatology Consultant",
        "experience": 15,
        "bio": "Provides patient-focused dermatology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-23.svg"
      },
      {
        "name": "Dr. Ira Das",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Dermatology Specialist",
        "experience": 12,
        "bio": "Provides patient-focused dermatology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-24.svg"
      }
    ]
  },
  {
    "name": "Gastroenterology",
    "slug": "gastroenterology",
    "description": "Digestive system and liver care.",
    "image": "departments/gastroenterology.jpg",
    "services": [
      "Digestive health review",
      "Endoscopy consultation",
      "Liver health assessment",
      "Reflux management"
    ],
    "doctors": [
      {
        "name": "Dr. Siddharth Chatterjee",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Gastroenterology Specialist",
        "experience": 8,
        "bio": "Provides patient-focused gastroenterology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-25.svg"
      },
      {
        "name": "Dr. Ananya Bhat",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Gastroenterology Consultant",
        "experience": 18,
        "bio": "Provides patient-focused gastroenterology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-26.svg"
      },
      {
        "name": "Dr. Vivek Pillai",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Gastroenterology Specialist",
        "experience": 14,
        "bio": "Provides patient-focused gastroenterology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-27.svg"
      }
    ]
  },
  {
    "name": "Nephrology",
    "slug": "nephrology",
    "description": "Kidney health and renal care.",
    "image": "departments/nephrology.jpg",
    "services": [
      "Kidney function review",
      "Renal health assessment",
      "Dialysis consultation",
      "Blood pressure and kidney care"
    ],
    "doctors": [
      {
        "name": "Dr. Priya Kapoor",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Nephrology Specialist",
        "experience": 13,
        "bio": "Provides patient-focused nephrology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-28.svg"
      },
      {
        "name": "Dr. Siddharth Patel",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Nephrology Consultant",
        "experience": 16,
        "bio": "Provides patient-focused nephrology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-29.svg"
      },
      {
        "name": "Dr. Ananya Kumar",
        "qualification": "MBBS, DM",
        "speciality": "Associate Nephrology Specialist",
        "experience": 6,
        "bio": "Provides patient-focused nephrology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-30.svg"
      }
    ]
  },
  {
    "name": "Urology",
    "slug": "urology",
    "description": "Urinary tract and male reproductive care.",
    "image": "departments/urology.jpg",
    "services": [
      "Urinary health assessment",
      "Stone disease consultation",
      "Prostate health",
      "Bladder care"
    ],
    "doctors": [
      {
        "name": "Dr. Aditya Iyer",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Urology Specialist",
        "experience": 7,
        "bio": "Provides patient-focused urology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-31.svg"
      },
      {
        "name": "Dr. Priya Thomas",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Urology Consultant",
        "experience": 11,
        "bio": "Provides patient-focused urology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-32.svg"
      },
      {
        "name": "Dr. Siddharth Joseph",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Urology Specialist",
        "experience": 10,
        "bio": "Provides patient-focused urology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-33.svg"
      }
    ]
  },
  {
    "name": "Pulmonology",
    "slug": "pulmonology",
    "description": "Lung and respiratory health.",
    "image": "departments/pulmonology.jpg",
    "services": [
      "Asthma assessment",
      "COPD care",
      "Respiratory testing",
      "Sleep-related breathing review"
    ],
    "doctors": [
      {
        "name": "Dr. Pooja Suresh",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Pulmonology Specialist",
        "experience": 9,
        "bio": "Provides patient-focused pulmonology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-34.svg"
      },
      {
        "name": "Dr. Aditya Nair",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Pulmonology Consultant",
        "experience": 15,
        "bio": "Provides patient-focused pulmonology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-35.svg"
      },
      {
        "name": "Dr. Priya Krishnan",
        "qualification": "MBBS, DM",
        "speciality": "Associate Pulmonology Specialist",
        "experience": 12,
        "bio": "Provides patient-focused pulmonology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-36.svg"
      }
    ]
  },
  {
    "name": "ENT",
    "slug": "ent",
    "description": "Ear, nose and throat care.",
    "image": "departments/ent.jpg",
    "services": [
      "Hearing assessment",
      "Sinus care",
      "Throat disorders",
      "Ear infection evaluation"
    ],
    "doctors": [
      {
        "name": "Dr. Ishaan Joshi",
        "qualification": "MBBS, MD",
        "speciality": "Consultant ENT Specialist",
        "experience": 8,
        "bio": "Provides patient-focused ent care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-37.svg"
      },
      {
        "name": "Dr. Pooja Mishra",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior ENT Consultant",
        "experience": 18,
        "bio": "Provides patient-focused ent care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-38.svg"
      },
      {
        "name": "Dr. Aditya Menon",
        "qualification": "MBBS, DNB",
        "speciality": "Associate ENT Specialist",
        "experience": 14,
        "bio": "Provides patient-focused ent care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-39.svg"
      }
    ]
  },
  {
    "name": "Gynecology",
    "slug": "gynecology",
    "description": "Women’s reproductive and hormonal health.",
    "image": "departments/gynecology.jpg",
    "services": [
      "Reproductive health consultation",
      "Menstrual health",
      "Pregnancy-related consultation",
      "Menopause care"
    ],
    "doctors": [
      {
        "name": "Dr. Divya Sharma",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Gynecology Specialist",
        "experience": 13,
        "bio": "Provides patient-focused gynecology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-40.svg"
      },
      {
        "name": "Dr. Ishaan Das",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Gynecology Consultant",
        "experience": 16,
        "bio": "Provides patient-focused gynecology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-41.svg"
      },
      {
        "name": "Dr. Pooja Bose",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Gynecology Specialist",
        "experience": 6,
        "bio": "Provides patient-focused gynecology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-42.svg"
      }
    ]
  },
  {
    "name": "Oncology",
    "slug": "oncology",
    "description": "Cancer diagnosis and treatment support.",
    "image": "departments/oncology.jpg",
    "services": [
      "Cancer screening guidance",
      "Treatment coordination",
      "Supportive care",
      "Follow-up consultations"
    ],
    "doctors": [
      {
        "name": "Dr. Aarav Bhat",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Oncology Specialist",
        "experience": 7,
        "bio": "Provides patient-focused oncology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-43.svg"
      },
      {
        "name": "Dr. Divya Pillai",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Oncology Consultant",
        "experience": 11,
        "bio": "Provides patient-focused oncology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-44.svg"
      },
      {
        "name": "Dr. Ishaan Reddy",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Oncology Specialist",
        "experience": 10,
        "bio": "Provides patient-focused oncology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-45.svg"
      }
    ]
  },
  {
    "name": "Psychiatry",
    "slug": "psychiatry",
    "description": "Mental and behavioural healthcare.",
    "image": "departments/psychiatry.jpg",
    "services": [
      "Mental health assessment",
      "Stress management",
      "Mood disorder care",
      "Psychological support"
    ],
    "doctors": [
      {
        "name": "Dr. Lakshmi Patel",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Psychiatry Specialist",
        "experience": 9,
        "bio": "Provides patient-focused psychiatry care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-46.svg"
      },
      {
        "name": "Dr. Aarav Kumar",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Psychiatry Consultant",
        "experience": 15,
        "bio": "Provides patient-focused psychiatry care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-47.svg"
      },
      {
        "name": "Dr. Divya Rao",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Psychiatry Specialist",
        "experience": 12,
        "bio": "Provides patient-focused psychiatry care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-48.svg"
      }
    ]
  },
  {
    "name": "Endocrinology",
    "slug": "endocrinology",
    "description": "Hormone and metabolic health.",
    "image": "departments/endocrinology.jpg",
    "services": [
      "Diabetes care",
      "Thyroid assessment",
      "Hormone disorders",
      "Metabolic health"
    ],
    "doctors": [
      {
        "name": "Dr. Rahul Thomas",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Endocrinology Specialist",
        "experience": 8,
        "bio": "Provides patient-focused endocrinology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-49.svg"
      },
      {
        "name": "Dr. Lakshmi Joseph",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Endocrinology Consultant",
        "experience": 18,
        "bio": "Provides patient-focused endocrinology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-50.svg"
      },
      {
        "name": "Dr. Aarav Mathew",
        "qualification": "MBBS, DM",
        "speciality": "Associate Endocrinology Specialist",
        "experience": 14,
        "bio": "Provides patient-focused endocrinology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-51.svg"
      }
    ]
  },
  {
    "name": "Rheumatology",
    "slug": "rheumatology",
    "description": "Joint, muscle and autoimmune conditions.",
    "image": "departments/rheumatology.jpg",
    "services": [
      "Joint pain assessment",
      "Autoimmune condition care",
      "Arthritis management",
      "Mobility support"
    ],
    "doctors": [
      {
        "name": "Dr. Aishwarya Nair",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Rheumatology Specialist",
        "experience": 13,
        "bio": "Provides patient-focused rheumatology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-52.svg"
      },
      {
        "name": "Dr. Rahul Krishnan",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Rheumatology Consultant",
        "experience": 16,
        "bio": "Provides patient-focused rheumatology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-53.svg"
      },
      {
        "name": "Dr. Lakshmi Kulkarni",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Rheumatology Specialist",
        "experience": 6,
        "bio": "Provides patient-focused rheumatology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-54.svg"
      }
    ]
  },
  {
    "name": "Hematology",
    "slug": "hematology",
    "description": "Blood disorders and blood health.",
    "image": "departments/hematology.jpg",
    "services": [
      "Anaemia assessment",
      "Blood count review",
      "Clotting disorder care",
      "Blood disorder consultation"
    ],
    "doctors": [
      {
        "name": "Dr. Manav Mishra",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Hematology Specialist",
        "experience": 7,
        "bio": "Provides patient-focused hematology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-55.svg"
      },
      {
        "name": "Dr. Aishwarya Menon",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Hematology Consultant",
        "experience": 11,
        "bio": "Provides patient-focused hematology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-56.svg"
      },
      {
        "name": "Dr. Rahul Varma",
        "qualification": "MBBS, DM",
        "speciality": "Associate Hematology Specialist",
        "experience": 10,
        "bio": "Provides patient-focused hematology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-57.svg"
      }
    ]
  },
  {
    "name": "Neurosurgery",
    "slug": "neurosurgery",
    "description": "Brain, spine and nerve surgery.",
    "image": "departments/neurosurgery.jpg",
    "services": [
      "Brain and spine assessment",
      "Neurosurgical consultation",
      "Spine surgery evaluation",
      "Nerve compression care"
    ],
    "doctors": [
      {
        "name": "Dr. Ira Das",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Neurosurgery Specialist",
        "experience": 9,
        "bio": "Provides patient-focused neurosurgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-58.svg"
      },
      {
        "name": "Dr. Manav Bose",
        "qualification": "MBBS, MS",
        "speciality": "Senior Neurosurgery Consultant",
        "experience": 15,
        "bio": "Provides patient-focused neurosurgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-59.svg"
      },
      {
        "name": "Dr. Aishwarya George",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Neurosurgery Specialist",
        "experience": 12,
        "bio": "Provides patient-focused neurosurgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-60.svg"
      }
    ]
  },
  {
    "name": "General Surgery",
    "slug": "general-surgery",
    "description": "Surgical treatment for a wide range of conditions.",
    "image": "departments/general-surgery.jpg",
    "services": [
      "General surgical consultation",
      "Hernia assessment",
      "Gallbladder surgery evaluation",
      "Post-operative review"
    ],
    "doctors": [
      {
        "name": "Dr. Vivek Pillai",
        "qualification": "MBBS, MD",
        "speciality": "Consultant General Surgery Specialist",
        "experience": 8,
        "bio": "Provides patient-focused general surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-61.svg"
      },
      {
        "name": "Dr. Ira Reddy",
        "qualification": "MBBS, MS",
        "speciality": "Senior General Surgery Consultant",
        "experience": 18,
        "bio": "Provides patient-focused general surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-62.svg"
      },
      {
        "name": "Dr. Manav Chatterjee",
        "qualification": "MBBS, DNB",
        "speciality": "Associate General Surgery Specialist",
        "experience": 14,
        "bio": "Provides patient-focused general surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-63.svg"
      }
    ]
  },
  {
    "name": "Plastic Surgery",
    "slug": "plastic-surgery",
    "description": "Reconstructive and aesthetic surgical care.",
    "image": "departments/plastic-surgery.jpg",
    "services": [
      "Reconstructive consultation",
      "Scar care assessment",
      "Burn reconstruction",
      "Aesthetic surgery consultation"
    ],
    "doctors": [
      {
        "name": "Dr. Ananya Kumar",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Plastic Surgery Specialist",
        "experience": 13,
        "bio": "Provides patient-focused plastic surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-64.svg"
      },
      {
        "name": "Dr. Vivek Rao",
        "qualification": "MBBS, MS",
        "speciality": "Senior Plastic Surgery Consultant",
        "experience": 16,
        "bio": "Provides patient-focused plastic surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-65.svg"
      },
      {
        "name": "Dr. Ira Kapoor",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Plastic Surgery Specialist",
        "experience": 6,
        "bio": "Provides patient-focused plastic surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-66.svg"
      }
    ]
  },
  {
    "name": "Anesthesiology",
    "slug": "anesthesiology",
    "description": "Perioperative pain relief and anaesthesia care.",
    "image": "departments/anesthesiology.jpg",
    "services": [
      "Pre-anaesthesia assessment",
      "Pain management consultation",
      "Perioperative planning",
      "Recovery monitoring"
    ],
    "doctors": [
      {
        "name": "Dr. Siddharth Joseph",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Anesthesiology Specialist",
        "experience": 7,
        "bio": "Provides patient-focused anesthesiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-67.svg"
      },
      {
        "name": "Dr. Ananya Mathew",
        "qualification": "MBBS, MS",
        "speciality": "Senior Anesthesiology Consultant",
        "experience": 11,
        "bio": "Provides patient-focused anesthesiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-68.svg"
      },
      {
        "name": "Dr. Vivek Iyer",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Anesthesiology Specialist",
        "experience": 10,
        "bio": "Provides patient-focused anesthesiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-69.svg"
      }
    ]
  },
  {
    "name": "Radiology",
    "slug": "radiology",
    "description": "Medical imaging and diagnostic interpretation.",
    "image": "departments/radiology.jpg",
    "services": [
      "X-ray services",
      "Ultrasound imaging",
      "CT scan coordination",
      "MRI interpretation"
    ],
    "doctors": [
      {
        "name": "Dr. Priya Krishnan",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Radiology Specialist",
        "experience": 9,
        "bio": "Provides patient-focused radiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-70.svg"
      },
      {
        "name": "Dr. Siddharth Kulkarni",
        "qualification": "MBBS, MS",
        "speciality": "Senior Radiology Consultant",
        "experience": 15,
        "bio": "Provides patient-focused radiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-71.svg"
      },
      {
        "name": "Dr. Ananya Suresh",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Radiology Specialist",
        "experience": 12,
        "bio": "Provides patient-focused radiology care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-72.svg"
      }
    ]
  },
  {
    "name": "Physiotherapy",
    "slug": "physiotherapy",
    "description": "Movement, rehabilitation and physical recovery.",
    "image": "departments/physiotherapy.jpg",
    "services": [
      "Post-injury rehabilitation",
      "Mobility training",
      "Pain management",
      "Strength and balance support"
    ],
    "doctors": [
      {
        "name": "Dr. Aditya Menon",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Physiotherapy Specialist",
        "experience": 8,
        "bio": "Provides patient-focused physiotherapy care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-73.svg"
      },
      {
        "name": "Dr. Priya Varma",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Physiotherapy Consultant",
        "experience": 18,
        "bio": "Provides patient-focused physiotherapy care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-74.svg"
      },
      {
        "name": "Dr. Siddharth Joshi",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Physiotherapy Specialist",
        "experience": 14,
        "bio": "Provides patient-focused physiotherapy care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-75.svg"
      }
    ]
  },
  {
    "name": "Emergency Medicine",
    "slug": "emergency-medicine",
    "description": "Urgent assessment and emergency treatment.",
    "image": "departments/emergency-medicine.jpg",
    "services": [
      "Urgent medical assessment",
      "Emergency stabilization",
      "Acute illness evaluation",
      "Trauma assessment"
    ],
    "doctors": [
      {
        "name": "Dr. Pooja Bose",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Emergency Medicine Specialist",
        "experience": 13,
        "bio": "Provides patient-focused emergency medicine care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-76.svg"
      },
      {
        "name": "Dr. Aditya George",
        "qualification": "MBBS, MS",
        "speciality": "Senior Emergency Medicine Consultant",
        "experience": 16,
        "bio": "Provides patient-focused emergency medicine care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-77.svg"
      },
      {
        "name": "Dr. Priya Sharma",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Emergency Medicine Specialist",
        "experience": 6,
        "bio": "Provides patient-focused emergency medicine care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-78.svg"
      }
    ]
  },
  {
    "name": "Infectious Diseases",
    "slug": "infectious-diseases",
    "description": "Diagnosis and management of infectious conditions.",
    "image": "departments/infectious-diseases.jpg",
    "services": [
      "Infection assessment",
      "Antimicrobial review",
      "Travel-related infection advice",
      "Infection prevention"
    ],
    "doctors": [
      {
        "name": "Dr. Ishaan Reddy",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Infectious Diseases Specialist",
        "experience": 7,
        "bio": "Provides patient-focused infectious diseases care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-79.svg"
      },
      {
        "name": "Dr. Pooja Chatterjee",
        "qualification": "MBBS, MD, DNB",
        "speciality": "Senior Infectious Diseases Consultant",
        "experience": 11,
        "bio": "Provides patient-focused infectious diseases care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-80.svg"
      },
      {
        "name": "Dr. Aditya Bhat",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Infectious Diseases Specialist",
        "experience": 10,
        "bio": "Provides patient-focused infectious diseases care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-81.svg"
      }
    ]
  },
  {
    "name": "Vascular Surgery",
    "slug": "vascular-surgery",
    "description": "Artery, vein and circulation care.",
    "image": "departments/vascular-surgery.jpg",
    "services": [
      "Vascular assessment",
      "Varicose vein care",
      "Circulation evaluation",
      "Arterial health"
    ],
    "doctors": [
      {
        "name": "Dr. Divya Rao",
        "qualification": "MBBS, MD",
        "speciality": "Consultant Vascular Surgery Specialist",
        "experience": 9,
        "bio": "Provides patient-focused vascular surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-82.svg"
      },
      {
        "name": "Dr. Ishaan Kapoor",
        "qualification": "MBBS, MS",
        "speciality": "Senior Vascular Surgery Consultant",
        "experience": 15,
        "bio": "Provides patient-focused vascular surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-83.svg"
      },
      {
        "name": "Dr. Pooja Patel",
        "qualification": "MBBS, DNB",
        "speciality": "Associate Vascular Surgery Specialist",
        "experience": 12,
        "bio": "Provides patient-focused vascular surgery care with an emphasis on clear communication, careful assessment and coordinated treatment.",
        "image": "doctors/doctor-84.svg"
      }
    ]
  }
];
  const doctorSearch = document.getElementById("doctorSearch");
const doctorSearchResults = document.getElementById("doctorSearchResults");
const clearDoctorSearch = document.getElementById("clearDoctorSearch");

doctorSearch.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();

    doctorSearchResults.innerHTML = "";

    if (!query) return;

    const matches = [];

    departmentData.forEach(department => {
        department.doctors.forEach(doctor => {
            if (
                doctor.name.toLowerCase().includes(query) ||
                department.name.toLowerCase().includes(query)
            ) {
                matches.push({
                    doctor,
                    department
                });
            }
        });
    });

    if (matches.length === 0) {
        doctorSearchResults.innerHTML =
            `<div class="doctor-search-empty">No doctors found.</div>`;
        return;
    }

    matches.forEach(({ doctor, department }) => {
        const result = document.createElement("div");
        result.className = "doctor-search-result";

        result.innerHTML = `
            <strong>${doctor.name}</strong>
            <small>${department.name}</small>
        `;

        result.addEventListener("click", () => {
            doctorSearch.value = doctor.name;
            doctorSearchResults.innerHTML = "";

            const departmentCard = document.querySelector(
                `[data-department="${department.name}"]`
            );

            if (departmentCard) {
                departmentCard.click();
            }
        });

        doctorSearchResults.appendChild(result);
    });
});

clearDoctorSearch.addEventListener("click", () => {
    doctorSearch.value = "";
    doctorSearchResults.innerHTML = "";
    doctorSearch.focus();
});
  const $ = id => document.getElementById(id);
  const modal = $('login');
  const departmentModal = $('departmentModal');
  let mode = 'login';
  let activeDepartment = null;
  const grid = $('departmentGrid');
  const toggle = $('departmentToggle');
  const cards = [...document.querySelectorAll('.department-card')];

  function setExpanded(expanded) {
    cards.forEach((card, index) => { card.hidden = !expanded && index >= 8; });
    toggle.textContent = expanded ? 'Show Less ↑' : 'More Departments ↓';
    toggle.setAttribute('aria-expanded', String(expanded));
  }
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') !== 'true';
    setExpanded(expanded);
  });

  function showDepartment(name) {
    const data = departmentData.find(item => item.name === name);
    if (!data) return;
    activeDepartment = name;
    $('departmentTitle').textContent = data.name;
    const hero = $('departmentHeroImage');
    hero.src = data.image; hero.alt = data.name + ' department';
    $('departmentDescription').textContent = data.description;
    $('departmentServices').innerHTML = data.services.map(item => `<span>${item}</span>`).join('');
    $('doctorGrid').innerHTML = data.doctors.map(doctor => `
      <article class="doctor-card">
        <img src="${doctor.image}" alt="Illustrated fictional profile portrait of ${doctor.name}" loading="lazy">
        <div class="doctor-info">
          <h4>${doctor.name}</h4><p>${doctor.qualification}</p>
          <p class="doctor-speciality">${doctor.speciality}</p>
          <p><strong>${doctor.experience} years</strong> of experience</p>
          <p class="doctor-bio">${doctor.bio}</p>
          <button type="button" class="doctor-book">Book Appointment</button>
        </div>
      </article>`).join('');
    departmentModal.classList.add('open');
    departmentModal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    $('closeDepartment').focus();
  }
  function closeDepartment() {
    departmentModal.classList.remove('open');
    departmentModal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    activeDepartment = null;
  }
  cards.forEach(card => {
    const open = () => showDepartment(card.dataset.department);
    card.addEventListener('click', open);
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
  });
  $('closeDepartment').addEventListener('click', closeDepartment);
  departmentModal.addEventListener('click', event => { if (event.target === departmentModal) closeDepartment(); });
  $('doctorGrid').addEventListener('click', event => { if (event.target.closest('.doctor-book')) { closeDepartment(); openLogin(); } });
  $('departmentBookAll').addEventListener('click', () => { closeDepartment(); openLogin(); });

  function switchMode(next) {
    mode = next;
    $('loginTab').classList.toggle('active', mode === 'login');
    $('signupTab').classList.toggle('active', mode === 'signup');
    $('nameField').classList.toggle('hidden', mode !== 'signup');
    $('patientName').required = mode === 'signup';
    $('patientName').autocomplete = mode === 'signup' ? 'name' : 'off';
    $('accountPassword').autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
    $('accountSubmit').textContent = mode === 'signup' ? 'Sign Up' : 'Login';
    $('accountFeedback').textContent = '';
  }
  function openLogin(signup = false) {
    switchMode(signup ? 'signup' : 'login');
    modal.classList.add('modal-open');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('modal-visible');
    setTimeout(() => $('accountEmail').focus(), 100);
  }
  function closeLogin() { modal.classList.remove('modal-open'); modal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-visible'); }
  $('loginTab').addEventListener('click', () => switchMode('login'));
  $('signupTab').addEventListener('click', () => switchMode('signup'));
  document.querySelectorAll('a[href="#login"], a[href="#signup"]').forEach(link => {
    link.addEventListener('click', event => { event.preventDefault(); openLogin(link.id === 'footerSignup' || link.getAttribute('href') === '#signup'); });
  });
  $('closeLogin').addEventListener('click', closeLogin);
  modal.addEventListener('click', event => { if (event.target === modal) closeLogin(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeLogin(); closeDepartment(); } });
  $('accountForm').addEventListener('submit', event => {
    event.preventDefault();
    const name = $('patientName').value.trim();
    if (mode === 'signup' && !name) return;
    $('accountFeedback').textContent = mode === 'signup'
      ? 'Sign-up form submitted. Connect an authentication service to create your account.'
      : 'Login form submitted. Connect an authentication service to verify your account.';
  });
  setExpanded(false);
  window.queuelessDepartments = departmentData;
})();
