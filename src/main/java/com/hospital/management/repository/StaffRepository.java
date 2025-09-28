package com.hospital.management.repository;

import com.hospital.management.entity.Staff;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StaffRepository extends JpaRepository<Staff, Long> {

    Optional<Staff> findByEmployeeNumber(String employeeNumber);

    List<Staff> findBySpecialization(String specialization);

    List<Staff> findByIsAvailableTrue();

    List<Staff> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(
            String firstName, String lastName);

    @Query("SELECT s FROM Staff s JOIN s.services serv WHERE serv.id = :serviceId")
    List<Staff> findByServiceId(@Param("serviceId") Long serviceId);

    @Query("SELECT s FROM Staff s WHERE s.isAvailable = true AND " +
           "EXISTS (SELECT serv FROM s.services serv WHERE serv.id = :serviceId)")
    List<Staff> findAvailableStaffByServiceId(@Param("serviceId") Long serviceId);
}
