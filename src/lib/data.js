export const SERVICES_DATA = [
  {
    id: "1",
    department: "Revenue",
    serviceName: "Integrated Certificate",
    documents: [
      { name: "Application Form", required: true },
      {
        name: "Caste Certificate issued to the family members",
        required: true,
      },
      {
        name: "SSC marks memo or DOB extract or Transfer Certificate",
        required: false,
      },
      {
        name: "1 to 10th Study Certificate or DOB certificate issued by Municipality/Gram Panchayat",
        required: false,
      },
      { name: "Ration card/EPIC card/Aadhaar Card", required: true },
      { name: "Schedule I to IV", required: false },
    ],
  },
  {
    id: "2",
    department: "Revenue",
    serviceName: "Income Certificate",
    documents: [
      { name: "Application Form", required: true },
      { name: "Ration card/EPIC card/Aadhaar Card", required: false },
      {
        name: "Copy of IT Returns/Pay Slips (Any other documents)",
        required: false,
      },
    ],
  },
  {
    id: "3",
    department: "Revenue",
    serviceName: "Family Member Certificate",
    documents: [
      { name: "Application Form", required: true },
      {
        name: "Notarized affidavit (Name, Age, Relationship with deceased)",
        required: true,
      },
      {
        name: "Relationship Document (Ration Card/Voter Id/Passport/Passbook/Aadhaar)",
        required: true,
      },
      { name: "Death Certificate/FIR", required: true },
    ],
  },
  {
    id: "4",
    department: "Revenue",
    serviceName: "EWS Certificate",
    documents: [
      { name: "Application Form", required: true },
      { name: "Ration card/EPIC card/Aadhaar Card", required: true },
      { name: "Copy of IT Returns/Pay slips", required: false },
      { name: "Affidavit", required: false },
    ],
  },
  {
    id: "5",
    department: "Revenue",
    serviceName: "Small and Marginal Farmer Certificate",
    documents: [
      { name: "Application Form", required: true },
      {
        name: "Pattadar Passbook/Title Deed/1B Extract/Register sale deeds",
        required: true,
      },
      { name: "Self-declaration by the Farmer", required: true },
    ],
  },
  {
    id: "6",
    department: "Revenue",
    serviceName: "OBC Certificate",
    documents: [
      { name: "Application Form", required: true },
      { name: "Ration card/EPIC card/Aadhaar Card", required: false },
      { name: "Applicant Father/Mother property particulars", required: true },
      {
        name: "Applicant Father/Mother Employment particulars/IT returns",
        required: true,
      },
    ],
  },
  {
    id: "7",
    department: "Revenue",
    serviceName: "Late Registration of Death/Birth",
    documents: [
      { name: "Physical Document", required: true },
      {
        name: "Non-availability certificate (GP or Municipal Commissioner)",
        required: true,
      },
      { name: "Ration Card Copy", required: false },
      { name: "SSC marks memo (Date of Birth Proof)", required: false },
      { name: "Self-Affidavit", required: false },
    ],
  },
  {
    id: "8",
    department: "Revenue",
    serviceName: "Agriculture Income Certificate",
    documents: [
      { name: "Application Form", required: true },
      { name: "Ration card/EPIC card/Aadhaar Card", required: true },
    ],
  },
  {
    id: "9",
    department: "Revenue",
    serviceName: "Possession Certificate",
    documents: [
      { name: "Application Form", required: true },
      { name: "Income Certificate/Ration card", required: true },
    ],
  },
  {
    id: "10",
    department: "Revenue",
    serviceName: "No Earning Member Certificate",
    documents: [
      { name: "Application Form", required: true },
      { name: "Ration card/EPIC card/Aadhaar Card", required: true },
      { name: "Death Certificate", required: true },
      { name: "Copy of Family Member Certificate", required: false },
    ],
  },
];
