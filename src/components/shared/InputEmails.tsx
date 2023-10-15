import React from 'react';
import {AiOutlinePlus} from "react-icons/ai";
import {CiTrash} from "react-icons/ci";
import {FieldValues, UseFormRegister} from "react-hook-form";
import {FieldErrors} from "react-hook-form/dist/types/errors";

interface Email {
    label: string,
    value: string;
}

interface Props {
    emails: Email[];
    setFieldValue: (field: string, value: any) => void;
    errors: FieldErrors;
    register: UseFormRegister<FieldValues>
};

export const InputEmails: React.FC<Props> = ({emails, setFieldValue, errors, register}) => {

    const removeEmail = (index: number) => {
        const updatedEmails = emails
            .filter((email, idx) => idx !== index)
            .map((email, idx) => ({
                ...email,
                label: `Email Address${idx === 0 ? '' : ` ${idx}`}`
            }));
        setFieldValue('emails', updatedEmails);
    };

    const addEmail = (index: number) => {
        setFieldValue('emails', [...emails, {}]);
        setFieldValue(`emails[${index + 1}].label`, `Email Address ${index + 1}`);
    };

    return (
        <>
            {emails.map(({label, value}, index) => {

                return <div key={`bankParticipant-${index}`}>
                    <label
                        htmlFor={`email${index}`}
                        className="text-sm text-gray-600 dark:text-gray-400">
                        {label}
                    </label>
                    <div className='flex items-center' key={`bankParticipant-${index}`}>
                        <div className='flex-grow'>
                            <input
                                label={label}
                                id={`email${index}`}
                                {...register(`email[${index}]`, {
                                    required: "Enter your email",
                                    pattern: {
                                        value: /^\S+@\S+$/i,
                                        message: "Please enter a valid email",
                                    },
                                })}
                                className={`w-full px-3 py-2 text-gray-600 placeholder-gray-300 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring ${
                                    errors['email']?.[index]
                                        ? 'border-red-600 focus:border-red-600 ring-red-100'
                                        : 'border-gray-300 focus:border-indigo-600 ring-indigo-100'
                                } h-full`}  // Added h-full class here
                                value={`${value || ''}`}
                                onChange={({target: {value}}) => {
                                    setFieldValue(`emails[${index}].value`, value);
                                }}
                            />
                        </div>
                        <div className='ml-2'>
                            {index < emails.length - 1 ? (
                                <div
                                    className='grid-flow-col flex text-red-700 cursor-pointer focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-1 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900 h-full'  // Added h-full class here
                                    type='button'
                                    onClick={() => {
                                        removeEmail(index);
                                    }}
                                >
                                    <CiTrash/>
                                </div>
                            ) : (
                                <div className='flex'>
                                    <div
                                        className='text-blue-700 focus:ring-4 focus:outline-none font-medium text-sm px-1 py-2.5 text-center dark:border-blue-500 dark:text-blue-500 dark:hover:text-white dark:hover:bg-blue-500 dark:focus:ring-blue-800 h-full'  // Added h-full class here
                                        type='button'
                                        onClick={() => {
                                            addEmail(index);
                                        }}
                                    >
                                        <span><AiOutlinePlus/></span>
                                    </div>
                                    {emails.length > 1 && (
                                        <div
                                            className='text-red-700 cursor-pointer focus:ring-4 focus:outline-none font-medium text-sm px-1 py-2.5 text-center dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900 ms-2 h-full'  // Added h-full class here
                                            type='button'
                                            onClick={() => {
                                                removeEmail(index);
                                            }}
                                        >
                                            <CiTrash/>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    {errors['email']?.[index] && (
                        <div className="text-sm text-red-400 invalid-feedback">
                            {errors['email'][index]?.message}
                        </div>
                    )}
                </div>
            })}
        </>
    );
};
