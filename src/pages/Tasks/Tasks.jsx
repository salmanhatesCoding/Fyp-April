import React, { useState } from 'react';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';

const Tasks = () => {
  const [activeTab, setActiveTab] = useState('pending'); // 'pending' or 'submitted'
  
  // Sample data - in real app, this would come from backend
  const pendingTasks = [
    {
      id: 1,
      title: 'Task 1',
      instructions: 'Complete the initial project proposal documentation. Include abstract, objectives, and methodology.',
      openDate: '02-11-2025',
      dueDate: '13-11-2025',
      status: 'pending',
      assignedBy: 'Mr. Shoaib (Supervisor)',
      attachedFile: 'task1_guidelines.pdf'
    },
    {
      id: 2,
      title: 'Task 2',
      instructions: 'Literature review and research methodology. Find at least 10 relevant research papers.',
      openDate: '02-11-2025',
      dueDate: '13-11-2025',
      status: 'pending',
      assignedBy: 'Mr. Omer (Coordinator)',
      attachedFile: 'literature_review_requirements.pdf'
    }
  ];

  const submittedTasks = [
    {
      id: 3,
      title: 'Task 1',
      instructions: 'Complete the initial project proposal documentation',
      openDate: '02-11-2025',
      dueDate: '13-11-2025',
      submitDate: '04-11-2025',
      status: 'submitted',
      assignedBy: 'Mr. Shoaib (Supervisor)',
      submittedFile: 'project_proposal_draft.pdf',
      feedback: 'Good work, but need more technical details'
    },
    {
      id: 4,
      title: 'Task 2',
      instructions: 'Literature review and research methodology',
      openDate: '02-11-2025',
      dueDate: '13-11-2025',
      submitDate: '11-11-2025',
      status: 'submitted',
      assignedBy: 'Mr. Omer (Coordinator)',
      submittedFile: 'research_methodology.docx',
      feedback: 'Under review'
    }
  ];

  const [uploadFile, setUploadFile] = useState(null);

  const handleSubmitTask = (taskId) => {
    // In real app, this would upload the file to backend
    if (uploadFile) {
      alert(`Task ${taskId} submitted successfully with file: ${uploadFile.name}`);
      setUploadFile(null);
    } else {
      alert('Please select a file to submit');
    }
  };

  return (
    <>
      <Breadcrumb pageName="Tasks" />

      <div className="grid grid-cols-1 gap-9">
        {/* Tasks Navigation Tabs - Only show tabs for students */}
        <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          <div className="border-b border-stroke dark:border-strokedark">
            <div className="flex">
              <button
                onClick={() => setActiveTab('pending')}
                className={`flex-1 py-4 px-6 text-center font-medium ${
                  activeTab === 'pending'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-bodydark2 hover:text-black dark:hover:text-white'
                }`}
              >
                Pending Tasks
              </button>
              <button
                onClick={() => setActiveTab('submitted')}
                className={`flex-1 py-4 px-6 text-center font-medium ${
                  activeTab === 'submitted'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-bodydark2 hover:text-black dark:hover:text-white'
                }`}
              >
                Submitted Tasks
              </button>
            </div>
          </div>

          <div className="p-6.5">
            {/* Pending Tasks Table */}
            {activeTab === 'pending' && (
              <div className="overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-2 text-left dark:bg-meta-4">
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Sr. #</th>
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Title & Instructions</th>
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Open Date</th>
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Due Date</th>
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingTasks.map((task, index) => (
                      <tr key={task.id} className="border-b border-stroke dark:border-strokedark">
                        <td className="py-5 px-4">{index + 1}</td>
                        <td className="py-5 px-4">
                          <div>
                            <p className="font-medium text-black dark:text-white">{task.title}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">By: {task.assignedBy}</p>
                            {task.instructions && (
                              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                <span className="font-medium">Instructions: </span>
                                {task.instructions}
                              </p>
                            )}
                            {task.attachedFile && (
                              <div className="mt-2">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Attached Files:</p>
                                <p className="text-sm text-primary mt-1 flex items-center">
                                  <span className="mr-2">📎</span>
                                  <a 
                                    href="#" 
                                    className="hover:underline"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      alert(`Downloading ${task.attachedFile}`);
                                    }}
                                  >
                                    {task.attachedFile}
                                  </a>
                                </p>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-5 px-4">{task.openDate}</td>
                        <td className="py-5 px-4">
                          <span className={`${new Date(task.dueDate) < new Date() ? 'text-red-600 dark:text-red-400' : 'text-black dark:text-white'}`}>
                            {task.dueDate}
                          </span>
                        </td>
                        <td className="py-5 px-4">
                          <div className="flex items-center space-x-3">
                            <input
                              type="file"
                              onChange={(e) => setUploadFile(e.target.files[0])}
                              className="hidden"
                              id={`file-upload-${task.id}`}
                            />
                            <label
                              htmlFor={`file-upload-${task.id}`}
                              className="cursor-pointer bg-primary text-white py-2 px-4 rounded hover:bg-opacity-90 transition"
                            >
                              Upload File
                            </label>
                            {uploadFile && (
                              <>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {uploadFile.name}
                                </span>
                                <button
                                  onClick={() => handleSubmitTask(task.id)}
                                  className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition"
                                >
                                  Submit
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Submitted Tasks Table */}
            {activeTab === 'submitted' && (
              <div className="overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-2 text-left dark:bg-meta-4">
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Title</th>
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Due Date</th>
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Submit Date</th>
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Submitted File</th>
                      <th className="py-4 px-4 font-medium text-black dark:text-white">Status & Feedback</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submittedTasks.map((task) => (
                      <tr key={task.id} className="border-b border-stroke dark:border-strokedark">
                        <td className="py-5 px-4">
                          <div>
                            <p className="font-medium text-black dark:text-white">{task.title}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">By: {task.assignedBy}</p>
                            {task.instructions && (
                              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                <span className="font-medium">Instructions: </span>
                                {task.instructions}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-5 px-4">{task.dueDate}</td>
                        <td className="py-5 px-4">{task.submitDate}</td>
                        <td className="py-5 px-4">
                          {task.submittedFile ? (
                            <div>
                              <button 
                                className="text-primary hover:underline font-medium"
                                onClick={() => alert(`Downloading ${task.submittedFile}`)}
                              >
                                Download
                              </button>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                {task.submittedFile}
                              </p>
                            </div>
                          ) : (
                            <span className="text-gray-400">No file submitted</span>
                          )}
                        </td>
                        <td className="py-5 px-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-green-600 dark:text-green-400 font-medium">
                              ✅ Submitted
                            </span>
                          </div>
                          {task.feedback && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              <span className="font-medium">Feedback: </span>
                              {task.feedback}
                            </p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Tasks;