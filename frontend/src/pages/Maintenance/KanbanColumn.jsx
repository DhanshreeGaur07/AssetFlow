import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import MaintenanceCard from './MaintenanceCard';
import styles from './Maintenance.module.css';

const KanbanColumn = ({ column, tasks }) => {
  return (
    <div className={styles.column}>
      <div className={styles.columnHeader}>
        <span>{column.title}</span>
        <div className={styles.badge}>{tasks.length}</div>
      </div>
      
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            className={`${styles.droppableArea} ${snapshot.isDraggingOver ? styles.droppableAreaDraggingOver : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <MaintenanceCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default KanbanColumn;
