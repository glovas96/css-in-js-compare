import React from 'react';
import styles from './card.module.css';

export function ModuleCard({ title, body }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
    </article>
  );
}