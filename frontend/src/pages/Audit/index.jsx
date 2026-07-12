import React from 'react';
import { CheckCircle, AlertTriangle, AlertCircle } from 'lucide-react';
import styles from './Audit.module.css';

// Sample Data
const auditData = {
  title: "Q3 audit: Engineering dept - 1-15 Jul",
  subtitle: "Auditors: A. Rao, S. Iqbal",
  assets: [
    { id: "AF-003", name: "Dell Laptop", location: "Desk E12", status: "Verified" },
    { id: "AF-9921", name: "Office Chair", location: "Desk E14", status: "Missing" },
    { id: "AF-9838", name: "Monitor", location: "Desk E15", status: "Damaged" }
  ]
};

// Reusable Sub-components
const VerificationChip = ({ status }) => {
  if (status === 'Verified') {
    return (
      <span className={`${styles.chip} ${styles.chipVerified}`}>
        <CheckCircle size={14} /> Verified
      </span>
    );
  }
  if (status === 'Missing') {
    return (
      <span className={`${styles.chip} ${styles.chipMissing}`}>
        <AlertCircle size={14} /> Missing
      </span>
    );
  }
  if (status === 'Damaged') {
    return (
      <span className={`${styles.chip} ${styles.chipDamaged}`}>
        <AlertTriangle size={14} /> Damaged
      </span>
    );
  }
  return null;
};

const AuditSummaryCard = ({ title, subtitle }) => (
  <div className={styles.summaryCard}>
    <h2 className={styles.summaryTitle}>{title}</h2>
    <p className={styles.summarySubtitle}>{subtitle}</p>
  </div>
);

const AlertBanner = () => (
  <div className={styles.alertBanner} role="alert">
    <AlertCircle size={24} className={styles.alertIcon} />
    <p className={styles.alertText}>
      2 assets flagged - discrepancy report generated automatically
    </p>
  </div>
);

// Main Page Component
const Audit = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        
        <h1 className={styles.pageTitle}>Audit Management</h1>

        <AuditSummaryCard 
          title={auditData.title} 
          subtitle={auditData.subtitle} 
        />

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Asset</th>
                <th>Expected Location</th>
                <th className={styles.alignRight}>Verification</th>
              </tr>
            </thead>
            <tbody>
              {auditData.assets.map((asset) => (
                <tr key={asset.id}>
                  <td>
                    <span className={styles.assetId}>{asset.id}</span>
                    <span className={styles.assetName}>{asset.name}</span>
                  </td>
                  <td>{asset.location}</td>
                  <td className={styles.alignRight}>
                    <VerificationChip status={asset.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AlertBanner />

        <button className={styles.primaryButton}>
          Close audit cycle
        </button>

      </div>

      <footer className={styles.footer}>
        <span>© 2024 AssetFlow Institutional Asset Management. All rights reserved.</span>
        <a href="#" className={styles.footerLink}>Privacy Policy</a>
      </footer>
    </div>
  );
};

export default Audit;
