'use client';

import React from 'react';
import ConsultationForm from './ConsultationForm';

export default function ConsultationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        <ConsultationForm isModal={true} onClose={onClose} />
      </div>
    </div>
  );
}
