import React from 'react';

const StatusBadge = ({ status }) => {
  const normStatus = (status || '').toUpperCase();
  let badgeClass = 'badge-info';

  if (['ACTIVE', 'SUCCESS', 'READ'].includes(normStatus)) {
    badgeClass = 'badge-success';
  } else if (['PENDING', 'SUSPENDED', 'UNREAD'].includes(normStatus)) {
    badgeClass = 'badge-warning';
  } else if (['BLOCKED', 'CLOSED', 'FAILED'].includes(normStatus)) {
    badgeClass = 'badge-danger';
  }

  return <span className={`badge ${badgeClass}`}>{status}</span>;
};

export default StatusBadge;
