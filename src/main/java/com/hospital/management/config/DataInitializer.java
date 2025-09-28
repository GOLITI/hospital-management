package com.hospital.management.config;

import com.hospital.management.entity.User;
import com.hospital.management.entity.Patient;
import com.hospital.management.entity.Staff;
import com.hospital.management.enums.Role;
import com.hospital.management.enums.Gender;
import com.hospital.management.service.UserService;
import com.hospital.management.service.PatientService;
import com.hospital.management.service.StaffService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserService userService;
    private final PatientService patientService;
    private final StaffService staffService;

    @Override
    public void run(String... args) throws Exception {
        initializeUsers();
        initializePatients();
        initializeStaff();
    }

    private void initializeUsers() {
        // Créer un utilisateur admin par défaut
        if (userService.findByUsername("admin").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@hospital.com");
            admin.setPassword("admin123");
            admin.setFirstName("Admin");
            admin.setLastName("Hospital");
            admin.setRole(Role.ADMIN);
            admin.setPhoneNumber("01-23-45-67-89");
            userService.createUser(admin);
        }

        // Créer un médecin par défaut
        if (userService.findByUsername("doctor").isEmpty()) {
            User doctor = new User();
            doctor.setUsername("doctor");
            doctor.setEmail("doctor@hospital.com");
            doctor.setPassword("doctor123");
            doctor.setFirstName("Jean");
            doctor.setLastName("Martin");
            doctor.setRole(Role.DOCTOR);
            doctor.setPhoneNumber("01-23-45-67-90");
            userService.createUser(doctor);
        }

        // Créer une infirmière par défaut
        if (userService.findByUsername("nurse").isEmpty()) {
            User nurse = new User();
            nurse.setUsername("nurse");
            nurse.setEmail("nurse@hospital.com");
            nurse.setPassword("nurse123");
            nurse.setFirstName("Marie");
            nurse.setLastName("Dubois");
            nurse.setRole(Role.NURSE);
            nurse.setPhoneNumber("01-23-45-67-91");
            userService.createUser(nurse);
        }

        // Créer un réceptionniste par défaut
        if (userService.findByUsername("receptionist").isEmpty()) {
            User receptionist = new User();
            receptionist.setUsername("receptionist");
            receptionist.setEmail("receptionist@hospital.com");
            receptionist.setPassword("receptionist123");
            receptionist.setFirstName("Sophie");
            receptionist.setLastName("Bernard");
            receptionist.setRole(Role.RECEPTIONIST);
            receptionist.setPhoneNumber("01-23-45-67-92");
            userService.createUser(receptionist);
        }
    }

    private void initializePatients() {
        // Créer quelques patients d'exemple
        Patient patient1 = new Patient();
        patient1.setFirstName("Pierre");
        patient1.setLastName("Dupont");
        patient1.setDateOfBirth(LocalDate.of(1985, 3, 15));
        patient1.setGender(Gender.MALE);
        patient1.setPhoneNumber("06-12-34-56-78");
        patient1.setEmail("pierre.dupont@email.com");
        patient1.setAddress("123 Rue de la Paix");
        patient1.setCity("Paris");
        patient1.setPostalCode("75001");
        patient1.setCountry("France");
        patient1.setBloodGroup("O+");
        patient1.setEmergencyContactName("Marie Dupont");
        patient1.setEmergencyContactPhone("06-12-34-56-79");
        patient1.setEmergencyContactRelationship("Épouse");
        patientService.createPatient(patient1);

        Patient patient2 = new Patient();
        patient2.setFirstName("Claire");
        patient2.setLastName("Moreau");
        patient2.setDateOfBirth(LocalDate.of(1992, 7, 22));
        patient2.setGender(Gender.FEMALE);
        patient2.setPhoneNumber("06-98-76-54-32");
        patient2.setEmail("claire.moreau@email.com");
        patient2.setAddress("456 Avenue des Champs");
        patient2.setCity("Lyon");
        patient2.setPostalCode("69001");
        patient2.setCountry("France");
        patient2.setBloodGroup("A-");
        patient2.setAllergies("Pénicilline");
        patientService.createPatient(patient2);

        Patient patient3 = new Patient();
        patient3.setFirstName("Michel");
        patient3.setLastName("Blanc");
        patient3.setDateOfBirth(LocalDate.of(1978, 11, 5));
        patient3.setGender(Gender.MALE);
        patient3.setPhoneNumber("06-11-22-33-44");
        patient3.setEmail("michel.blanc@email.com");
        patient3.setAddress("789 Boulevard Saint-Germain");
        patient3.setCity("Marseille");
        patient3.setPostalCode("13001");
        patient3.setCountry("France");
        patient3.setBloodGroup("B+");
        patient3.setInsuranceProvider("CPAM");
        patient3.setInsuranceNumber("1234567890123");
        patientService.createPatient(patient3);
    }

    private void initializeStaff() {
        // Créer quelques membres du personnel d'exemple
        Staff staff1 = new Staff();
        staff1.setFirstName("Jean");
        staff1.setLastName("Martin");
        staff1.setDateOfBirth(LocalDate.of(1975, 4, 10));
        staff1.setGender(Gender.MALE);
        staff1.setPhoneNumber("01-23-45-67-90");
        staff1.setEmail("dr.martin@hospital.com");
        staff1.setSpecialization("Cardiologie");
        staff1.setQualification("Docteur en Médecine");
        staff1.setLicenseNumber("MD12345");
        staff1.setHireDate(LocalDate.of(2010, 1, 15));
        staff1.setSalary(75000.0);
        staff1.setIsAvailable(true);
        staffService.createStaff(staff1);

        Staff staff2 = new Staff();
        staff2.setFirstName("Anne");
        staff2.setLastName("Leroy");
        staff2.setDateOfBirth(LocalDate.of(1980, 8, 25));
        staff2.setGender(Gender.FEMALE);
        staff2.setPhoneNumber("01-23-45-67-93");
        staff2.setEmail("dr.leroy@hospital.com");
        staff2.setSpecialization("Pédiatrie");
        staff2.setQualification("Docteur en Médecine");
        staff2.setLicenseNumber("MD67890");
        staff2.setHireDate(LocalDate.of(2015, 3, 20));
        staff2.setSalary(70000.0);
        staff2.setIsAvailable(true);
        staffService.createStaff(staff2);

        Staff staff3 = new Staff();
        staff3.setFirstName("Paul");
        staff3.setLastName("Rousseau");
        staff3.setDateOfBirth(LocalDate.of(1982, 12, 3));
        staff3.setGender(Gender.MALE);
        staff3.setPhoneNumber("01-23-45-67-94");
        staff3.setEmail("dr.rousseau@hospital.com");
        staff3.setSpecialization("Neurologie");
        staff3.setQualification("Docteur en Médecine");
        staff3.setLicenseNumber("MD11111");
        staff3.setHireDate(LocalDate.of(2018, 6, 1));
        staff3.setSalary(80000.0);
        staff3.setIsAvailable(true);
        staffService.createStaff(staff3);
    }
}
