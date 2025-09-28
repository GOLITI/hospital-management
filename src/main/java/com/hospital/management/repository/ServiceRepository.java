package com.hospital.management.repository;

import com.hospital.management.entity.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {

    List<Service> findByNameContainingIgnoreCase(String name);

    List<Service> findByLocation(String location);

    @Query("SELECT s FROM Service s WHERE s.headOfService.id = :staffId")
    List<Service> findByHeadOfServiceId(@Param("staffId") Long staffId);

    @Query("SELECT s FROM Service s JOIN s.staff st WHERE st.id = :staffId")
    List<Service> findByStaffId(@Param("staffId") Long staffId);

    @Query("SELECT s FROM Service s WHERE s.capacity > 0")
    List<Service> findAvailableServices();
}
