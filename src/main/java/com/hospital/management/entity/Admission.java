package com.hospital.management.entity;

import com.hospital.management.enums.AdmissionStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "admissions")
@Getter
@Setter
public class Admission extends BaseEntity {

    @Column(name = "admission_number", unique = true, nullable = false)
    private String admissionNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "service_id", nullable = false)
    private Service service;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "attending_doctor_id", nullable = false)
    private Staff attendingDoctor;

    @Column(name = "admission_date", nullable = false)
    private LocalDateTime admissionDate;

    @Column(name = "discharge_date")
    private LocalDateTime dischargeDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private AdmissionStatus status = AdmissionStatus.ADMITTED;

    @Column(name = "room_number")
    private String roomNumber;

    @Column(name = "bed_number")
    private String bedNumber;

    @Column(name = "admission_reason", length = 1000)
    private String admissionReason;

    @Column(name = "diagnosis", length = 1000)
    private String diagnosis;

    @Column(name = "treatment_plan", length = 2000)
    private String treatmentPlan;

    @Column(name = "discharge_summary", length = 2000)
    private String dischargeSummary;

    @Column(name = "discharge_instructions", length = 2000)
    private String dischargeInstructions;

    @Column(name = "daily_room_charge")
    private Double dailyRoomCharge;

    @Column(name = "total_charges")
    private Double totalCharges;

    @Column(name = "is_insurance_covered")
    private Boolean isInsuranceCovered = false;

    @OneToOne(mappedBy = "admission", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Billing billing;
}
