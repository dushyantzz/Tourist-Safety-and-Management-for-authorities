import React from 'react';
import { EFIR } from './EFIR';
import { CaseManagement } from './CaseManagement';

export const EFIRCases: React.FC = () => {
  return (
    <div className="space-y-10">
      <EFIR />
      <CaseManagement />
    </div>
  );
};


