import React, { useState } from 'react';
import styles from './Maintenance.module.css';
import KanbanBoard from './KanbanBoard';
import NewTaskModal from './NewTaskModal';

const Maintenance = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <h1>Maintenance Management</h1>
            <p>Track and manage asset maintenance lifecycles.</p>
          </div>
          <button className={styles.newTaskBtn} onClick={() => setIsModalOpen(true)}>
            + New Task
          </button>
        </div>

        {/* Kanban Board Area */}
        <KanbanBoard />
        
      </div>

      {/* Fixed Status Bar Footer */}
      <div className={styles.statusBar}>
        <p className={styles.statusText}>
          &#9432; Approving a card moves the asset to under maintenance, resolving return it to available.
        </p>
      </div>

      {/* Modal Overlay */}
      <NewTaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Maintenance;
