'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import styles from '@/styles/test1.module.scss';

type ShapeType = 'trapezoid' | 'rhombus' | 'rectangle' | 'oval' | 'square' | 'circle';

interface Shape {
  id: number;
  type: ShapeType;
}

const initialShapes: Shape[] = [
  { id: 1, type: 'trapezoid' },
  { id: 2, type: 'rhombus'   },
  { id: 3, type: 'rectangle' },
  { id: 4, type: 'oval'      },
  { id: 5, type: 'square'    },
  { id: 6, type: 'circle'    },
];

function ShapeItem({ shape, onClick }: { shape: Shape; onClick: () => void }) {
  return (
    <button className={styles.shapeBtn} onClick={onClick} aria-label={shape.type}>
      <div className={styles.shapeCard}>
        {shape.type === 'trapezoid' && <div className={styles.trapezoid} />}
        {shape.type === 'rhombus'   && <div className={styles.rhombus} />}
        {shape.type === 'rectangle' && <div className={styles.rectangle} />}
        {shape.type === 'oval'      && <div className={styles.oval} />}
        {shape.type === 'square'    && <div className={styles.square} />}
        {shape.type === 'circle'    && <div className={styles.circle} />}
      </div>
    </button>
  );
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Test1Page() {
  const { t } = useLanguage();
  const [shapes, setShapes] = useState<Shape[]>(initialShapes);
  const [rowSwapped, setRowSwapped] = useState(false);

  const row0 = shapes.slice(0, 3);
  const row1 = shapes.slice(3, 6);
  const topRow = rowSwapped ? row1 : row0;
  const bottomRow = rowSwapped ? row0 : row1;

  // Rotate left: move first element to end
  const handleRotateLeft = () => {
    setShapes((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  // Rotate right: move last element to front
  const handleRotateRight = () => {
    setShapes((prev) => {
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, -1)];
    });
  };

  // Swap rows up/down
  const handleMovePosition = () => {
    setRowSwapped((prev) => !prev);
  };

  // Randomize all positions
  const handleShapeClick = () => {
    setShapes((prev) => shuffleArray(prev));
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t('test1.title')}</h1>

      <div className={styles.actionBar}>
        <button className={styles.iconBtn} onClick={handleRotateLeft}>
          <div className={styles.iconCard}>
            <div className={styles.arrowLeft} />
          </div>
          <span className={`${styles.iconLabel} ${styles.labelGreen}`}>{t('test1.moveShape')}</span>
        </button>

        <button className={styles.iconBtn} onClick={handleMovePosition}>
          <div className={`${styles.iconCard} ${styles.movePosition}`}>
            <div className={styles.arrowUp} />
            <div className={styles.arrowDown} />
          </div>
          <span className={`${styles.iconLabel} ${styles.labelGreen}`}>{t('test1.movePosition')}</span>
        </button>

        <button className={styles.iconBtn} onClick={handleRotateRight}>
          <div className={styles.iconCard}>
            <div className={styles.arrowRight} />
          </div>
          <span className={`${styles.iconLabel} ${styles.labelGreen}`}>{t('test1.moveShape')}</span>
        </button>
      </div>

      <div className={styles.gridWrapper}>
        <div className={styles.row}>
          {topRow.map((shape) => (
            <ShapeItem key={shape.id} shape={shape} onClick={handleShapeClick} />
          ))}
        </div>
        <div className={styles.row}>
          {bottomRow.map((shape) => (
            <ShapeItem key={shape.id} shape={shape} onClick={handleShapeClick} />
          ))}
        </div>
      </div>
    </div>
  );
}
