import type { ReactNode } from "react";

interface ContainerWrapperProps {
  children: ReactNode;
}

const ContainerWrapper = ({ children }: ContainerWrapperProps) => {
  return (
    <div className="flex justify-center items-center">
      <div className="border border-gray-600 h-full w-[95%] my-6 rounded-4xl flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-600 text-center py-3.5 rounded-t-4xl text-2xl font-semibold text-gray-900">
          Persons Detail
        </div>

        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
};

export default ContainerWrapper;
