"use client";

import React, { useId } from 'react';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, className = '', ...props }) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <div className={`${styles.inputWrapper} ${className}`}>
      {label && <label className={styles.label} htmlFor={inputId}>{label}</label>}
      <input className={styles.input} id={inputId} {...props} />
    </div>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, id, className = '', ...props }) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <div className={`${styles.inputWrapper} ${className}`}>
      {label && <label className={styles.label} htmlFor={inputId}>{label}</label>}
      <textarea className={`${styles.input} ${styles.textarea}`} id={inputId} {...props} />
    </div>
  );
};
