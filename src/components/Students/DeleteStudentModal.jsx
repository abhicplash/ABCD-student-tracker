"use client";

import { useEffect, useRef } from "react";
import { Trash2, X } from "lucide-react";

import { getInitials } from "@/utils/formatters";

import "./DeleteStudentModal.css";

export default function DeleteStudentModal({
  student,
  onClose,
  onConfirm,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (student && !dialog.open) {
      dialog.showModal();
    } else if (!student && dialog.open) {
      dialog.close();
    }
  }, [student]);

  return (
    <dialog
      ref={dialogRef}
      className="delete-student-modal"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {student && (
        <div className="delete-modal-content">

          {/* Modal Header */}

          <div className="delete-modal-header">
            <div className="delete-modal-icon">
              <Trash2 size={26} />
            </div>

            <button
              type="button"
              className="delete-modal-close"
              aria-label="Close confirmation"
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </div>

          {/* Confirmation Message */}

          <h2 id="delete-modal-title">
            Delete Student?
          </h2>

          <p
            id="delete-modal-description"
            className="delete-modal-description"
          >
            Are you sure you want to delete this student?
            This action cannot be undone.
          </p>

          {/* Selected Student */}

          <div className="delete-student-info">
            <div className="delete-student-avatar">
              {getInitials(student.name)}
            </div>

            <div>
              <h4>{student.name}</h4>

              <p>
                {student.id} · {student.course}
              </p>
            </div>
          </div>

          {/* Modal Actions */}

          <div className="delete-modal-actions">
            <button
              type="button"
              className="delete-cancel-btn"
              onClick={onClose}
              autoFocus
            >
              Cancel
            </button>

            <button
              type="button"
              className="delete-confirm-btn"
              onClick={() => onConfirm(student.id)}
            >
              <Trash2 size={16} />
              Delete Student
            </button>
          </div>

        </div>
      )}
    </dialog>
  );
}