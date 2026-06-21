package com.digitalqueue.entity;

public enum DomainType {

    HOSPITAL("Hospital", "🏥", "OPD, Pharmacy, Lab, Emergency"),
    GOVERNMENT_OFFICE("Government Office", "🏛️", "Aadhaar, Passport, Certificate, License"),
    BANK("Bank", "🏦", "Account Opening, Loan, Cash, Enquiry"),
    POST_OFFICE("Post Office", "📮", "Parcel, Money Order, Savings, Speed Post"),
    RAILWAY_STATION("Railway Station", "🚉", "Ticket Booking, Enquiry, Refund"),
    UNIVERSITY("University", "🎓", "Admission, Exam, Certificate, Fee"),
    TEMPLE("Temple", "🛕", "Darshan, Prasad, Special Puja, Donation"),
    COURT("Court", "⚖️", "Filing, Hearing, Document Verification"),
    MUNICIPALITY("Municipality Office", "🏗️", "Birth Certificate, Tax, Building Plan, Complaint"),
    ELECTRICITY_OFFICE("Electricity Office", "⚡", "New Connection, Bill, Complaint, Meter"),
    WATER_AUTHORITY("Water Authority", "💧", "New Connection, Bill, Complaint, Repair"),
    SUPERMARKET("Supermarket / Store", "🛒", "Billing Counter, Customer Service, Returns"),
    TELECOM_OFFICE("Telecom Office", "📡", "SIM, Broadband, Complaint, Recharge"),
    INSURANCE_OFFICE("Insurance Office", "🛡️", "Policy, Claim, Renewal, Enquiry"),
    REGIONAL_TRANSPORT("RTO Office", "🚗", "DL, RC, Permit, NOC"),
    POLICE_STATION("Police Station", "👮", "FIR, Complaint, Verification, NOC"),
    TAX_OFFICE("Tax / Revenue Office", "🧾", "Filing, Refund, Assessment, Certificate"),
    EMPLOYMENT_OFFICE("Employment Office", "💼", "Registration, Job Fair, Certificate, Enquiry"),
    CUSTOM("Custom / Other", "🏢", "General Queue Management");

    private final String displayName;
    private final String icon;
    private final String services;

    DomainType(String displayName, String icon, String services) {
        this.displayName = displayName;
        this.icon = icon;
        this.services = services;
    }

    public String getDisplayName() { return displayName; }
    public String getIcon()        { return icon; }
    public String getServices()    { return services; }
}
