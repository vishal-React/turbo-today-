const Pagination = () => {
  return (
    <div className="border-t h-14 flex items-center justify-end gap-6 rounded-b-4xl px-6">
      <button className="cursor-pointer w-32 py-1.5 rounded-lg border border-gray-600 text-gray-900 font-semibold ">
        Previous
      </button>
      <button className="cursor-pointer w-32 py-1.5 rounded-lg border border-gray-600 text-gray-900 font-semibold ">
        Next
      </button>
    </div>
  );
};

export default Pagination;
