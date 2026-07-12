import React, { useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import KanbanColumn from './KanbanColumn';
import styles from './Maintenance.module.css';

const initialData = {
  tasks: {
    'task-1': { id: 'task-1', assetId: 'AF-0062', title: 'Projector bulb not turning on', category: 'Hardware', assignee: 'U' },
    'task-2': { id: 'task-2', assetId: 'AF-0078', title: 'forklift', category: 'Vehicles', assignee: 'R', assigneeName: 'R Varma' },
    'task-3': { id: 'task-3', assetId: 'AF-083', title: 'AC unit noisy compressor', category: 'HVAC' },
  },
  columns: {
    'col-1': { id: 'col-1', title: 'Pending', taskIds: ['task-1'] },
    'col-2': { id: 'col-2', title: 'Approved', taskIds: ['task-2'] },
    'col-3': { id: 'col-3', title: 'Technician Assigned', taskIds: ['task-3'] },
    'col-4': { id: 'col-4', title: 'In Progress', taskIds: [] },
    'col-5': { id: 'col-5', title: 'Completed', taskIds: [] },
  },
  columnOrder: ['col-1', 'col-2', 'col-3', 'col-4', 'col-5'],
};

const KanbanBoard = () => {
  const [data, setData] = useState(initialData);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const start = data.columns[source.droppableId];
    const finish = data.columns[destination.droppableId];

    // Moving within the same column
    if (start === finish) {
      const newTaskIds = Array.from(start.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...start,
        taskIds: newTaskIds,
      };

      setData({
        ...data,
        columns: {
          ...data.columns,
          [newColumn.id]: newColumn,
        },
      });
      return;
    }

    // Moving from one column to another
    const startTaskIds = Array.from(start.taskIds);
    startTaskIds.splice(source.index, 1);
    const newStart = {
      ...start,
      taskIds: startTaskIds,
    };

    const finishTaskIds = Array.from(finish.taskIds);
    finishTaskIds.splice(destination.index, 0, draggableId);
    const newFinish = {
      ...finish,
      taskIds: finishTaskIds,
    };

    setData({
      ...data,
      columns: {
        ...data.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className={styles.board}>
        {data.columnOrder.map((columnId) => {
          const column = data.columns[columnId];
          const tasks = column.taskIds.map((taskId) => data.tasks[taskId]);
          return <KanbanColumn key={column.id} column={column} tasks={tasks} />;
        })}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
