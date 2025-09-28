package com.hospital.management.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "billing")
@Getter
@Setter
public class Billing extends BaseEntity {

    @Column(name = "bill_number", unique = true, nullable = false)
    private String billNumber;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "admission_id")
    private Admission admission;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @Column(name = "bill_date", nullable = false)
    private LocalDate billDate;

    @Column(name = "due_date")
    private LocalDate dueDate;

    @Column(name = "consultation_charges")
    private Double consultationCharges = 0.0;

    @Column(name = "room_charges")
    private Double roomCharges = 0.0;

    @Column(name = "medication_charges")
    private Double medicationCharges = 0.0;

    @Column(name = "lab_charges")
    private Double labCharges = 0.0;

    @Column(name = "procedure_charges")
    private Double procedureCharges = 0.0;

    @Column(name = "other_charges")
    private Double otherCharges = 0.0;

    @Column(name = "subtotal")
    private Double subtotal = 0.0;

    @Column(name = "tax_amount")
    private Double taxAmount = 0.0;

    @Column(name = "discount_amount")
    private Double discountAmount = 0.0;

    @Column(name = "total_amount")
    private Double totalAmount = 0.0;

    @Column(name = "paid_amount")
    private Double paidAmount = 0.0;

    @Column(name = "outstanding_amount")
    private Double outstandingAmount = 0.0;

    @Column(name = "payment_status")
    private String paymentStatus = "PENDING"; // PENDING, PARTIAL, PAID, OVERDUE

    @Column(name = "payment_method")
    private String paymentMethod; // CASH, CARD, INSURANCE, BANK_TRANSFER

    @Column(name = "insurance_claim_number")
    private String insuranceClaimNumber;

    @Column(name = "insurance_approved_amount")
    private Double insuranceApprovedAmount = 0.0;

    @Column(name = "payment_date")
    private LocalDateTime paymentDate;

    @Column(name = "notes", length = 1000)
    private String notes;

    public void calculateTotals() {
        this.subtotal = consultationCharges + roomCharges + medicationCharges +
                       labCharges + procedureCharges + otherCharges;
        this.totalAmount = subtotal + taxAmount - discountAmount;
        this.outstandingAmount = totalAmount - paidAmount;
    }
}
