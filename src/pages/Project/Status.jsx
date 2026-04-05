import React from 'react';

const Status = () => {
  const projectProgress = {
    currentPhase: 'Implementation',
    overallProgress: 65,
    phases: [
      { name: 'Proposal', status: 'completed', progress: 100 },
      { name: 'Literature Review', status: 'completed', progress: 100 },
      { name: 'Methodology', status: 'completed', progress: 100 },
      { name: 'Implementation', status: 'in-progress', progress: 65 },
      { name: 'Testing', status: 'pending', progress: 0 },
      { name: 'Final Report', status: 'pending', progress: 0 }
    ],
    supervisor: {
      name: 'Mr. Shoaib',
      email: 'shoaib@university.edu',
      department: 'Computer Science'
    },
    coordinator: {
      name: 'Mr. Omer',
      email: 'omer@university.edu',
      department: 'Computer Science'
    },
    recentFeedback: [
      {
        from: 'supervisor',
        date: '2024-01-20',
        message: 'Good progress on the implementation. Make sure to document your code properly.',
        type: 'positive'
      },
      {
        from: 'coordinator',
        date: '2024-01-18',
        message: 'Project timeline looks good. Keep up the good work.',
        type: 'positive'
      }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-orange-500';
      case 'pending': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      case 'pending': return 'Pending';
      default: return 'Unknown';
    }
  };

  return (
    <div className="grid grid-cols-1 gap-9">
      {/* Project Overview */}
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
          <h3 className="font-medium text-black dark:text-white">
            Project Overview
          </h3>
        </div>
        <div className="p-6.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-black dark:text-white">{projectProgress.overallProgress}%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Overall Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black dark:text-white">{projectProgress.currentPhase}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Current Phase</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">4/6</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Phases Completed</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-black dark:text-white">Project Completion</span>
              <span className="text-sm font-medium text-black dark:text-white">{projectProgress.overallProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
              <div 
                className="bg-primary h-2.5 rounded-full" 
                style={{ width: `${projectProgress.overallProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Phases Progress */}
          <div className="space-y-4">
            {projectProgress.phases.map((phase, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(phase.status)}`}></div>
                  <span className="font-medium text-black dark:text-white">{phase.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{getStatusText(phase.status)}</span>
                  <div className="w-20 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${phase.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium w-8">{phase.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Faculty Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-9">
        {/* Supervisor Info */}
        <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
            <h3 className="font-medium text-black dark:text-white">
              Supervisor
            </h3>
          </div>
          <div className="p-6.5">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                {projectProgress.supervisor.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="font-medium text-black dark:text-white">{projectProgress.supervisor.name}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{projectProgress.supervisor.department}</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm">
                <span className="font-medium">Email:</span> {projectProgress.supervisor.email}
              </p>
              <button className="w-full bg-primary text-white py-2 px-4 rounded hover:bg-opacity-90 transition">
                Contact Supervisor
              </button>
            </div>
          </div>
        </div>

        {/* Coordinator Info */}
        <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
            <h3 className="font-medium text-black dark:text-white">
              Coordinator
            </h3>
          </div>
          <div className="p-6.5">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                {projectProgress.coordinator.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="font-medium text-black dark:text-white">{projectProgress.coordinator.name}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{projectProgress.coordinator.department}</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm">
                <span className="font-medium">Email:</span> {projectProgress.coordinator.email}
              </p>
              <button className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-opacity-90 transition">
                Contact Coordinator
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Feedback */}
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
          <h3 className="font-medium text-black dark:text-white">
            Recent Feedback
          </h3>
        </div>
        <div className="p-6.5">
          <div className="space-y-4">
            {projectProgress.recentFeedback.map((feedback, index) => (
              <div key={index} className="border-l-4 border-primary pl-4 py-2">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-black dark:text-white capitalize">
                    {feedback.from}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{feedback.date}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{feedback.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Status;