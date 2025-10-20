import React from 'react';
import { ExternalLink } from 'lucide-react';

const DashboardCard = ({
  title,
  icon: Icon,
  iconColor,
  children,
  action,
  actionHref
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon className={`w-5 h-5 ${iconColor}`} />
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        {action && actionHref && (
          <a 
            href={actionHref}
            className="text-sm text-purple-600 hover:text-purple-700 flex items-center space-x-1"
          >
            <span>{action}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
      {children}
    </div>
  );
};

export default DashboardCard;