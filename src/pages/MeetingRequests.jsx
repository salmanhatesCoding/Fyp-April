import React from 'react';

const MeetingRequests = () => {
  const meetingRequests = [
    {
      id: 1,
      title: 'Project Proposal Discussion',
      person: 'Mr. Shoaib (Supervisor)',
      date: '2024-02-15',
      time: '14:00',
      duration: 45,
      status: 'approved',
      submittedDate: '2024-02-10',
      response: 'Meeting approved. Please bring your project documentation.',
      responseDate: '2024-02-11'
    },
    {
      id: 2,
      title: 'Progress Review Meeting',
      person: 'Mr. Omer (Coordinator)',
      date: '2024-02-18',
      time: '11:00',
      duration: 30,
      status: 'pending',
      submittedDate: '2024-02-12',
      response: '',
      responseDate: ''
    },
    {
      id: 3,
      title: 'Technical Issues Discussion',
      person: 'Mr. Shoaib (Supervisor)',
      date: '2024-02-20',
      time: '15:30',
      duration: 60,
      status: 'rejected',
      submittedDate: '2024-02-08',
      response: 'Please reschedule for next week. I have a conflict at this time.',
      responseDate: '2024-02-09'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return 'Approved';
      case 'pending': return 'Pending Review';
      case 'rejected': return 'Rejected';
      default: return 'Unknown';
    }
  };

  return (
    <div className="grid grid-cols-1 gap-9">
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
          <h3 className="font-medium text-black dark:text-white">
            My Meeting Requests
          </h3>
        </div>
        <div className="p-6.5">
          <div className="space-y-6">
            {meetingRequests.map((request) => (
              <div key={request.id} className="border border-stroke rounded-lg p-6 dark:border-strokedark">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-medium text-black dark:text-white text-lg mb-2">
                      {request.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      With: {request.person}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Requested for: {request.date} at {request.time} ({request.duration} minutes)
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Submitted on: {request.submittedDate}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(request.status)}`}>
                    {getStatusText(request.status)}
                  </span>
                </div>

                {request.response && (
                  <div className={`mt-4 p-4 rounded-lg ${
                    request.status === 'approved' 
                      ? 'bg-green-50 border border-green-200 dark:bg-green-900/20 dark:border-green-800'
                      : 'bg-red-50 border border-red-200 dark:bg-red-900/20 dark:border-red-800'
                  }`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className={`font-medium ${
                        request.status === 'approved' 
                          ? 'text-green-800 dark:text-green-200'
                          : 'text-red-800 dark:text-red-200'
                      }`}>
                        {request.status === 'approved' ? 'Approval Message' : 'Rejection Reason'}
                      </span>
                      {request.responseDate && (
                        <span className={`text-sm ${
                          request.status === 'approved' 
                            ? 'text-green-700 dark:text-green-300'
                            : 'text-red-700 dark:text-red-300'
                        }`}>
                          Responded on: {request.responseDate}
                        </span>
                      )}
                    </div>
                    <p className={
                      request.status === 'approved' 
                        ? 'text-green-700 dark:text-green-300'
                        : 'text-red-700 dark:text-red-300'
                    }>
                      {request.response}
                    </p>
                  </div>
                )}

                {request.status === 'rejected' && (
                  <div className="mt-4">
                    <button className="bg-primary text-white py-2 px-4 rounded hover:bg-opacity-90 transition">
                      Reschedule Meeting
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetingRequests;