import React from 'react';
import styled from 'styled-components';

const Card = styled.article`
  border: 1px solid #d0d7de;
  border-radius: 0.35rem;
  padding: 0.75rem 1rem;
  background: #fff;
`;

const Title = styled.h3`
  margin: 0 0 0.35rem;
  font-size: 1rem;
`;

const Body = styled.p`
  margin: 0;
  color: #57606a;
  font-size: 0.875rem;
`;

export function StyledCard({ title, body }) {
  return (
    <Card>
      <Title>{title}</Title>
      <Body>{body}</Body>
    </Card>
  );
}