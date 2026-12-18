import { coursesData } from "@/data/courseData";

export function validateStudent(formData, students = []) {
  const errors = {};

  const name = formData.name.trim();
  const email = formData.email.trim().toLowerCase();
  const phone = formData.phone.trim();

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  // Name Validation

  if (!name) {
    errors.name = "Full name is required.";
  } else if (name.length < 3) {
    errors.name = "Enter at least 3 characters.";
  }

  // Email Validation

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    errors.email = "Email address is required.";
  } else if (!emailRegex.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  // Phone Validation

  const phoneRegex = /^[6-9]\d{9}$/;

  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!phoneRegex.test(phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  // Date of Birth Validation

  if (formData.dob) {
    const dob = new Date(`${formData.dob}T00:00:00`);

    if (Number.isNaN(dob.getTime())) {
      errors.dob = "Enter a valid date of birth.";
    } else if (dob > today) {
      errors.dob = "Date of birth cannot be in the future.";
    }
  }

  // Course Validation

  const selectedCourse = coursesData.find(
    (course) => course.name === formData.course
  );

  if (!selectedCourse) {
    errors.course = "Please select a valid course.";
  }

  // Batch Validation

  if (!formData.batch) {
    errors.batch = "Please select a batch.";
  } else if (!selectedCourse?.batches.includes(formData.batch)) {
    errors.batch = "Select a batch belonging to the course.";
  }

  // Enrollment Date Validation

  if (!formData.enrolledOn) {
    errors.enrolledOn = "Enrollment date is required.";
  } else {
    const enrolledDate = new Date(
      `${formData.enrolledOn}T00:00:00`
    );

    if (Number.isNaN(enrolledDate.getTime())) {
      errors.enrolledOn = "Enter a valid enrollment date.";
    } else if (enrolledDate > today) {
      errors.enrolledOn =
        "Enrollment date cannot be in the future.";
    }
  }

  // Status Validation

  if (!["Active", "Inactive"].includes(formData.status)) {
    errors.status = "Please select a valid status.";
  }

  // Duplicate Email Validation

  const duplicateEmail = students.some(
    (student) =>
      student.email.trim().toLowerCase() === email &&
      student.id !== formData.id
  );

  if (!errors.email && duplicateEmail) {
    errors.email = "This email is already registered.";
  }

  // Duplicate Phone Validation

  const duplicatePhone = students.some(
    (student) =>
      student.phone.trim() === phone &&
      student.id !== formData.id
  );

  if (!errors.phone && duplicatePhone) {
    errors.phone = "This phone number is already registered.";
  }

  return errors;
}