export const projects = [
  {
    id: "admissions",
    area: "University admissions",
    title: "Admission Application",
    kind: "Professional experience",
    visual: "admissions",
    publicUrl: "https://admissions.sgub.edu.lb/",
    overview: "The online admissions portal for Saint George University of Beirut (SGUB). Prospective students use it to apply, submit supporting materials where required, and receive next steps by email.",
    challenge: "Application requirements vary by program. Applicants need a clear place to start and submit their information, while the admissions team needs to review each application with its supporting materials and track its progress.",
    contribution: "Charbel built the online application submission flow, document uploads, and staff review workflows for tracking applications as they move through admissions.",
    workflow: [
      {
        title: "Create an applicant account",
        description: "Applicants register with an email address and sign in to start. The portal also lets them resend a verification email or reset their password.",
      },
      {
        title: "Complete the application",
        description: "Applicants complete the online form and use their program’s guidance to prepare academic records, identity documents, and test results.",
      },
      {
        title: "Provide supporting documents",
        description: "The portal accepts uploads where the program requires them. For example, residency and fellowship applicants upload exam reports and payment receipts through the portal.",
      },
      {
        title: "Review submissions",
        description: "Admissions staff can review submitted application details alongside their documents and track each file through review.",
      },
      {
        title: "Follow up by email",
        description: "Applicants receive instructions and updates after submission. For programs that use interviews, the university contacts shortlisted applicants by email.",
      },
    ],
    outcome: "The portal gives applicants an online starting point and connects the information they submit with the work the admissions team does to review it.",
    benefits: [
      {
        audience: "Applicants",
        description: "Create an account, submit an application, provide the files requested by the program, and know where to look for next steps.",
      },
      {
        audience: "Admissions staff",
        description: "Review the submitted information and supporting documents together, and keep track of where each file stands.",
      },
    ],
  },
  {
    id: "student-services",
    area: "University operations",
    title: "Student Hub",
    kind: "Professional experience",
    visual: "student-hub",
    overview: "A university platform that brings academic records, course evaluations, registrar services, and financial requests into one place for students and staff.",
    challenge: "Students need to move between academic information, campus tools, and university processes throughout a term. Faculty and staff also need different views of the same processes so they can review requests, record decisions, and manage access.",
    contribution: "Charbel built Student Hub end to end, from the academic portal and student-facing forms to the staff review queues and admin dashboard. He connected the platform to university sign-in, student information records, and campus services.",
    capabilities: [
      {
        title: "Academic portal",
        description: "Students can review their academic profile, registered courses, credits, class schedule, syllabi, assessment results, GPA history, and progress against course learning outcomes.",
      },
      {
        title: "Registrar forms",
        description: "Students can submit and track requests for certificates and transcripts, reactivation, withdrawal, authorization, and changes to their major, minor, or emphasis.",
      },
      {
        title: "Grade reviews",
        description: "Students can request a review of an assessment and follow its status. Instructors and academic approvers have their own views for reviewing requests and recording decisions.",
      },
      {
        title: "Deferred tuition payments",
        description: "Eligible students can propose a payment schedule based on their outstanding balance and program deadlines, save a draft, and submit it for review. Staff can record recommendations and decisions, with approved applications available to Finance.",
      },
      {
        title: "Evaluations and campus tools",
        description: "Students can complete pre-course, post-course, and course evaluations, see academic dates and campus events, preview university email, and open Moodle, Teams, and IT support.",
      },
      {
        title: "Administration",
        description: "Administrators can manage users and permissions, review form activity, and configure settings for grade reviews and deferred payments.",
      },
    ],
    outcome: "Student Hub gives students a single starting point for everyday academic tasks and gives university teams a way to handle requests that pass through several departments.",
    benefits: [
      {
        audience: "Students",
        description: "Check academic progress, complete evaluations, submit official requests, and revisit their status from one account.",
      },
      {
        audience: "Faculty and staff",
        description: "See the requests assigned to their role and record reviews or decisions alongside the relevant details and request history.",
      },
      {
        audience: "University administrators",
        description: "Manage access and update workflow settings, including program-specific payment rules, while monitoring activity from the dashboard.",
      },
    ],
    stack: ["React", "TypeScript", "ASP.NET Core", "SQL Server"],
  },
  {
    id: "installments",
    area: "Finance workflows",
    title: "Installment request module",
    kind: "Professional experience",
    visual: "installments",
    overview: "Applicants propose payment dates and amounts, and staff review the schedule and record a decision.",
    challenge: "Applicants needed a way to propose installment schedules. Staff needed dates and amounts in a consistent format so they could assess the proposal and record their decision against the request.",
    contribution: "Charbel built the proposal form and its date and amount validation, along with the staff screens for reviewing requests and recording decisions.",
    workflow: [
      {
        title: "Propose a payment schedule",
        description: "Applicants enter the amount and proposed date for each installment in a guided request form.",
      },
      {
        title: "Check and submit the proposal",
        description: "The form checks dates and amounts so applicants can correct invalid entries before submitting.",
      },
      {
        title: "Review and record a decision",
        description: "Staff review the proposed schedule and record their decision. Applicants can follow the status of their request.",
      },
    ],
    outcome: "Staff can review the proposed dates and amounts together and keep the decision with the request. Applicants can check where the request stands.",
  },
  {
    id: "service-desk",
    area: "Internal support",
    title: "Service desk",
    kind: "Professional experience",
    visual: "support",
    overview: "Staff handle support tickets and reservations in one workspace with live updates and email notifications.",
    challenge: "Staff needed a shared view of support tickets and reservation requests. They also needed to see what had changed and which requests still needed attention.",
    contribution: "Charbel built the ticket and reservation workflows and added live updates in the workspace and email notifications for request activity.",
    workflow: [
      {
        title: "Submit the right type of request",
        description: "Users can raise a support ticket or submit a reservation request through the service desk.",
      },
      {
        title: "Handle requests in one workspace",
        description: "Staff can see both types of requests in the shared workspace and focus on those that still need attention.",
      },
      {
        title: "Follow request activity",
        description: "Live updates show changes in the workspace as they happen, and email notifications communicate request activity.",
      },
    ],
    outcome: "Staff can manage tickets and reservations together and see changes as they happen.",
  },
];
