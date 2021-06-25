import React from 'react';
import './plain-card.css';

export function PlainCard({ title, body }) {
  return (
    <article className="ui-card">
      <h3 className="ui-card__title">{title}</h3>
      <p className="ui-card__body">{body}</p>
    </article>
  );
}