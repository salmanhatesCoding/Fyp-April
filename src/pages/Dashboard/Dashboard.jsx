import React from 'react';
import CardDataStats from '../../components/CardDataStats';

const Dashboard = () => {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 2xl:gap-7.5">
        {/* Total Tasks Card */}
        <CardDataStats title="Total Tasks" total="12" rate="75%" levelUp>
          <svg
            className="fill-primary dark:fill-white"
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.1063 18.0469L19.3875 3.23126C19.2157 1.71876 17.9438 0.584381 16.3969 0.584381H5.56878C4.05628 0.584381 2.78441 1.71876 2.57816 3.23126L0.859406 18.0469C0.756281 18.9063 1.03128 19.7313 1.61566 20.3844C2.20003 21.0375 2.99066 21.3813 3.85003 21.3813H18.1157C18.975 21.3813 19.8 21.0031 20.35 20.3844C20.9 19.7656 21.2094 18.9063 21.1063 18.0469ZM19.2157 19.3531C18.9407 19.6625 18.5625 19.8344 18.15 19.8344H3.85003C3.43753 19.8344 3.05941 19.6625 2.78441 19.3531C2.50941 19.0438 2.37191 18.6313 2.44066 18.2188L4.12503 3.43751C4.19378 2.71563 4.81253 2.16563 5.56878 2.16563H16.4313C17.1532 2.16563 17.7719 2.71563 17.875 3.43751L19.5938 18.2531C19.6282 18.6656 19.4907 19.0438 19.2157 19.3531Z"
              fill=""
            />
          </svg>
        </CardDataStats>

        {/* Pending Submissions Card */}
        <CardDataStats title="Pending Submissions" total="3" rate="2 days left" levelDown>
          <svg
            className="fill-primary dark:fill-white"
            width="20"
            height="22"
            viewBox="0 0 20 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.7531 16.4312C10.3781 16.4312 9.27808 17.5312 9.27808 18.9062C9.27808 20.2812 10.3781 21.3812 11.7531 21.3812C13.1281 21.3812 14.2281 20.2812 14.2281 18.9062C14.2281 17.5656 13.0937 16.4312 11.7531 16.4312ZM11.7531 19.8687C11.2375 19.8687 10.825 19.4562 10.825 18.9406C10.825 18.425 11.2375 18.0125 11.7531 18.0125C12.2687 18.0125 12.6812 18.425 12.6812 18.9406C12.6812 19.4219 12.2343 19.8687 11.7531 19.8687Z"
              fill=""
            />
          </svg>
        </CardDataStats>

        {/* Project Status Card */}
        <CardDataStats title="Project Status" total="Under Review" rate="">
          <svg
            className="fill-primary dark:fill-white"
            width="22"
            height="18"
            viewBox="0 0 22 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.18418 8.03751C9.31543 8.03751 11.0686 6.35313 11.0686 4.25626C11.0686 2.15938 9.31543 0.475006 7.18418 0.475006C5.05293 0.475006 3.2998 2.15938 3.2998 4.25626C3.2998 6.35313 5.05293 8.03751 7.18418 8.03751ZM7.18418 2.05626C8.45605 2.05626 9.52168 3.05313 9.52168 4.29063C9.52168 5.52813 8.49043 6.52501 7.18418 6.52501C5.87793 6.52501 4.84668 5.52813 4.84668 4.29063C4.84668 3.05313 5.9123 2.05626 7.18418 2.05626Z"
              fill=""
            />
          </svg>
        </CardDataStats>

        {/* Upcoming Meetings Card */}
        <CardDataStats title="Upcoming Meetings" total="2" rate="Tomorrow" levelUp>
          <svg
            className="fill-primary dark:fill-white"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.7499 2.9812H14.2874V2.36245C14.2874 2.02495 14.0062 1.71558 13.6405 1.71558C13.2749 1.71558 12.9937 1.99683 12.9937 2.36245V2.9812H4.97803V2.36245C4.97803 2.02495 4.69678 1.71558 4.33115 1.71558C3.96553 1.71558 3.68428 1.99683 3.68428 2.36245V2.9812H2.2499C1.29365 2.9812 0.478027 3.7687 0.478027 4.75308V14.5406C0.478027 15.4968 1.26553 16.3125 2.2499 16.3125H15.7499C16.7062 16.3125 17.5218 15.525 17.5218 14.5406V4.72495C17.5218 3.7687 16.7062 2.9812 15.7499 2.9812ZM1.77178 8.21245H4.1624V10.9968H1.77178V8.21245Z"
              fill=""
            />
          </svg>
        </CardDataStats>
      </div>

      <div className="mt-4 grid grid-cols-12 gap-4 md:mt-6 md:gap-6 2xl:mt-7.5 2xl:gap-7.5">
        {/* Project Progress Chart */}
        <div className="col-span-12 rounded-sm border border-stroke bg-white px-5 pt-7.5 pb-5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
            <div className="flex w-full flex-wrap gap-3 sm:gap-5">
              <div className="flex min-w-47.5">
                <span className="mt-1 mr-2 flex h-4 w-full max-w-4 items-center justify-center rounded-full border border-primary">
                  <span className="block h-2.5 w-full max-w-2.5 rounded-full bg-primary"></span>
                </span>
                <div className="w-full">
                  <p className="font-semibold text-primary">Project Completion</p>
                  <p className="text-sm font-medium">75% Complete</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div id="chartOne" className="-ml-5">
              {/* Progress Bar */}
              <div className="mt-4 w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div className="bg-primary h-2.5 rounded-full" style={{width: '75%'}}></div>
              </div>
              <div className="flex justify-between mt-2 text-sm text-gray-600 dark:text-gray-400">
                <span>Proposal</span>
                <span>Review</span>
                <span>Implementation</span>
                <span>Final</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Feedback Section */}
        <div className="col-span-12 rounded-sm border border-stroke bg-white p-7.5 shadow-default dark:border-strokedark dark:bg-boxdark xl:col-span-4">
          <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">
            Recent Feedback
          </h4>
          <div className="space-y-4">
            <div className="border-b border-stroke pb-4 dark:border-strokedark">
              <p className="text-sm font-medium text-black dark:text-white">From Supervisor</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">"Good progress on the proposal. Please add more technical details."</p>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
            <div className="border-b border-stroke pb-4 dark:border-strokedark">
              <p className="text-sm font-medium text-black dark:text-white">From Coordinator</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">"Project approved. You can start implementation phase."</p>
              <span className="text-xs text-gray-500">1 day ago</span>
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="col-span-12 rounded-sm border border-stroke bg-white p-7.5 shadow-default dark:border-strokedark dark:bg-boxdark xl:col-span-6">
          <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">
            Upcoming Deadlines
          </h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-black dark:text-white">Project Documentation</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Due in 3 days</p>
              </div>
              <span className="px-3 py-1 text-xs bg-yellow-500 text-white rounded-full">High Priority</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-black dark:text-white">Meeting with Supervisor</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Tomorrow, 2:00 PM</p>
              </div>
              <span className="px-3 py-1 text-xs bg-blue-500 text-white rounded-full">Medium</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="col-span-12 rounded-sm border border-stroke bg-white p-7.5 shadow-default dark:border-strokedark dark:bg-boxdark xl:col-span-6">
          <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">
            Quick Actions
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-primary text-white py-3 px-4 rounded-lg text-sm font-medium hover:bg-opacity-90 transition">
              Submit Proposal
            </button>
            <button className="bg-primary text-white py-3 px-4 rounded-lg text-sm font-medium hover:bg-opacity-90 transition">
              Upload Document
            </button>
            <button className="bg-primary text-white py-3 px-4 rounded-lg text-sm font-medium hover:bg-opacity-90 transition">
              Request Meeting
            </button>
            <button className="bg-primary text-white py-3 px-4 rounded-lg text-sm font-medium hover:bg-opacity-90 transition">
              View Tasks
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;