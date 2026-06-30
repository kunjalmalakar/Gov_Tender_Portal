import React, { useState, useEffect } from 'react';

const biddingSteps = [
  {
    title: "1. Download Tender Documents",
    desc: "Download every document under the tenders document section. Along with that, click on 'Download as zip file' and extract the zip file in another folder.",
    tip: "Ensure all extracted PDFs and template files are placed in a dedicated workspace folder on your local drive.",
    image: "/assets/step1.png"
  },
  {
    title: "2. Online Bidder Enrollment",
    desc: "If you don't have a bidder enrollment, click on 'Online Bidder Enrollment' on the homepage.",
    tip: "Make sure you have a valid email address and mobile number ready for OTP validation.",
    image: "/assets/step2.png"
  },
  {
    title: "3. Fill Enrollment Details",
    desc: "Fill in all the required company information, contact details, and credentials.",
    tip: "Double-check your business registration and PAN details before typing.",
    image: "/assets/step3.png"
  },
  {
    title: "4. Submit Enrollment",
    desc: "Click the Submit button to save your enrollment details and register your account.",
    tip: "Wait for the confirmation email containing your temporary password if prompted.",
    image: "/assets/step4.png"
  },
  {
    title: "5. Open Login Dialog",
    desc: "Click the Login button on the homepage to open the credentials screen.",
    tip: "Ensure your Class III DSC token is inserted before proceeding.",
    image: "/assets/step5.png"
  },
  {
    title: "6. Enter Credentials & Captcha",
    desc: "Write all your login information (User ID and Password) and the alphanumeric captcha code, then click Proceed.",
    tip: "If the captcha is illegible, refresh it to get a new code.",
    image: "/assets/step6.png"
  },
  {
    title: "7. DSC Login Authentication",
    desc: "You will see a digital certificate authentication screen. Click the 'DSC Login' button.",
    tip: "The portal will prompt your browser to load the local cryptographic signing software.",
    image: "/assets/step7.png"
  },
  {
    title: "8. Download Java File",
    desc: "A Java JNLP file will be downloaded. Click on that file in the downloads section of Chrome.",
    tip: "You must have Java JRE installed on your computer for this file to open.",
    image: "/assets/step8.png"
  },
  {
    title: "9. Load Java Signer Utility",
    desc: "The Java signer utility will load in the background.",
    tip: "Do not close the loading dialog; it may take a few seconds to run the security check.",
    image: "/assets/step9.png"
  },
  {
    title: "10. Accept Java Security Warning",
    desc: "Click on the checkbox to accept the warning, then click OK/Run.",
    tip: "Granting permissions allows the utility to access your physical USB DSC token.",
    image: "/assets/step10.png"
  },
  {
    title: "11. Enter DSC PIN",
    desc: "Write your user pin/passcode for your DSC token and click OK.",
    tip: "The PIN is provided by your USB token provider. Be careful as too many wrong attempts will lock it.",
    image: "/assets/step11.png"
  },
  {
    title: "12. Bypass Alert Dialog",
    desc: "For the alert dialog, click on the checkbox of 'I agree' and click Skip.",
    tip: "This bypasses non-critical security warnings about minor certificate chains.",
    image: "/assets/step12.png"
  },
  {
    title: "13. Land on Dashboard",
    desc: "You will land on your bidder profile dashboard.",
    tip: "Here you can access active tenders, check past submissions, and view messages.",
    image: "/assets/step13.png"
  },
  {
    title: "14. Search Active Tenders",
    desc: "Under the dashboard in bid management, click on 'Search Active Tenders'. Add the tender ID in the respective column and click Search.",
    tip: "Copy the Tender ID from our web portal beforehand for easy pasting.",
    image: "/assets/step14.png"
  },
  {
    title: "15. Set Tender as Favorite",
    desc: "Click on the checkbox under the favorite column and click on 'Set Open Tender as Favorite'.",
    tip: "Favoriting saves the tender in your workspace so you do not have to search for it again.",
    image: "/assets/step15.png"
  },
  {
    title: "16. Open My Tenders",
    desc: "Click on 'My Tenders' under the bid management sidebar, then click on the target tender in the list.",
    tip: "This opens the tender workspace page where submission is initialized.",
    image: "/assets/step16.png"
  },
  {
    title: "17. View Tender Details",
    desc: "View the details of the tender you want to submit.",
    tip: "Review closing dates and document formats one last time.",
    image: "/assets/step17.png"
  },
  {
    title: "18. Proceed for Bid Submission",
    desc: "Click on the 'Proceed for Bid Submission' button.",
    tip: "This starts the multi-step upload and payment wizard.",
    image: "/assets/step18.png"
  },
  {
    title: "19. Accept Terms & Conditions",
    desc: "In the terms and conditions screen, click on the checkbox to agree, and then click Next.",
    tip: "Read the legal agreements/clauses carefully before agreeing.",
    image: "/assets/step19.png"
  },
  {
    title: "20. Verify Bidder Details",
    desc: "You will land under the bidder details section.",
    tip: "Confirm your company name and address details are fully accurate.",
    image: "/assets/step20.png"
  },
  {
    title: "21. Confirm & Click Next",
    desc: "Review the bidder details page and click Next.",
    tip: "Proceeding moves you to the fee and EMD payment section.",
    image: "/assets/step21.png"
  },
  {
    title: "22. EMD Exemption Screen",
    desc: "EMD exemption screen will appear. Click Yes/No accordingly and click next.",
    tip: "Select Yes if you qualify for MSME/NSIC fee exemptions and have your certificate scan handy.",
    image: "/assets/step22.png"
  },
  {
    title: "23. Offline Payment Mode",
    desc: "Scroll down and click on pay offline for payment.",
    tip: "Offline instruments include Demand Drafts (DD) or Banker's Cheques as specified in the tender notice.",
    image: "/assets/step23.png"
  },
  {
    title: "24. Confirm Offline Instrument Details",
    desc: "Confirm payment details for Tender Fee and EMD offline instruments, and save the payment details.",
    tip: "Double check that the bank instrument details match your actual draft sheets.",
    image: "/assets/step24.png"
  },
  {
    title: "25. Save & Proceed to Uploads",
    desc: "Click 'Save & Proceed' to go to the next stage of document uploads.",
    tip: "Saving locks your payment details before document slots are generated.",
    image: "/assets/step25.png"
  },
  {
    title: "26. Upload Fee & EMD Documents",
    desc: "Browse and upload scanned copies of Tender Fee receipt and EMD instrument in the Fee folder slot.",
    tip: "Ensure scans are in PDF format and fully legible.",
    image: "/assets/step26.png"
  },
  {
    title: "27. Upload Technical Document Scan Pack",
    desc: "Upload technical qualification PDFs such as PAN, GST, work orders, and audit statements in the Technical Folder slots.",
    tip: "Compress large PDF documents to stay under the 10MB limit if needed.",
    image: "/assets/step27.png"
  },
  {
    title: "28. Save Technical Document List",
    desc: "Review the completed file upload status indicator table and click 'Save & Proceed'.",
    tip: "Check that all technical document slots show green checkmarks indicating successful uploads.",
    image: "/assets/step28.png"
  },
  {
    title: "29. Download BOQ Excel Sheet",
    desc: "Download the official BOQ (Bill of Quantities) financial spreadsheet template from the documents section.",
    tip: "Keep the file name unchanged on your system to prevent system check errors.",
    image: "/assets/step29.png"
  },
  {
    title: "30. Fill & Validate BOQ spreadsheet",
    desc: "Open the BOQ spreadsheet, enable macros, enter your name/rates in green cells, and click the Validate button.",
    tip: "Ensure the validation pop-up says 'BOQ is error-free' before saving.",
    image: "/assets/step30.png"
  },
  {
    title: "31. Upload BOQ spreadsheet",
    desc: "Browse and upload the filled, validated BOQ financial sheet into the Financial folder slot.",
    tip: "Do not change formatting or columns; it must be uploaded exactly as saved.",
    image: "/assets/step31.png"
  },
  {
    title: "32. Confirm Upload Summary",
    desc: "Review the complete summary list of all uploaded technical and financial files, and click 'Proceed for Bid Signing'.",
    tip: "Ensure files are mapped to the correct columns before signing.",
    image: "/assets/step32.png"
  },
  {
    title: "33. Launch PKI Signer Applet",
    desc: "Click the 'Encrypt & Sign' button. The browser will run the Java JNLP dsc-signer applet.",
    tip: "Grant security permissions to run the Java applet when prompted.",
    image: "/assets/step33.png"
  },
  {
    title: "34. Select DSC Signature Certificate",
    desc: "Select your Class-3 signing Digital Signature Certificate from the utility certificate pop-up picker.",
    tip: "Verify the certificate matches your registered bidder username.",
    image: "/assets/step34.png"
  },
  {
    title: "35. Authorize DSC signing",
    desc: "Enter your USB DSC Token PIN inside the security prompt and click login to sign all files.",
    tip: "Keep the USB token plugged in until the file signing check is complete.",
    image: "/assets/step35.png"
  },
  {
    title: "36. Final Submission Confirmation & Receipt",
    desc: "Click the final Submit button. Save or download the generated Bid Submission Confirmation receipt containing timestamp stamps.",
    tip: "This receipt contains the unique Bid ID. It is your only official proof of successful application.",
    image: "/assets/step36.png"
  }
];

const getBaseUrl = (url) => {
  try {
    const parsed = new URL(url);
    const pathSegments = parsed.pathname.split('/').filter(Boolean);
    const basePath = pathSegments.slice(0, 2).join('/');
    return `${parsed.protocol}//${parsed.host}/${basePath}`;
  } catch (e) {
    return 'https://eprocure.gov.in/eprocure/app';
  }
};

const getPortalInfo = (tender) => {
  if (!tender) {
    return {
      host: 'eprocure.gov.in',
      basePath: '/eprocure/app',
      name: 'eProcurement Portal (CPPP)',
      homepage: 'https://eprocure.gov.in/eprocure/app',
      loginPage: 'https://eprocure.gov.in/eprocure/app?page=FrontEndLogin&service=page',
      dashboardUrl: 'https://eprocure.gov.in/eprocure/app?component=%24DirectLink&page=ForceAnnouncementAlert&service=direct&session=T',
      redirectUrl: 'https://eprocure.gov.in/eprocure/app?component=%24DirectLink&page=ForceAnnouncementAlert&service=direct&session=T'
    };
  }

  const url = tender.official_detail_url;
  const dept = (tender.department || '').toLowerCase();
  const org = (tender.organization_name || '').toLowerCase();

  try {
    const parsed = new URL(url);
    let host = parsed.hostname;
    let basePath = '';
    let portalName = '';
    
    // Check if it's a Defence tender based on department or organization name
    const isDefence = dept.includes('defence') || dept.includes('drdo') || dept.includes('military engineer') || dept.includes('mes') || dept.includes('border roads') || dept.includes('army') || dept.includes('navy') || dept.includes('air force') ||
                      org.includes('defence') || org.includes('drdo') || org.includes('military engineer') || org.includes('mes') || org.includes('border roads') || org.includes('army') || org.includes('navy') || org.includes('air force');

    if (isDefence) {
      host = 'defproc.gov.in';
      basePath = '/nicgep/app';
      portalName = 'Defence Procurement Portal';
    } else if (host.includes('gem.gov.in')) {
      return {
        host,
        basePath: '',
        name: 'Government e-Marketplace (GeM)',
        homepage: 'https://gem.gov.in',
        loginPage: 'https://sso.gem.gov.in/ARXSSO/oauth/doLogin',
        dashboardUrl: 'https://gem.gov.in',
        redirectUrl: url
      };
    } else if (host.includes('gepnic.gov.in')) {
      return {
        host,
        basePath: '',
        name: 'GePNIC Portal',
        homepage: 'https://gepnic.gov.in',
        loginPage: 'https://gepnic.gov.in',
        dashboardUrl: 'https://gepnic.gov.in',
        redirectUrl: url
      };
    } else {
      const pathSegments = parsed.pathname.split('/').filter(Boolean);
      basePath = '/' + pathSegments.slice(0, 2).join('/');
      portalName = 'eProcurement Portal (CPPP)';
    }

    const dashboardUrl = `${parsed.protocol}//${host}${basePath}?component=%24DirectLink&page=ForceAnnouncementAlert&service=direct&session=T`;
    
    // Build direct search results page redirection URL if sp parameter is present
    let redirectUrl = dashboardUrl;
    const sp = parsed.searchParams.get('sp');
    if (sp) {
      redirectUrl = `${parsed.protocol}//${host}${basePath}?component=%24DirectLink_0&page=FrontEndAdvancedSearchResult&service=direct&session=T&sp=${encodeURIComponent(sp)}`;
    }

    return {
      host,
      basePath,
      name: portalName,
      homepage: `${parsed.protocol}//${host}${basePath}`,
      loginPage: `${parsed.protocol}//${host}${basePath}?page=FrontEndLogin&service=page`,
      dashboardUrl,
      redirectUrl
    };
  } catch (e) {
    return {
      host: 'eprocure.gov.in',
      basePath: '/eprocure/app',
      name: 'eProcurement Portal (CPPP)',
      homepage: 'https://eprocure.gov.in/eprocure/app',
      loginPage: 'https://eprocure.gov.in/eprocure/app?page=FrontEndLogin&service=page',
      dashboardUrl: 'https://eprocure.gov.in/eprocure/app?component=%24DirectLink&page=ForceAnnouncementAlert&service=direct&session=T',
      redirectUrl: 'https://eprocure.gov.in/eprocure/app?component=%24DirectLink&page=ForceAnnouncementAlert&service=direct&session=T'
    };
  }
};

function App() {
  const [tenders, setTenders] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTenderId, setSelectedTenderId] = useState(null);
  const [tenderDetail, setTenderDetail] = useState(null);
  const [scraperStatus, setScraperStatus] = useState({ is_running: false, last_run_time: null, last_run_status: 'Never run' });
  const [syncing, setSyncing] = useState(false);
  const [showCompanion, setShowCompanion] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [iframeUrl, setIframeUrl] = useState('');
  
  // Query Bot State
  const [showBot, setShowBot] = useState(false);
  const [userQuery, setUserQuery] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'bot', text: 'Hello! I am your Bidding Assistant Bot. Ask me anything about this tender, such as eligibility criteria, EMD amount, estimated value, or closing dates.' }
  ]);

  const portalInfo = tenderDetail ? getPortalInfo(tenderDetail.tender) : getPortalInfo(null);
  const isGepnic = !portalInfo.host.includes('gem.gov.in') && !portalInfo.host.includes('gepnic.gov.in');

  // Read initial route parameters from browser URL query on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tenderIdParam = params.get('tender');
    const deptParam = params.get('dept');
    const qParam = params.get('q');
    
    if (tenderIdParam) {
      setSelectedTenderId(Number(tenderIdParam) || tenderIdParam);
    }
    if (deptParam) {
      setSelectedDept(deptParam);
    }
    if (qParam) {
      setSearchQuery(qParam);
    }
  }, []);

  // Listen to browser Back/Forward navigation changes (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tenderIdParam = params.get('tender');
      const deptParam = params.get('dept');
      const qParam = params.get('q');
      
      setSelectedTenderId(tenderIdParam ? (Number(tenderIdParam) || tenderIdParam) : null);
      setSelectedDept(deptParam || '');
      setSearchQuery(qParam || '');
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync state changes to browser URL query parameters
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedDept) params.set('dept', selectedDept);
    if (searchQuery) params.set('q', searchQuery);
    if (selectedTenderId) params.set('tender', selectedTenderId);
    
    const newSearch = params.toString();
    const currentSearch = window.location.search.replace(/^\?/, '');
    
    if (newSearch !== currentSearch) {
      const newUrl = newSearch ? `?${newSearch}` : window.location.pathname;
      window.history.pushState({}, '', newUrl);
    }
  }, [selectedDept, searchQuery, selectedTenderId]);

  const userManual = [
    {
      keywords: ["register", "enroll", "signup", "create account", "new bidder"],
      question: "How to register as a bidder on the portal?",
      answer: "1. Go to the official portal homepage.\n2. Click on the 'Online Bidder Enrollment' link.\n3. Enter your company details, mobile number, and active email address.\n4. Register your Class III Digital Signature Certificate (DSC) during the registration process to complete enrollment.",
      pdf: "Bidder_Registration_Manual_Updated_v906.pdf"
    },
    {
      keywords: ["delete account", "deactivate account", "close account", "remove account", "block account", "suspend account", "delete my account"],
      question: "Can I delete or deactivate my bidder account?",
      answer: "No, registered bidder accounts cannot be self-deleted or deactivated online on the eProcurement portal. This is to maintain a permanent audit trail of all historical bidding activities. If you wish to suspend or block your account permanently, you must submit a formal offline written request along with corporate authorization letters to the official portal administrator (NIC support desk).",
      pdf: "Bidder_Registration_Manual_Updated_v906.pdf"
    },
    {
      keywords: ["dsc", "digital signature", "usb token", "epass2003", "proxkey", "driver", "pki", "java", "jre"],
      question: "What DSC is required and how to set it up?",
      answer: "• A Class III DSC (Signing & Encryption) is mandatory for bid submission.\n• Install the driver software for your USB token (e.g. ePass2003, WD ProxKey) from the token itself.\n• Install Java Runtime Environment (JRE) on your computer.\n• Ensure the PKI component/JNLP is running when prompted by the portal.",
      pdf: "notice_to_bidders_v906.pdf"
    },
    {
      keywords: ["modify", "resubmit", "change", "edit bid", "update bid"],
      question: "Can I modify or resubmit my bid after submission?",
      answer: "Yes, you can modify, edit, or resubmit your bid online as many times as you want before the bid submission deadline. The last submitted bid will be considered final.",
      pdf: "Bid_Resubmission_Updated_v906.pdf"
    },
    {
      keywords: ["withdraw", "cancel bid", "delete bid", "remove bid"],
      question: "How can I withdraw my bid?",
      answer: "To withdraw, log into the portal, navigate to 'My Bids', select the tender, and click 'Withdraw'. This action is only permitted before the submission deadline.",
      pdf: "bid_withdrawal_updated_v906.pdf"
    },
    {
      keywords: ["session expired", "inactivity", "timeout", "multiple ip", "vpn", "ip address"],
      question: "Why do I get 'Session Expired' or 'Multiple IP Address' errors?",
      answer: "• Inactivity: Portal sessions expire automatically after 20 minutes of inactivity. Keep clicking save/refresh to stay active.\n• IP Changes: GePNIC binds sessions to your public IP. If you are on a VPN or mobile hotspot, your IP changes dynamically, which terminates your session. Disable VPNs and use stable connections.",
      pdf: "troubleshoot_document_v906.pdf"
    },
    {
      keywords: ["format", "pdf", "boq", "xls", "zip", "file size", "upload error", "filename"],
      question: "What file formats and sizes are allowed for upload?",
      answer: "• Technical Bid: Upload as PDF documents (.pdf). Keep file sizes under the portal limit (typically 10-20MB per document).\n• Financial Bid (BOQ): Download the Excel sheet (.xls), fill in rates in the green cells only, and upload it back. Do not rename the BOQ sheet or change its layout.\n• Avoid special characters (#, $, %, etc.) in your filenames.",
      pdf: "ItemRate_BOQ_Updated_v906.pdf"
    },
    {
      keywords: ["emd", "tender fee", "payment", "net banking", "neft", "rtgs", "sbi", "demand draft", "bg", "bank guarantee"],
      question: "How to pay EMD or Tender Fees?",
      answer: "• Online Payment: Pay via SBI Net Banking or the integrated payment gateway (NEFT/RTGS).\n• Offline Payment: If allowed, upload scanned copies of your Demand Draft (DD) or Bank Guarantee (BG), and submit the original physical document to the department office before the closing date.",
      pdf: "notice_to_bidders_v906.pdf"
    },
    {
      keywords: ["login", "cannot log in", "error login", "password", "blocked"],
      question: "What to do if login fails?",
      answer: "• Check that your USB DSC token is plugged in and recognized by your system.\n• Verify that your browser configuration supports JRE and active scripting (Edge in IE Mode is recommended for legacy portals).\n• Clear browser cookies and cache, then restart the browser.",
      pdf: "troubleshoot_document_v906.pdf"
    }
  ];

  const quickQuestions = [
    "Eligibility Criteria?",
    "EMD Amount?",
    "Tender Value?",
    "Submission Deadline?"
  ];

  const handleAskQuestion = (questionText) => {
    if (!questionText.trim()) return;
    
    const newChat = [...chatHistory, { sender: 'user', text: questionText }];
    setChatHistory(newChat);
    setUserQuery('');

    const q = questionText.toLowerCase();
    let reply = '';
    let matchedPdf = null;

    if (!tenderDetail) return;
    const t = tenderDetail.tender;
    const title = t.title || 'this work';
    const desc = t.description || 'No detailed description available.';
    const dept = t.department || 'the issuing department';
    const emd = t.emd || 'Not specified (refer to NIT)';
    const val = t.tender_value || 'Not specified (refer to NIT)';
    const closeDate = t.closing_date || 'Not specified';
    const openDate = t.bid_opening_date || 'Not specified';
    const contact = t.contact_information || 'Not specified';
    const docCount = tenderDetail.documents ? tenderDetail.documents.length : 0;

    // 1. Check for Greetings
    if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('greet')) {
      reply = `Hello! How can I assist you with this tender today? You can ask about eligibility, EMD, value, deadlines, or portal help (like DSC drivers, registration, etc.).`;
      
    // 2. Check for Tender-Specific Details (how much, what is the amount, value, dates)
    } else if (q.includes('how much') || q.includes('what is the') || q.includes('amount') || q.includes('estimate') || q.includes('dates') || q.includes('when')) {
      if (q.includes('emd') || q.includes('earnest') || q.includes('deposit')) {
        reply = `The Earnest Money Deposit (EMD) required for this tender is "${emd}". This must be paid online or via bank guarantee as specified in the NIT document before the bid submission deadline.`;
      } else if (q.includes('value') || q.includes('cost') || q.includes('price') || q.includes('estimate')) {
        reply = `The estimated value of this tender is "${val}".`;
      } else if (q.includes('date') || q.includes('deadline') || q.includes('closing') || q.includes('time') || q.includes('last date') || q.includes('when')) {
        reply = `The closing date for bid submission is "${closeDate}". The bids are scheduled to open on "${openDate}".`;
      } else if (q.includes('contact') || q.includes('address') || q.includes('phone')) {
        reply = `For queries or clarification regarding this tender, contact: "${contact}".`;
      } else if (q.includes('document') || q.includes('download') || q.includes('files') || q.includes('pdf')) {
        reply = `There are ${docCount} official document(s) available for download in the Documents list below. These include the Notice Inviting Tender (NIT) and Bill of Quantities (BOQ).`;
      }
    }
    
    // 3. Check for User Manual FAQ Matches
    if (!reply) {
      let bestMatch = null;
      let maxMatches = 0;
      const queryWords = q.split(/[^a-zA-Z0-9]+/).filter(w => w.length > 2);
      
      for (const item of userManual) {
        let matchCount = 0;
        for (const word of queryWords) {
          if (item.keywords.some(k => k.includes(word) || word.includes(k))) {
            matchCount += 2;
          }
          if (item.question.toLowerCase().includes(word)) {
            matchCount += 1;
          }
          if (item.answer.toLowerCase().includes(word)) {
            matchCount += 0.5;
          }
        }
        if (matchCount > maxMatches) {
          maxMatches = matchCount;
          bestMatch = item;
        }
      }
      
      if (bestMatch && maxMatches >= 1.5) {
        reply = `📚 From Portal User Manual:\n\n[${bestMatch.question}]\n${bestMatch.answer}`;
        matchedPdf = bestMatch.pdf;
      }
    }

    // 4. Default Tender Fallbacks (if no manual match)
    if (!reply) {
      if (q.includes('eligibility') || q.includes('criteria') || q.includes('eligible') || q.includes('who can')) {
        reply = `Eligibility Criteria: This tender is issued by "${dept}". Typically, bidders must be registered contractors under this department with active accounts. The work involves: "${desc}". Bidders must possess relevant experience in this domain. Please download and review the official NIT document (available in the Documents section) for specific financial turnover and technical capability requirements.`;
      } else if (q.includes('emd') || q.includes('earnest') || q.includes('deposit') || q.includes('security fee')) {
        reply = `The Earnest Money Deposit (EMD) required for this tender is "${emd}". This must be paid online or via bank guarantee as specified in the NIT document before the bid submission deadline.`;
      } else if (q.includes('value') || q.includes('cost') || q.includes('price') || q.includes('estimate') || q.includes('amount')) {
        reply = `The estimated value of this tender is "${val}".`;
      } else if (q.includes('date') || q.includes('deadline') || q.includes('closing') || q.includes('time') || q.includes('last date') || q.includes('when')) {
        reply = `The closing date for bid submission is "${closeDate}". The bids are scheduled to open on "${openDate}".`;
      } else if (q.includes('description') || q.includes('work') || q.includes('scope') || q.includes('summary') || q.includes('about')) {
        reply = `Scope of Work: The tender is for "${title}". The official description is: "${desc}".`;
      } else if (q.includes('document') || q.includes('download') || q.includes('files') || q.includes('pdf')) {
        reply = `There are ${docCount} official document(s) available for download in the Documents list below. These include the Notice Inviting Tender (NIT) and Bill of Quantities (BOQ).`;
      } else if (q.includes('contact') || q.includes('address') || q.includes('phone') || q.includes('help') || q.includes('support')) {
        reply = `For queries or clarification, contact: "${contact}".`;
      } else if (q.includes('delete') || q.includes('withdraw') || q.includes('modify') || q.includes('change') || q.includes('cancel') || q.includes('resubmit')) {
        reply = `Resubmission & Withdrawal Policy:
        • Before the Deadline (${closeDate}): You can modify, resubmit, or withdraw your bid online as many times as needed on the official portal.
        • After the Deadline: Once the submission window closes, bids are locked. You cannot delete, modify, or withdraw your bid under any circumstances, and the EMD may be forfeited if you try to pull out.`;
      } else {
        reply = `Here is a summary of the tender details to help answer your question: 
        • Issuing Department: ${dept}
        • Estimated Value: ${val}
        • EMD Required: ${emd}
        • Submission Deadline: ${closeDate}
        • Scope: ${desc}`;
      }
    }

    setTimeout(() => {
      setChatHistory(prev => [...prev, { sender: 'bot', text: reply, pdf: matchedPdf }]);
    }, 300);
  };

  // Reset chat history when tender changes
  useEffect(() => {
    if (tenderDetail) {
      setChatHistory([
        { sender: 'bot', text: 'Hello! I am your Bidding Assistant Bot. Ask me anything about this tender, such as eligibility criteria, EMD amount, estimated value, or closing dates.' }
      ]);
      setShowBot(false);
    }
  }, [selectedTenderId, tenderDetail ? tenderDetail.tender.id : null]);

  // Automatically extend session in the background every 15 minutes using a hidden iframe
  useEffect(() => {
    if (!showCompanion || !isGepnic) return;
    
    // Set initial ping
    setIframeUrl(`${portalInfo.homepage}?ping=${Date.now()}`);
    
    const interval = setInterval(() => {
      setIframeUrl(`${portalInfo.homepage}?ping=${Date.now()}`);
      console.log("Automatically extending portal session in the background...");
    }, 900000); // 15 minutes (under the 20-minute threshold)
    
    return () => clearInterval(interval);
  }, [showCompanion, isGepnic, portalInfo.homepage]);

  const formatText = (text) => {
    if (!text) return '';
    return text
      .replace(/{PORTAL_NAME}/g, portalInfo.name)
      .replace(/{PORTAL_HOST}/g, portalInfo.host)
      .replace(/{DASHBOARD_URL}/g, portalInfo.dashboardUrl);
  };

  // Reset image error state when user changes steps
  useEffect(() => {
    setImageError(false);
  }, [currentStep]);

  // Fetch scraper status
  const fetchScraperStatus = () => {
    fetch('http://localhost:8000/api/scraper/status')
      .then((res) => res.json())
      .then((data) => {
        setScraperStatus(data);
        setSyncing(data.is_running);
      })
      .catch((err) => console.error('Error fetching scraper status:', err));
  };

  // Poll status periodically and fetch at startup
  useEffect(() => {
    fetchScraperStatus();
    const interval = setInterval(fetchScraperStatus, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const triggerManualSync = () => {
    setSyncing(true);
    fetch('http://localhost:8000/api/scraper/trigger', { method: 'POST' })
      .then((res) => res.json())
      .then(() => {
        fetchScraperStatus();
      })
      .catch((err) => {
        console.error('Error triggering sync:', err);
        setSyncing(false);
      });
  };

  // Fetch Tenders list
  useEffect(() => {
    let url = 'http://localhost:8000/api/tenders?';
    if (selectedDept) url += `dept=${encodeURIComponent(selectedDept)}&`;
    if (searchQuery) url += `q=${encodeURIComponent(searchQuery)}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setTenders(data))
      .catch((err) => console.error('Error fetching tenders:', err));
  }, [selectedDept, searchQuery, scraperStatus.is_running]);

  // Fetch department list
  useEffect(() => {
    fetch('http://localhost:8000/api/departments')
      .then((res) => res.json())
      .then((data) => setDepartments(data))
      .catch((err) => console.error('Error fetching departments:', err));
  }, []);

  // Fetch single tender details
  useEffect(() => {
    if (selectedTenderId) {
      fetch(`http://localhost:8000/api/tenders/${selectedTenderId}`)
        .then((res) => res.json())
        .then((data) => setTenderDetail(data))
        .catch((err) => console.error('Error fetching detail:', err));
    } else {
      setTenderDetail(null);
    }
  }, [selectedTenderId]);

  return (
    <div className="font-sans bg-zinc-950 text-zinc-100 min-h-screen flex flex-col selection:bg-zinc-800 selection:text-white">
      
      {/* Premium Minimal Header */}
      <header className="border-b border-white/5 py-5 px-8 flex justify-between items-center bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">CPPP Tender Discovery Portal</h1>
          <p className="text-xs text-zinc-500 mt-0.5">React + FastAPI Compliance-First MVP</p>
        </div>
        
        {/* Scraper Status Panel inside Header */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2 bg-zinc-900 border border-white/5 px-3 py-1.5 rounded-full">
            <span className={`w-2 h-2 rounded-full ${scraperStatus.is_running ? 'bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse' : 'bg-zinc-500'}`}></span>
            <span className="text-zinc-400 font-medium">Scraper: {scraperStatus.is_running ? 'Running' : 'Idle'}</span>
          </div>
          <button 
            onClick={triggerManualSync}
            disabled={syncing}
            className={`px-4 py-1.5 rounded-full font-semibold border transition-all ${
              syncing 
                ? 'bg-zinc-900 border-zinc-850 text-zinc-500 cursor-not-allowed' 
                : 'bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-500 hover:scale-[1.02] cursor-pointer'
            }`}
          >
            {syncing ? 'Syncing...' : 'Sync Tenders'}
          </button>
        </div>
      </header>
      {/* Main Content Area */}
      {!selectedTenderId ? (
        // ==========================================
        // HOMEPAGE VIEW (LIST & FILTERS)
        // ==========================================
        <div className="grid grid-cols-[250px_1fr] gap-10 max-w-7xl mx-auto w-full px-6 py-8 flex-grow">
          
          {/* Sidebar */}
          <aside className="flex flex-col gap-6 h-fit sticky top-24">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 border-b border-white/5 pb-2 mb-3">Departments</h3>
              <div className="flex flex-col gap-1 max-h-[calc(100vh-220px)] overflow-y-auto pr-2">
                <button 
                  onClick={() => setSelectedDept('')} 
                  className={`w-full text-left py-2 px-3 rounded-lg transition-all text-sm font-medium shrink-0 cursor-pointer ${
                    !selectedDept 
                      ? 'text-emerald-400 bg-emerald-500/5 font-semibold' 
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  All Departments
                </button>
                {departments.map((dept) => (
                  <button 
                    key={dept} 
                    onClick={() => setSelectedDept(dept)}
                    className={`w-full text-left py-2 px-3 rounded-lg transition-all text-sm font-medium truncate shrink-0 cursor-pointer ${
                      selectedDept === dept 
                        ? 'text-emerald-400 bg-emerald-500/5 font-semibold' 
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                    }`}
                    title={dept}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Search and Cards List */}
          <main className="flex flex-col gap-6">
            <input 
              type="text" 
              placeholder="Search tenders by keyword..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/50 border border-white/5 text-white placeholder-zinc-500 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all font-sans"
            />

            {tenders.length > 0 ? (
              <div className="flex flex-col gap-4">
                {tenders.map((tender) => (
                  <div 
                    key={tender.id} 
                    onClick={() => setSelectedTenderId(tender.id)}
                    className="bg-zinc-900/30 hover:bg-zinc-900/60 border border-white/5 rounded-xl p-6 cursor-pointer transition-all hover:scale-[1.002] hover:border-zinc-800 flex flex-col gap-3"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">
                          {tender.organization_name || 'CPPP'}
                        </span>
                        {tender.source_portal && (
                          <span className="text-[10px] text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded-full w-fit font-semibold flex items-center gap-1">
                            <span>🌐</span> {tender.source_portal}
                          </span>
                        )}
                      </div>
                      <div className="bg-zinc-900 border border-white/10 text-zinc-300 text-[10px] px-2 py-0.5 rounded font-mono">
                        ID: {tender.tender_id}
                      </div>
                    </div>
                    <h3 className="text-base font-semibold text-white tracking-tight leading-snug hover:text-emerald-400 transition-colors font-sans">
                      {tender.title}
                    </h3>
                    <div className="flex gap-6 text-xs text-zinc-400 border-t border-white/5 pt-4 mt-2">
                      <div>Value: <span className="text-zinc-200 font-semibold">₹ {tender.tender_value || 'N/A'}</span></div>
                      <div>EMD: <span className="text-zinc-200 font-semibold">₹ {tender.emd || 'N/A'}</span></div>
                      <div>Closing Date: <span className="text-zinc-200 font-semibold">{tender.closing_date}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-zinc-500 text-sm border border-dashed border-zinc-800 rounded-xl">
                No active tenders found.
              </div>
            )}
          </main>
        </div>
      ) : (
        // ==========================================
        // DETAIL VIEW (TENDER DATA & DOWNLOADS)
        // ==========================================
        <div className="max-w-4xl mx-auto w-full px-6 py-8 flex flex-col gap-8 flex-grow">
          <button 
            onClick={() => setSelectedTenderId(null)} 
            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-200 text-sm font-medium transition-all bg-zinc-900/50 border border-white/5 px-3 py-1.5 rounded-full w-fit hover:scale-102 cursor-pointer"
          >
            ← Back to Listings
          </button>

          {tenderDetail ? (
            <div className="flex flex-col gap-8">
              
              {/* Header section */}
              <div className="border-b border-white/5 pb-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="bg-zinc-900 border border-white/10 text-emerald-400 text-xs px-3 py-1 rounded-md font-mono font-semibold">
                    Tender ID: {tenderDetail.tender.tender_id}
                  </div>
                  {tenderDetail.tender.source_portal && (
                    <div className="bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 text-xs px-3 py-1 rounded-md font-semibold flex items-center gap-1">
                      <span>🌐</span> Source Website: {tenderDetail.tender.source_portal}
                    </div>
                  )}
                </div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight font-sans">
                  {tenderDetail.tender.title}
                </h1>
                <div className="text-sm text-zinc-400">
                  Department: <strong className="text-zinc-200 font-medium">{tenderDetail.tender.department}</strong>
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-900/40 border border-white/5 rounded-xl p-5">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Estimated Value</div>
                  <div className="text-lg font-bold text-white">₹ {tenderDetail.tender.tender_value || 'N/A'}</div>
                </div>
                <div className="bg-zinc-900/40 border border-white/5 rounded-xl p-5">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">EMD Amount</div>
                  <div className="text-lg font-bold text-white">₹ {tenderDetail.tender.emd || 'N/A'}</div>
                </div>
              </div>

              {/* Timeline dates info card */}
              <div className="bg-zinc-900/20 border border-white/5 rounded-xl p-5 flex flex-col gap-2.5 text-xs text-zinc-400">
                <div className="flex justify-between">
                  <span>Bid Submission Deadline:</span>
                  <strong className="text-zinc-200 font-semibold">{tenderDetail.tender.closing_date}</strong>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-2.5">
                  <span>Bid Opening Date:</span>
                  <strong className="text-zinc-200 font-semibold">{tenderDetail.tender.bid_opening_date || 'N/A'}</strong>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-white/5 pb-2 mb-4">Description</h3>
                <div className="bg-zinc-900/20 border border-white/5 p-6 rounded-xl text-sm text-zinc-300 leading-relaxed whitespace-pre-line font-sans">
                  {tenderDetail.tender.description}
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-white/5 pb-2 mb-4">Inviting Authority</h3>
                <div className="bg-zinc-900/20 border border-white/5 p-6 rounded-xl text-sm text-zinc-300 leading-relaxed font-sans">
                  {tenderDetail.tender.contact_information}
                </div>
              </div>

              {/* Documents Metadata */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-white/5 pb-2 mb-4">Documents (Available on Official Portal)</h3>
                
                <div className="bg-zinc-900/50 border border-dashed border-zinc-800 p-4 rounded-xl text-xs text-zinc-400 leading-relaxed flex gap-3 items-start mb-4">
                  <span>ℹ️</span>
                  <div>
                    <strong>Session Protection:</strong> CPPP locks downloads to active browser sessions. To download, click the green button below, search for the Tender ID, and download directly from the official page.
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {tenderDetail.documents.length > 0 ? (
                    tenderDetail.documents.map((doc) => (
                      <div key={doc.id} className="bg-zinc-900/30 hover:bg-zinc-900/50 border border-white/5 rounded-xl px-5 py-4 flex justify-between items-center transition-all hover:border-zinc-800 text-xs">
                        <div>
                          <div className="font-semibold text-white">📄 {doc.name}</div>
                          <div className="text-xs text-zinc-500 mt-1">{doc.description || 'Official Document'}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-zinc-500 italic text-xs py-4 text-center">No documents listed.</div>
                  )}
                </div>
              </div>

              {/* Copy Tender ID & Instruction */}
              <div className="p-5 bg-zinc-900/40 border border-white/5 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold mb-1">Tender ID (Copy for search)</div>
                  <strong className="text-sm font-mono text-white tracking-wide">{tenderDetail.tender.tender_id}</strong>
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(tenderDetail.tender.tender_id);
                    alert("Tender ID copied to clipboard!");
                  }}
                  className="bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-emerald-400 font-semibold py-1.5 px-4 rounded-lg transition-all hover:scale-[1.02] cursor-pointer"
                >
                  Copy ID
                </button>
              </div>

              {/* Compliance Source Box (Rule 5) */}
              <div className="bg-yellow-500/5 border border-yellow-500/10 text-yellow-500/80 p-4 rounded-xl text-xs leading-relaxed">
                <strong>Source: Official CPPP / eProcurement Portal</strong><br />
                Please verify details and submit bids on the official portal before bid submission.
              </div>

              {/* Hidden Iframe to warm up the CPPP session in the background */}
              <iframe 
                src={getBaseUrl(tenderDetail.tender.official_detail_url)} 
                className="hidden w-0 h-0 border-0"
                title="CPPP Session Warmup"
              />

              {/* Apply / Redirection Panel */}
              <div className="bg-zinc-900/20 border border-white/5 p-6 rounded-2xl flex flex-col gap-5 relative">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1 font-sans">Apply for Tender</h4>
                    <p className="text-xs text-zinc-500">Redirect directly to the official portal page to submit your bid.</p>
                  </div>
                  <div className="flex gap-2 items-center shrink-0">
                    <button 
                      onClick={() => {
                        setShowCompanion(true);
                        setCurrentStep(0);
                        setShowBot(false);
                      }}
                      className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-white/5 font-semibold py-1.5 px-3.5 rounded-lg text-xs transition-all active:scale-[0.98] cursor-pointer flex items-center gap-1.5 justify-center"
                    >
                      <span>📖</span> Bidder Guide
                    </button>
                    <button 
                      onClick={() => {
                        setShowBot(!showBot);
                        setShowCompanion(false);
                      }}
                      className={`font-semibold py-1.5 px-3.5 rounded-lg text-xs transition-all active:scale-[0.98] cursor-pointer flex items-center gap-1.5 justify-center border ${
                        showBot 
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-bold' 
                          : 'bg-zinc-900 border-white/5 text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      <span>🤖</span> {showBot ? 'Close Bot' : 'Use Bot'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(tenderDetail.tender.tender_id);
                      window.open(portalInfo.redirectUrl, '_blank', 'noopener,noreferrer');
                    }}
                    className="flex-grow bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-xl text-xs text-center transition-all hover:scale-[1.01] cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_25px_rgba(16,185,129,0.45)]"
                  >
                    ⚡ Redirect to Direct Tender Page
                  </button>
                  {isGepnic && (
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(portalInfo.redirectUrl);
                        alert("Direct Redirection URL copied to clipboard! Paste it directly in the address bar of your logged-in portal tab.");
                      }}
                      className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-white/5 font-semibold py-3 px-5 rounded-xl text-xs transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5"
                      title="Copy Link to paste in logged-in tab (bypasses Session Expired errors)"
                    >
                      📋 Copy Link
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-zinc-500 text-sm">Loading details...</div>
          )}
        </div>
      )}

          {/* Bidding Companion Side Drawer */}
          {showCompanion && (
            <div className="fixed top-0 right-0 w-[420px] h-screen bg-zinc-950/85 backdrop-blur-xl border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-50 flex flex-col transition-all">
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/20">
                <h3 className="text-base font-bold text-white">Bidder Guide</h3>
                <button 
                  onClick={() => setShowCompanion(false)}
                  className="text-zinc-500 hover:text-zinc-300 text-lg cursor-pointer transition-all"
                >
                  ✕
                </button>
              </div>

              {/* Drawer Content */}
              <div className="p-6 flex-1 overflow-y-auto flex flex-col gap-6">
                
                {/* Step Indicators */}
                <div className="flex justify-between items-center text-xs font-semibold tracking-wider uppercase text-zinc-500">
                  <span>Step {currentStep + 1} of {biddingSteps.length}</span>
                  <span className="text-emerald-400 font-bold">{biddingSteps[currentStep].title}</span>
                </div>
                
                {/* Progress Bar */}
                <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / biddingSteps.length) * 100}%` }}
                  ></div>
                </div>


                {/* Screenshot Step Image */}
                <div className="h-[220px] bg-black/40 border border-white/5 rounded-xl overflow-hidden flex items-center justify-center relative">
                  {!imageError ? (
                    <img 
                      src={biddingSteps[currentStep].image} 
                      alt={biddingSteps[currentStep].title} 
                      className="w-full h-full object-contain z-10"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    /* Fallback indicator if image not uploaded yet */
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-zinc-900/30 text-xs text-zinc-500 z-0">
                      📸 <strong className="text-zinc-400 mb-1">No Screenshot Found</strong>
                      <span className="text-[10px] text-zinc-600">Place screenshot as:</span>
                      <code className="text-[10px] bg-zinc-950 px-1.5 py-0.5 rounded mt-1 border border-white/5 text-zinc-500">public{biddingSteps[currentStep].image}</code>
                    </div>
                  )}
                </div>

                {/* Step Description */}
                <p className="text-sm leading-relaxed text-zinc-300">
                  {formatText(biddingSteps[currentStep].desc)}
                </p>

                {/* Tip Box */}
                <div className="bg-sky-500/5 border border-sky-500/10 text-sky-400 p-4 rounded-xl text-xs leading-relaxed">
                  💡 <strong>Tip:</strong> {formatText(biddingSteps[currentStep].tip)}
                </div>
              </div>

              {/* Drawer Footer Navigation */}
              <div className="p-6 border-t border-white/5 flex gap-4 bg-zinc-950">
                <button 
                  onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                  disabled={currentStep === 0}
                  className="flex-1 py-3 px-4 rounded-xl border border-white/5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-semibold text-sm transition-all disabled:opacity-40 disabled:hover:bg-zinc-900 disabled:cursor-not-allowed cursor-pointer"
                >
                  Previous
                </button>
                <button 
                  onClick={() => {
                    if (currentStep < biddingSteps.length - 1) {
                      setCurrentStep(prev => prev + 1);
                    } else {
                      setShowCompanion(false);
                    }
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all hover:scale-[1.01] cursor-pointer"
                >
                  {currentStep === biddingSteps.length - 1 ? 'Finish' : 'Next Step'}
                </button>
              </div>

              {/* Hidden Iframe for Auto Session Extension */}
              {showCompanion && isGepnic && iframeUrl && (
                <iframe 
                  src={iframeUrl} 
                  style={{ display: 'none', width: 0, height: 0 }} 
                  title="Session Keep-Alive"
                />
              )}
            </div>
          )}

          {/* Query Bot Side Drawer */}
          {showBot && (
            <div className="fixed top-0 right-0 w-[420px] h-screen bg-zinc-950/85 backdrop-blur-xl border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-50 flex flex-col transition-all animate-slide-in">
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/20">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-emerald-400 animate-pulse">●</span>
                  <h3 className="text-base font-bold text-white">Bidding Assistant Bot</h3>
                </div>
                <button 
                  onClick={() => setShowBot(false)}
                  className="text-zinc-500 hover:text-zinc-300 text-lg cursor-pointer transition-all"
                >
                  ✕
                </button>
              </div>

              {/* Drawer Content */}
              <div className="p-6 flex-1 overflow-y-auto flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-4 flex-1 overflow-y-auto pr-1 scrollbar-thin">
                  <div className="text-[10px] text-zinc-500 font-mono self-end">
                    Tender ID: {tenderDetail.tender.tender_id}
                  </div>

                  {/* Chat Log */}
                  <div className="flex flex-col gap-4">
                    {chatHistory.map((msg, idx) => (
                      <div 
                        key={idx} 
                        className={`flex flex-col gap-1 max-w-[85%] ${
                          msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                        }`}
                      >
                        <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-semibold">
                          {msg.sender === 'user' ? 'You' : 'Bot'}
                        </span>
                        <div className={`p-3 rounded-xl text-xs leading-relaxed ${
                          msg.sender === 'user' 
                            ? 'bg-emerald-600/10 border border-emerald-500/20 text-emerald-300 rounded-tr-none' 
                            : 'bg-zinc-900 border border-white/5 text-zinc-300 rounded-tl-none'
                        }`}>
                          <div className="whitespace-pre-line">{msg.text}</div>
                          {msg.pdf && (
                            <div className="mt-2.5 pt-2.5 border-t border-white/5 flex flex-col gap-1 text-[10px]">
                              <div className="flex items-center gap-1.5 text-zinc-400 font-medium">
                                <span>📄</span>
                                <span className="truncate max-w-[200px]" title={msg.pdf}>{msg.pdf}</span>
                              </div>
                              <a 
                                href={`/manuals/${msg.pdf}`} 
                                download
                                className="text-emerald-400 hover:text-emerald-300 font-bold underline cursor-pointer flex items-center gap-1 mt-1"
                              >
                                📥 Download Official PDF Manual
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Questions Suggestions */}
                <div className="flex flex-wrap gap-1.5 border-t border-white/5 pt-4">
                  {quickQuestions.map((qText, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAskQuestion(qText)}
                      className="bg-zinc-900 hover:bg-zinc-800 text-[10px] text-zinc-400 border border-white/5 py-1.5 px-3 rounded-full transition-all active:scale-[0.98] cursor-pointer"
                    >
                      {qText}
                    </button>
                  ))}
                </div>
              </div>

              {/* Drawer Footer Input Field */}
              <div className="p-6 border-t border-white/5 bg-zinc-950 flex gap-2">
                <input 
                  type="text"
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAskQuestion(userQuery);
                    }
                  }}
                  placeholder="Ask eligibility, EMD, value, deadlines..."
                  className="flex-1 bg-zinc-900/60 border border-white/5 rounded-xl py-3 px-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-700 transition-all font-sans"
                />
                <button 
                  onClick={() => handleAskQuestion(userQuery)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-5 rounded-xl text-xs transition-all active:scale-[0.98] cursor-pointer"
                >
                  Send
                </button>
            </div>
          </div>
        )}
      </div>
  );
}

export default App;