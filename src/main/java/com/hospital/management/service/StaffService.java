package com.hospital.management.service;

import com.hospital.management.entity.Staff;
import com.hospital.management.repository.StaffRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class StaffService {

    private final StaffRepository staffRepository;

    public Staff createStaff(Staff staff) {
        if (staff.getEmployeeNumber() == null || staff.getEmployeeNumber().isEmpty()) {
            staff.setEmployeeNumber(generateEmployeeNumber());
        }
        return staffRepository.save(staff);
    }

    public Optional<Staff> findById(Long id) {
        return staffRepository.findById(id);
    }

    public Optional<Staff> findByEmployeeNumber(String employeeNumber) {
        return staffRepository.findByEmployeeNumber(employeeNumber);
    }

    public List<Staff> findAllStaff() {
        return staffRepository.findAll();
    }

    public List<Staff> findAvailableStaff() {
        return staffRepository.findByIsAvailableTrue();
    }

    public List<Staff> findBySpecialization(String specialization) {
        return staffRepository.findBySpecialization(specialization);
    }

    public Staff updateStaff(Staff staff) {
        return staffRepository.save(staff);
    }

    public void deleteStaff(Long id) {
        staffRepository.deleteById(id);
    }

    private String generateEmployeeNumber() {
        return "EMP" + System.currentTimeMillis() + UUID.randomUUID().toString().substring(0, 4).toUpperCase();
    }
}
