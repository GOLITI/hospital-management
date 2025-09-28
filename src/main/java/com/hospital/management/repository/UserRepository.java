package com.hospital.management.repository;

import com.hospital.management.entity.User;
import com.hospital.management.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    List<User> findByRole(Role role);

    List<User> findByIsEnabledTrue();

    @Query("SELECT u FROM User u WHERE u.isEnabled = true AND u.isAccountNonLocked = true")
    List<User> findActiveUsers();
}
