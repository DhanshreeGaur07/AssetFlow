import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import styles from './Maintenance.module.css';

const MaintenanceCard = ({ task, index }) => {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`${styles.card} ${snapshot.isDragging ? styles.cardDragging : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            ...provided.draggableProps.style,
          }}
        >
          <div className={styles.cardHeader}>
            <span className={styles.assetId}>{task.assetId}</span>
          </div>
          <h3 className={styles.cardTitle}>{task.title}</h3>
          
          <div className={styles.cardFooter}>
            <span className={styles.categoryTag}>{task.category}</span>
            {task.assignee && (
              <div className={styles.assignee}>
                {task.assigneeName && <span className={styles.assigneeLabel}>{task.assigneeName}</span>}
                <div className={styles.avatar}>{task.assignee}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default MaintenanceCard;
