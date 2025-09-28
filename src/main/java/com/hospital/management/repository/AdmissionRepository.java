package com.hospital.management.repository;

import com.hospital.management.entity.Admission;
import com.hospital.management.enums.AdmissionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AdmissionRepository extends JpaRepository<Admission, Long> {

    Optional<Admission> findByAdmissionNumber(String admissionNumber);

    List<Admission> findByPatientId(Long patientId);

    List<Admission> findByServiceId(Long serviceId);

    List<Admission> findByAttendingDoctorId(Long doctorId);

    List<Admission> findByStatus(AdmissionStatus status);

    List<Admission> findByAdmissionDateBetween(LocalDateTime start, LocalDateTime end);

    @Query("SELECT a FROM Admission a WHERE a.status = 'ADMITTED' AND a.roomNumber = :roomNumber")
    List<Admission> findCurrentAdmissionsByRoom(@Param("roomNumber") String roomNumber);

    @Query("SELECT COUNT(a) FROM Admission a WHERE a.service.id = :serviceId AND a.status = 'ADMITTED'")
    Long countCurrentAdmissionsByService(@Param("serviceId") Long serviceId);

    @Query("SELECT a FROM Admission a WHERE a.patient.id = :patientId AND a.status = 'ADMITTED'")
    Optional<Admission> findCurrentAdmissionByPatient(@Param("patientId") Long patientId);
}
