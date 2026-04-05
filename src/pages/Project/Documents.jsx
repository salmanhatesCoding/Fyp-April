import React, { useState } from 'react';

const Documents = () => {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'Project Proposal.pdf',
      type: 'Proposal',
      uploadedDate: '2024-01-15',
      size: '2.4 MB',
      status: 'approved'
    },
    {
      id: 2,
      name: 'Literature Review.docx',
      type: 'Literature Review',
      uploadedDate: '2024-01-20',
      size: '1.8 MB',
      status: 'under_review'
    },
    {
      id: 3,
      name: 'Project Timeline.xlsx',
      type: 'Timeline',
      uploadedDate: '2024-01-25',
      size: '0.8 MB',
      status: 'approved'
    }
  ]);

  const [newDocument, setNewDocument] = useState({
    name: '',
    type: '',
    file: null
  });

  const handleFileUpload = (e) => {
    e.preventDefault();
    if (newDocument.file) {
      const newDoc = {
        id: documents.length + 1,
        name: newDocument.file.name,
        type: newDocument.type || 'Other',
        uploadedDate: new Date().toISOString().split('T')[0],
        size: `${(newDocument.file.size / (1024 * 1024)).toFixed(1)} MB`,
        status: 'submitted'
      };
      setDocuments(prev => [...prev, newDoc]);
      setNewDocument({ name: '', type: '', file: null });
      alert('Document uploaded successfully!');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-500';
      case 'under_review': return 'bg-orange-500';
      case 'rejected': return 'bg-red-500';
      case 'submitted': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return 'Approved';
      case 'under_review': return 'Under Review';
      case 'rejected': return 'Rejected';
      case 'submitted': return 'Submitted';
      default: return 'Unknown';
    }
  };

  return (
    <div className="grid grid-cols-1 gap-9">
      {/* Upload Document Card */}
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
          <h3 className="font-medium text-black dark:text-white">
            Upload New Document
          </h3>
        </div>
        <form onSubmit={handleFileUpload} className="p-6.5">
          <div className="mb-4.5">
            <label className="mb-2.5 block text-black dark:text-white">
              Document Type
            </label>
            <select
              value={newDocument.type}
              onChange={(e) => setNewDocument(prev => ({ ...prev, type: e.target.value }))}
              className="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
            >
              <option value="">Select Document Type</option>
              <option value="Proposal">Proposal</option>
              <option value="Literature Review">Literature Review</option>
              <option value="Progress Report">Progress Report</option>
              <option value="Final Report">Final Report</option>
              <option value="Presentation">Presentation</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="mb-2.5 block text-black dark:text-white">
              Select File *
            </label>
            <input
              type="file"
              onChange={(e) => setNewDocument(prev => ({ ...prev, file: e.target.files[0] }))}
              className="w-full cursor-pointer rounded-lg border-[1.5px] border-stroke bg-transparent font-medium outline-none transition file:mr-5 file:border-collapse file:cursor-pointer file:border-0 file:border-r file:border-solid file:border-stroke file:bg-whiter file:py-3 file:px-5 file:hover:bg-primary file:hover:bg-opacity-10 focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:file:border-form-strokedark dark:file:bg-white/30 dark:file:text-white dark:focus:border-primary"
              required
            />
          </div>

          <button
            type="submit"
            className="flex w-full justify-center rounded bg-primary py-2 px-6 font-medium text-gray hover:bg-opacity-90"
          >
            Upload Document
          </button>
        </form>
      </div>

      {/* Documents List */}
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
          <h3 className="font-medium text-black dark:text-white">
            My Documents
          </h3>
        </div>
        <div className="p-6.5">
          <div className="flex flex-col gap-4">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 border border-stroke rounded-lg dark:border-strokedark">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded bg-primary/10">
                    <span className="text-primary font-bold">PDF</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-black dark:text-white">{doc.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {doc.type} • {doc.uploadedDate} • {doc.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(doc.status)}`}>
                    {getStatusText(doc.status)}
                  </span>
                  <button className="text-primary hover:text-primary-dark">
                    Download
                  </button>
                  <button className="text-red-500 hover:text-red-700">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documents;