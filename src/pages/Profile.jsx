import React from 'react';

const Profile = () => {
  return (
    <div className="mx-auto max-w-270">
      <div className="grid grid-cols-1 gap-8">
        <div className="col-span-5 xl:col-span-3">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="border-b border-stroke py-4 px-7 dark:border-strokedark">
              <h3 className="font-medium text-black dark:text-white">
                Student Profile
              </h3>
            </div>
            <div className="p-7">
              <div className="mb-4 flex flex-col gap-3 text-center sm:flex-row sm:text-left">
                <div className="h-24 w-24 rounded-full mx-auto sm:mx-0">
                  <img
                    src="https://via.placeholder.com/96x96/3C50E0/FFFFFF?text=SA"
                    alt="Student"
                    className="h-24 w-24 rounded-full"
                  />
                </div>
                <div className="text-center sm:text-left mt-3 sm:mt-0 sm:ml-4">
                  <span className="text-sm font-medium text-black dark:text-white">
                    Salman
                  </span>
                  <span className="block text-sm font-medium text-body-color dark:text-dark-6">
                    Student
                  </span>
                </div>
              </div>

              <div className="mb-5.5 mt-6">
                <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Roll Number
                </label>
                <div className="relative">
                  <span className="block w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary">
                    F2021001001
                  </span>
                </div>
              </div>

              <div className="mb-5.5">
                <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Program
                </label>
                <div className="relative">
                  <span className="block w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary">
                    BSCS - Bachelor of Science in Computer Science
                  </span>
                </div>
              </div>

              <div className="mb-5.5">
                <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Semester
                </label>
                <div className="relative">
                  <span className="block w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary">
                    7th Semester
                  </span>
                </div>
              </div>

              <div className="mb-5.5">
                <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Section
                </label>
                <div className="relative">
                  <span className="block w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary">
                    Section A
                  </span>
                </div>
              </div>

              <div className="mb-5.5">
                <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Batch
                </label>
                <div className="relative">
                  <span className="block w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary">
                    2021-2025
                  </span>
                </div>
              </div>

              <div className="mb-5.5">
                <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Email
                </label>
                <div className="relative">
                  <span className="block w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary">
                    salman@university.edu
                  </span>
                </div>
              </div>

              <div className="mb-5.5">
                <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Contact Number
                </label>
                <div className="relative">
                  <span className="block w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary">
                    +92 300 1234567
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;