package com.hospital.management.repository;

import com.hospital.management.entity.Billing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface BillingRepository extends JpaRepository<Billing, Long> {

    Optional<Billing> findByBillNumber(String billNumber);

    List<Billing> findByPatientId(Long patientId);

    List<Billing> findByPaymentStatus(String paymentStatus);

    List<Billing> findByBillDateBetween(LocalDate startDate, LocalDate endDate);

    @Query("SELECT b FROM Billing b WHERE b.outstandingAmount > 0")
    List<Billing> findUnpaidBills();

    @Query("SELECT b FROM Billing b WHERE b.dueDate < CURRENT_DATE AND b.paymentStatus != 'PAID'")
    List<Billing> findOverdueBills();

    @Query("SELECT SUM(b.totalAmount) FROM Billing b WHERE b.billDate BETWEEN :startDate AND :endDate")
    Double getTotalRevenueByDateRange(@Param("startDate") LocalDate startDate,
                                    @Param("endDate") LocalDate endDate);

    @Query("SELECT SUM(b.outstandingAmount) FROM Billing b WHERE b.paymentStatus != 'PAID'")
    Double getTotalOutstandingAmount();
}
