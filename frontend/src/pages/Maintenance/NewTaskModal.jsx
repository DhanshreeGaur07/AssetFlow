import React from 'react';
import styles from './Maintenance.module.css';

const NewTaskModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2 className={styles.modalTitle}>New Maintenance Task</h2>
        
        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Asset ID</label>
          <input type="text" className={styles.formInput} placeholder="e.g. AF-0062" />
        </div>
        
        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Issue Title</label>
          <input type="text" className={styles.formInput} placeholder="Describe the issue..." />
        </div>
        
        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Description</label>
          <textarea className={styles.formTextarea} placeholder="Detailed notes..."></textarea>
        </div>
        
        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Category</label>
          <select className={styles.formSelect}>
            <option>Hardware</option>
            <option>Vehicles</option>
            <option>HVAC</option>
            <option>Software</option>
          </select>
        </div>
        
        <div className={styles.modalActions}>
          <button className={styles.btnCancel} onClick={onClose}>Cancel</button>
          <button className={styles.btnSubmit} onClick={onClose}>Create Task</button>
        </div>
      </div>
    </div>
  );
};

export default NewTaskModal;
