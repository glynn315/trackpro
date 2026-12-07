/**
 * Legal & compliance copy rendered by components/legal/LegalPage.tsx.
 * A block is a paragraph, a bulleted list, or a sub-heading.
 */

export type LegalBlock =
  | { type: "p"; text: string; link?: { label: string; href: string } }
  | { type: "list"; items: readonly string[] }
  | { type: "h3"; text: string };

export type LegalSection = { heading?: string; blocks: readonly LegalBlock[] };

export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  lastUpdated?: string;
  sections: readonly LegalSection[];
};

const p = (text: string): LegalBlock => ({ type: "p", text });
const list = (...items: string[]): LegalBlock => ({ type: "list", items });
const h3 = (text: string): LegalBlock => ({ type: "h3", text });

export const privacyPolicy: LegalDoc = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  description: "How TrackPro collects, uses, stores, and protects your personal information.",
  lastUpdated: "August 2026",
  sections: [
    {
      blocks: [
        p("At TrackPro, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect your data when you use our products and services."),
        p("We may collect the following information:"),
        list("Customer name", "Company name", "Contact number", "Email address", "Vehicle information", "GPS device information", "Vehicle location data", "Billing information"),
        p("Your information is used to:"),
        list("Activate your GPS device", "Provide GPS tracking services", "Monitor fleet performance", "Provide customer support", "Process payments", "Improve our services", "Send important service notifications"),
      ],
    },
    {
      heading: "Data Security",
      blocks: [p("We implement reasonable administrative, technical, and physical safeguards to protect your information from unauthorized access, alteration, or disclosure.")],
    },
    {
      heading: "Sharing of Information",
      blocks: [
        p("TrackPro does not sell or rent customer information. We may disclose information only:"),
        list("When required by law", "With your written authorization", "To authorized service providers necessary to operate our services"),
      ],
    },
    {
      heading: "Customer Responsibility",
      blocks: [p("Customers are responsible for protecting their account credentials and notifying TrackPro immediately of any unauthorized access.")],
    },
  ],
};

export const termsOfService: LegalDoc = {
  slug: "terms-of-service",
  title: "Terms of Service",
  description: "The terms that apply when you purchase or use any TrackPro product or subscription.",
  sections: [
    { blocks: [p("By purchasing or using any TrackPro product or subscription, you agree to the following terms.")] },
    {
      heading: "Services",
      blocks: [
        p("TrackPro provides:"),
        list("GPS Tracking", "Fleet Monitoring", "Mobile and Web Platform Access", "Installation Services", "Technical Support", "Optional Value-Added Services"),
      ],
    },
    {
      heading: "Customer Responsibilities",
      blocks: [
        p("Customers agree to:"),
        list("Provide accurate information.", "Use the service only for lawful purposes.", "Maintain active subscription payments.", "Protect account credentials."),
      ],
    },
    {
      heading: "Subscription",
      blocks: [
        p("Monthly subscriptions cover:"),
        list("GPS platform access", "Cloud server", "IoT connectivity (as applicable)", "Software updates", "Technical support based on the selected plan"),
        p("Failure to pay may result in temporary suspension of platform access until the account is brought current."),
      ],
    },
    {
      heading: "Prohibited Use",
      blocks: [
        p("Customers may not:"),
        list("Modify or tamper with the GPS device.", "Attempt unauthorized access to the platform.", "Use the system for illegal activities.", "Remove or alter device identification labels."),
      ],
    },
    {
      heading: "Limitation of Liability",
      blocks: [
        p("TrackPro provides monitoring tools to assist customers in vehicle management. While we strive for reliable operation, GPS accuracy and communications may be affected by factors beyond our control, including satellite availability, cellular network coverage, environmental conditions, or intentional interference. TrackPro is not liable for indirect, incidental, or consequential damages resulting from service interruptions or misuse."),
      ],
    },
  ],
};

export const warrantyPolicy: LegalDoc = {
  slug: "warranty-policy",
  title: "Warranty Policy",
  description: "What TrackPro's limited hardware and installation warranty covers, and how to make a claim.",
  sections: [
    { blocks: [p("TrackPro provides a limited warranty covering manufacturing defects under normal use.")] },
    {
      heading: "Hardware Warranty",
      blocks: [list("GPS Devices: 1 Year", "Add-ons: 1 Year (unless otherwise specified)")],
    },
    {
      heading: "Warranty Covers",
      blocks: [list("Manufacturing defects", "Internal hardware failure", "Factory component malfunction")],
    },
    {
      heading: "Warranty Does Not Cover",
      blocks: [
        list(
          "Physical damage",
          "Water damage (unless the product is rated waterproof and used within its specifications)",
          "Fire or flood damage",
          "Electrical surges or improper wiring",
          "Unauthorized repairs or modifications",
          "Accidental damage",
          "Theft or loss of the device"
        ),
      ],
    },
    {
      heading: "Installation Warranty",
      blocks: [p("Professional installation workmanship is covered for 90 days from the installation date, provided the wiring has not been altered by unauthorized persons.")],
    },
    {
      heading: "Warranty Procedure",
      blocks: [p("Customers should contact TrackPro before removing or returning any equipment. Products may be inspected to determine warranty eligibility. Repair or replacement will be provided at TrackPro's discretion for covered defects.")],
    },
  ],
};

export const serviceAgreement: LegalDoc = {
  slug: "service-agreement",
  title: "Service Agreement",
  description: "The agreement governing the use of TrackPro GPS Tracking Services.",
  sections: [
    { blocks: [p("This Service Agreement governs the use of TrackPro GPS Tracking Services.")] },
    {
      heading: "Included Services",
      blocks: [
        p("Depending on your subscription plan, services may include:"),
        list("GPS Tracking Platform", "Mobile Application", "Web Dashboard", "Real-Time Tracking", "Route History", "Geofencing", "Reports", "Software Updates"),
      ],
    },
    {
      heading: "Subscription Plans",
      blocks: [
        h3("Basic Plan"),
        list("Platform Access", "Standard Reports", "Business-Hours Technical Support"),
        h3("Premium Plan"),
        p("Includes Basic features plus:"),
        list("Priority Support", "Advanced Reports", "Multi-Branch Management", "Quarterly Fleet Reviews", "Additional Administrator Accounts"),
        h3("Enterprise Plan"),
        p("Includes Premium features plus:"),
        list("Dedicated Account Manager", "SLA Support", "API Integration", "Custom Reports", "Monthly Fleet Reviews", "On-Site Assistance"),
      ],
    },
    {
      heading: "Customer Responsibilities",
      blocks: [
        p("Customers agree to:"),
        list(
          "Keep subscription payments current.",
          "Use the equipment according to the installation guidelines.",
          "Report issues promptly.",
          "Allow TrackPro reasonable access for troubleshooting when required."
        ),
      ],
    },
    {
      heading: "Service Availability",
      blocks: [
        p("TrackPro aims to provide reliable platform access and technical support. However, service availability may be affected by internet connectivity, cellular network coverage, power interruptions, satellite conditions, scheduled maintenance, or other factors beyond our reasonable control."),
      ],
    },
    {
      heading: "Termination",
      blocks: [
        p("TrackPro may suspend or terminate services for:"),
        list("Non-payment", "Fraudulent activity", "Violation of these terms", "Misuse of the platform"),
        p("Service may be restored after outstanding issues have been resolved."),
      ],
    },
  ],
};

export const returnAndRefundPolicy: LegalDoc = {
  slug: "return-and-refund-policy",
  title: "Return and Refund Policy",
  description: "TrackPro’s eligibility, procedures, and timelines for returns, replacements, and refunds.",
  sections: [
    {
      blocks: [
        p("TrackPro GPS Tracking Solutions is committed to providing reliable GPS tracking devices, fleet management solutions, and professional installation services. This policy outlines the conditions and procedures for requesting product returns, replacements, and refunds."),
      ],
    },
    {
      heading: "Return Eligibility",
      blocks: [
        p("Customers may request a return, replacement, or refund under the following circumstances:"),
        list(
          "The product has a manufacturing defect.",
          "The product is defective or non-functional upon delivery.",
          "An incorrect product was delivered.",
          "The product received does not match the confirmed order or advertised specifications.",
          "The product was damaged during delivery.",
          "Other circumstances covered by applicable Philippine consumer protection laws.",
        ),
        p("Customers are encouraged to report delivery-related concerns within seven (7) calendar days from receipt of the product. This reporting period does not limit the customer's applicable statutory or warranty rights."),
      ],
    },
    {
      heading: "Return Requirements",
      blocks: [
        p("Customers requesting a return should provide the following:"),
        list(
          "Proof of purchase, Sales Invoice, or Order Reference Number.",
          "Customer name and contact information.",
          "Product model and IMEI or serial number, where applicable.",
          "Reason for requesting a return or refund.",
          "Photographs or videos showing the reported issue, if available.",
          "Original accessories and packaging, where reasonably available.",
        ),
        p("Products may be subject to technical inspection to determine the cause of the reported issue and the appropriate resolution."),
      ],
    },
    {
      heading: "Non-Returnable and Non-Refundable Conditions",
      blocks: [
        p("Returns or refunds may be declined under the following circumstances, subject to applicable consumer protection laws:"),
        list(
          "Change of mind after purchasing a correctly supplied and non-defective product.",
          "Damage caused by customer misuse, negligence, or accidents.",
          "Damage caused by improper installation performed by unauthorized persons.",
          "Unauthorized repairs or modifications that caused the reported defect.",
          "Damage caused by electrical surges, fire, flooding, or environmental exposure beyond the product's specifications.",
          "Lost or stolen products.",
          "Incorrect product selection by the customer when accurate product information was provided.",
          "Customized or special-order products that conform to the agreed specifications.",
        ),
        p("These conditions do not exclude remedies for defective, misrepresented, or incorrectly supplied products."),
      ],
    },
    {
      heading: "Hardware Warranty",
      blocks: [
        list(
          "GPS Devices: One (1) year.",
          "Add-ons and Accessories: One (1) year, unless otherwise specified.",
          "Professional Installation Workmanship: Ninety (90) days from the installation date.",
        ),
        p("Hardware defects reported during the applicable warranty period will be evaluated in accordance with the TrackPro Warranty Policy and applicable Philippine laws."),
      ],
    },
    {
      heading: "Installation and Service Fees",
      blocks: [
        p("Installation, mobilization, home service, and other service fees are generally non-refundable once the agreed services have been properly completed."),
        p("However, customers may be entitled to corrective services, partial refunds, or full refunds where services were not performed, were improperly performed, or failed to comply with the agreed service requirements."),
        p("Customers should contact TrackPro before removing or disconnecting installed equipment."),
      ],
    },
    {
      heading: "Subscription and Digital Services",
      blocks: [
        p("Subscription and digital services include:"),
        list(
          "GPS Tracking Platform Subscription",
          "Platform License and Account Activation",
          "SIM Card Activation and Connectivity",
          "Mobile Data Allocation",
          "Video Bandwidth Packages",
          "Additional Digital Services",
        ),
        p("Fees for services that have already been properly activated, delivered, or consumed are generally non-refundable."),
        p("Refund requests may be considered under the following circumstances:"),
        list(
          "Duplicate payments.",
          "Incorrect billing or overpayment.",
          "Payment for services that were not activated or delivered.",
          "Unauthorized transactions, subject to verification.",
          "Failure to provide the contracted service.",
          "Other circumstances required by applicable laws.",
        ),
        p("Unused prepaid services and early subscription termination requests will be evaluated according to the applicable subscription terms or signed Service Agreement, subject to statutory consumer rights."),
      ],
    },
    {
      heading: "Order Cancellation",
      blocks: [
        p("Customers may request cancellation before an order has been shipped, installed, activated, or otherwise fulfilled."),
        p("Orders that have already been processed, shipped, customized, or activated will be evaluated based on their fulfillment status, applicable agreements, and consumer protection laws."),
        p("Any applicable and legally permissible cancellation charges must be disclosed to the customer."),
      ],
    },
    {
      heading: "Return and Refund Procedure",
      blocks: [
        h3("Step 1 — Submit a Request"),
        p("Contact TrackPro GPS Tracking Solutions through its official customer support channels and provide the required purchase and product information."),
        h3("Step 2 — Initial Assessment"),
        p("TrackPro will review the request and may provide troubleshooting instructions or request additional information."),
        h3("Step 3 — Return Authorization"),
        p("If a physical inspection is necessary, TrackPro will provide instructions for returning the product or arranging an authorized technical inspection."),
        h3("Step 4 — Product Inspection"),
        p("The returned product will be inspected to determine the reported issue, warranty eligibility, and appropriate resolution."),
        h3("Step 5 — Resolution"),
        p("Depending on the circumstances and applicable consumer rights, TrackPro may provide:"),
        list(
          "Product repair.",
          "Product replacement.",
          "Full refund.",
          "Partial refund.",
          "Corrective installation or service.",
          "Account or billing adjustment.",
        ),
      ],
    },
    {
      heading: "Refund Processing Period",
      blocks: [
        p("TrackPro aims to acknowledge return and refund requests within one (1) to three (3) business days."),
        p("Approved refunds will generally be initiated within seven (7) to fourteen (14) business days following approval, or sooner where required by applicable law."),
        p("Additional processing time may apply depending on the customer's bank, payment gateway, or payment service provider."),
        p("Refunds will normally be issued through the original payment method or another mutually agreed payment method."),
      ],
    },
    {
      heading: "Return Shipping and Transportation Costs",
      blocks: [
        p("TrackPro will cover reasonable return shipping or transportation costs for verified defective, damaged, or incorrectly supplied products for which TrackPro is responsible."),
        p("For other approved returns, transportation costs will be determined according to the circumstances and communicated to the customer before the return is processed."),
      ],
    },
    {
      heading: "Business and Enterprise Customers",
      blocks: [
        p("Bulk orders, fleet installations, customized solutions, and enterprise subscriptions may be subject to additional return, cancellation, and refund conditions stated in the approved quotation, purchase order, or signed Service Agreement."),
        p("Such conditions shall not override mandatory rights provided under applicable Philippine laws."),
      ],
    },
    {
      heading: "Consumer Protection",
      blocks: [
        p("This policy shall be interpreted in accordance with applicable Philippine laws, including the Consumer Act of the Philippines (Republic Act No. 7394), the Internet Transactions Act of 2023 (Republic Act No. 11967), and their applicable implementing rules and regulations."),
        p("Nothing in this policy shall restrict or waive the customer's statutory consumer rights."),
      ],
    },
    {
      heading: "Contact Information",
      blocks: [
        h3("TrackPro GPS Tracking Solutions"),
        p("Address: Brgy. New Ilo-Ilo, Tantangan, South Cotabato 9510, Philippines"),
        p("Contact Number: 0935-695-8211 / 0960-864-9141"),
        p("Email: trackproph@gmail.com"),
        { type: "p", text: "Website: ", link: { label: "www.trackprotracking.com", href: "http://www.trackprotracking.com/" } },
        p("Business Hours: Monday to Saturday, 8:00 AM – 6:00 PM"),
        p("For return, replacement, and refund requests, please contact our official customer support channels."),
      ],
    },
  ],
};

export const legalDocs = [
  privacyPolicy,
  termsOfService,
  warrantyPolicy,
  returnAndRefundPolicy,
  serviceAgreement,
] as const;

export const faqs: readonly { q: string; a: readonly LegalBlock[] }[] = [
  {
    q: "How much is GPS installation?",
    a: [
      p("Our GPS hardware packages start at ₱3,899, depending on the GPS model, vehicle type, and installation requirements. Every package includes the GPS device, IoT SIM card, professional installation, installation materials, device activation, system configuration, testing, and user orientation."),
      p("Note: A monthly subscription is required to access the GPS tracking platform and cloud services."),
    ],
  },
  {
    q: "Is there a monthly subscription?",
    a: [
      p("Yes. All TrackPro GPS devices require an active monthly subscription to access our cloud-based GPS tracking platform, mobile app, web dashboard, technical support, and software updates."),
      p("Our subscription plans include:"),
      list("Basic – ₱299/month", "Standard – ₱599/month", "Premium – ₱999/month", "Enterprise – ₱1,299/month"),
    ],
  },
  {
    q: "What's included in the Basic Plan?",
    a: [
      p("The Basic Plan includes everything you need for everyday vehicle tracking and monitoring."),
      list("GPS Platform Access", "Mobile App", "Speed Monitoring", "Annual Platform Updates", "Initial User Training"),
    ],
  },
  {
    q: "Can I upgrade from Basic to Premium?",
    a: [p("Yes. You can upgrade your subscription at any time as your business grows. Upgrading provides access to additional features such as advanced reports, priority technical support, multi-branch fleet management, and more.")],
  },
  {
    q: "What happens if I miss a payment?",
    a: [p("If your subscription payment becomes overdue, your platform access may be temporarily suspended until your account is settled. Once payment is received, your service will be restored. If you anticipate a payment issue, please contact our support team so we can discuss available options.")],
  },
  {
    q: "Can you install nationwide?",
    a: [p("Yes. TrackPro provides installation services and technical support across the Philippines through our installation team and service partners. Contact us to confirm service availability in your area.")],
  },
  {
    q: "Is the device waterproof?",
    a: [p("It depends on the GPS model. Some TrackPro devices, such as our magnetic and asset trackers, are designed with IP67-rated waterproof protection, while hard-wired vehicle trackers are intended for installation inside the vehicle where they are protected from direct exposure. Our team will recommend the most suitable model based on your application.")],
  },
  {
    q: "Can the engine be turned off remotely?",
    a: [p("Yes, selected GPS models support remote engine immobilization when a compatible relay is installed. This feature is intended to help prevent unauthorized vehicle use and assist with vehicle recovery. It should always be used responsibly and only when it is safe to do so.")],
  },
  {
    q: "Does it work with Globe, Smart, and DITO?",
    a: [p("Yes. Our GPS solutions are compatible with major Philippine mobile networks, including Globe, Smart, and DITO, depending on the GPS model and SIM configuration. We also offer IoT SIM solutions designed for reliable GPS connectivity.")],
  },
  {
    q: "Do you support fleet vehicles?",
    a: [p("Absolutely. Our GPS platform is designed to support businesses managing multiple vehicles, from small fleets to large enterprise operations. Features include fleet monitoring, route history, driver management, reports, geofencing, alerts, and fleet performance analytics.")],
  },
  {
    q: "Can you provide solutions for government agencies?",
    a: [p("Yes. TrackPro offers GPS tracking and fleet management solutions for government offices, local government units (LGUs), and public-sector fleets. Our platform supports centralized vehicle monitoring, reporting, asset management, and scalable deployment for multiple vehicles. We can also provide technical proposals and customized quotations based on your operational requirements.")],
  },
];
