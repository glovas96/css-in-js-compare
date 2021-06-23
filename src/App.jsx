import React from 'react';
import { PlainCard } from './plain/PlainCard';
import { ModuleCard } from './modules/ModuleCard';
import { StyledCard } from './styled/StyledCard';
import { EmotionCard } from './emotion/EmotionCard';

export function App() {
  return (
    <>
      <h1 style={{ marginTop: 0 }}>css-in-js-compare</h1>
      <p style={{ color: '#57606a', marginTop: 0 }}>Один UI — четыре способа стиля (React 17).</p>
      <div className="grid">
        <div className="col">
          <h2>Чистый CSS</h2>
          <PlainCard title="Plain" body="className + global.css" />
        </div>
        <div className="col">
          <h2>CSS Modules</h2>
          <ModuleCard title="Modules" body="*.module.css" />
        </div>
        <div className="col">
          <h2>styled-components</h2>
          <StyledCard title="SC" body="styled(Card)" />
        </div>
        <div className="col">
          <h2>Emotion</h2>
          <EmotionCard title="Emotion" body="@emotion/styled" />
        </div>
      </div>
    </>
  );
}