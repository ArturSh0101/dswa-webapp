const RenderTimeOptions = ({ setView, handleTimeClick, hourse }: any) => {
  return (
    <div className=" flex flex-col  overflow-hidden left-0 w-full sm:w-[350px] min-h-[250px] h-[450px] border border-gray-300 dark:border-gray-800 bg-gray-50 p-6 shadow-2xl rounded-md sm:max-h-[calc(100vh-120px)]">
      <div
        onClick={() => setView(0)}
        className="absolute w-6 h-6 right-[8px] top-[6px] text-gray-500 cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>{" "}
      </div>
      <h2 className="mb-3">Select a Time:</h2>
      <div className="overflow-scroll flex flex-col gap-3">
        {hourse.map((timeOption: string, index: number) => (
          <div
            className="w-full text-center py-2 cursor-pointer text-white bg-[#719BFF] hover:bg-blue-500 duration-200  "
            key={index}
            onClick={() => handleTimeClick(timeOption)}
          >
            {timeOption}
          </div>
        ))}
      </div>
      <div
        className="px-7 py-3 mt-3 w-min  text-red-600 rounded-md border-red-600 border focus:outline-none cursor-pointer select-none"
        onClick={() => setView(1)}
      >
        Back
      </div>
    </div>
  );
};

export default RenderTimeOptions;
