import React from 'react';
import styles from './Loader.module.css';

export const Loader: React.FC<{ text?: string }> = ({ text = "Carregando..." }) => {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.spinner}></div>
      <p className={styles.text}>{text}</p>
    </div>
  );
};
