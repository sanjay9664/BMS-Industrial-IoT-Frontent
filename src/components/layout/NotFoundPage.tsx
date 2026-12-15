import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="sochiot-card text-center py-5 px-4 my-4">
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
        style={{
          width: 60,
          height: 60,
          backgroundColor: 'rgba(6, 159, 240, 0.12)',
          color: 'var(--sochiot-blue)',
        }}
      >
        <Compass size={28} />
      </div>
      <h1 className="page-heading mb-2">Page Not Found</h1>
      <p className="text-secondary mb-4" style={{ fontSize: 13.5, maxWidth: 460, margin: '0 auto' }}>
        The requested route does not exist in the SochIoT BMS Control Room or may have been moved.
      </p>
      <Link to="/dashboard" className="btn btn-sm btn-sochiot-primary d-inline-flex align-items-center gap-2">
        <ArrowLeft size={15} />
        <span>Back to Fleet Dashboard</span>
      </Link>
    </div>
  );
}
