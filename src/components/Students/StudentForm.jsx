"use client";

import { useState } from "react";
import Link from "next/link";

import {
  UserRound,
  GraduationCap,
  Save,
} from "lucide-react";

import { coursesData } from "@/data/courseData";
import { validateStudent } from "@/utils/studentValidation";

import "./StudentForm.css";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  course: "",
  batch: "",
  enrolledOn: "",
  status: "Active",
};

export default function StudentForm({
  initialData,
  students = [],
  onSubmit,
  submitLabel = "Save Student",
}) {
  const [formData, setFormData] = useState({
    ...emptyForm,
    ...initialData,
  });

  const [errors, setErrors] = useState({});

  // Find Selected Course

  const selectedCourse = coursesData.find(
    (course) => course.name === formData.course
  );

  const availableBatches =
    selectedCourse?.batches || [];

  // Handle Input Changes

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,

      ...(name === "course" && {
        batch: "",
      }),
    }));

    // Clear the error when the user edits the field

    setErrors((prev) => {
      const updatedErrors = { ...prev };

      delete updatedErrors[name];

      if (name === "course") {
        delete updatedErrors.batch;
      }

      return updatedErrors;
    });
  };

  // Handle Form Submission

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateStudent(
      formData,
      students
    );

    setErrors(validationErrors);

    // Stop submission if errors exist

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const student = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      color: selectedCourse?.color || "blue",
    };

    onSubmit(student);
  };

  // Generate Input Class

  const getInputClass = (field) =>
    errors[field] ? "input-error" : "";

  // Render Error Message

  const renderError = (field) =>
    errors[field] && (
      <span
        className="form-error-message"
        id={`${field}-error`}
        role="alert"
      >
        {errors[field]}
      </span>
    );

  return (
    <form
      className="student-form"
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Personal Information */}

      <div className="form-section">
        <div className="form-section-header">
          <div className="form-section-icon blue">
            <UserRound size={22} />
          </div>

          <div>
            <h2>Personal Information</h2>
            <p>Enter the student's basic details.</p>
          </div>
        </div>

        <div className="form-grid">

          {/* Full Name */}

          <div className="form-group">
            <label htmlFor="name">
              Full Name <span>*</span>
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
              className={getInputClass("name")}
              aria-invalid={!!errors.name}
              aria-describedby={
                errors.name ? "name-error" : undefined
              }
              required
            />

            {renderError("name")}
          </div>

          {/* Email */}

          <div className="form-group">
            <label htmlFor="email">
              Email Address <span>*</span>
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              className={getInputClass("email")}
              aria-invalid={!!errors.email}
              aria-describedby={
                errors.email ? "email-error" : undefined
              }
              required
            />

            {renderError("email")}
          </div>

          {/* Phone */}

          <div className="form-group">
            <label htmlFor="phone">
              Phone Number <span>*</span>
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              maxLength={10}
              className={getInputClass("phone")}
              aria-invalid={!!errors.phone}
              aria-describedby={
                errors.phone ? "phone-error" : undefined
              }
              required
            />

            {renderError("phone")}
          </div>

          {/* Date of Birth */}

          <div className="form-group">
            <label htmlFor="dob">
              Date of Birth
            </label>

            <input
              id="dob"
              name="dob"
              type="date"
              value={formData.dob}
              onChange={handleChange}
              className={getInputClass("dob")}
              aria-invalid={!!errors.dob}
              aria-describedby={
                errors.dob ? "dob-error" : undefined
              }
            />

            {renderError("dob")}
          </div>

        </div>
      </div>

      {/* Academic Information */}

      <div className="form-section">
        <div className="form-section-header">
          <div className="form-section-icon purple">
            <GraduationCap size={22} />
          </div>

          <div>
            <h2>Academic Information</h2>
            <p>Assign the student's course and batch.</p>
          </div>
        </div>

        <div className="form-grid">

          {/* Course */}

          <div className="form-group">
            <label htmlFor="course">
              Course <span>*</span>
            </label>

            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className={getInputClass("course")}
              aria-invalid={!!errors.course}
              aria-describedby={
                errors.course ? "course-error" : undefined
              }
              required
            >
              <option value="">
                Select course
              </option>

              {coursesData.map((course) => (
                <option
                  key={course.id}
                  value={course.name}
                >
                  {course.name}
                </option>
              ))}
            </select>

            {renderError("course")}
          </div>

          {/* Batch */}

          <div className="form-group">
            <label htmlFor="batch">
              Batch <span>*</span>
            </label>

            <select
              id="batch"
              name="batch"
              value={formData.batch}
              onChange={handleChange}
              disabled={!formData.course}
              className={getInputClass("batch")}
              aria-invalid={!!errors.batch}
              aria-describedby={
                errors.batch ? "batch-error" : undefined
              }
              required
            >
              <option value="">
                Select batch
              </option>

              {availableBatches.map((batch) => (
                <option key={batch} value={batch}>
                  {batch}
                </option>
              ))}
            </select>

            {renderError("batch")}
          </div>

          {/* Enrollment Date */}

          <div className="form-group">
            <label htmlFor="enrolledOn">
              Enrollment Date <span>*</span>
            </label>

            <input
              id="enrolledOn"
              name="enrolledOn"
              type="date"
              value={formData.enrolledOn}
              onChange={handleChange}
              className={getInputClass("enrolledOn")}
              aria-invalid={!!errors.enrolledOn}
              aria-describedby={
                errors.enrolledOn
                  ? "enrolledOn-error"
                  : undefined
              }
              required
            />

            {renderError("enrolledOn")}
          </div>

          {/* Status */}

          <div className="form-group">
            <label htmlFor="status">
              Status
            </label>

            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={getInputClass("status")}
              aria-invalid={!!errors.status}
              aria-describedby={
                errors.status ? "status-error" : undefined
              }
            >
              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>

            {renderError("status")}
          </div>

        </div>
      </div>

      {/* Validation Summary */}

      {Object.keys(errors).length > 0 && (
        <div className="form-error-summary" role="alert">
          Please correct the highlighted fields before
          submitting the form.
        </div>
      )}

      {/* Form Actions */}

      <div className="form-actions">
        <Link
          href="/students"
          className="form-cancel-btn"
        >
          Cancel
        </Link>

        <button
          type="submit"
          className="form-submit-btn"
        >
          <Save size={18} />
          {submitLabel}
        </button>
      </div>

    </form>
  );
}