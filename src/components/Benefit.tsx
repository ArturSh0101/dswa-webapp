import React, {ReactNode} from "react";

interface BenefitProps {
    icon: React.ComponentType<{ className: string }>,
    title: string,
    children: ReactNode
}

const Benefit: React.FC<BenefitProps> = ({icon: Icon, title, children}) => {

    return (
        <div className="flex items-center mt-3 space-x-3">
            <div className="flex items-center justify-center flex-shrink-0 mt-1 bg-indigo-500 rounded-md w-6 h-6">
                <Icon className="w-5 h-5 text-indigo-50"/>
            </div>
            <div>
                <h4 className="text-lg font-medium text-gray-800 dark:text-gray-200">
                    {title}
                </h4>
            </div>
        </div>
    );
}

export default Benefit;