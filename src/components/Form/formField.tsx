"use client";
import React, { ChangeEvent, ReactElement } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@heroui/react";

interface FormFieldProps {
	label: string;
	htmlFor: string;
	type: string;
	id: string;
	isInvalid?: boolean;
	errorMessage?: string;
	placeholder: string;
	startcnt?: string | ReactElement;
	onChange?: (value: string) => void;
	reqValue?: string;
	required?: boolean;
	minLen?: number;
	maxLen?: number;
	value?: any;
	disabled?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({
	label,
	htmlFor,
	type,
	id,
	isInvalid,
	errorMessage,
	placeholder,
	startcnt,
	onChange,
	reqValue,
	required,
	minLen,
	maxLen,
	value,
	disabled,
}) => {
	return (
		<div className="flex flex-col space-y-1.5">
			<Label
				htmlFor={htmlFor}
				className="text-base text-dark font-normal"
			>
				{label} <sup className="text-red-500">{reqValue}</sup>
			</Label>
			<Input
				type={type}
				id={id}
				variant="bordered"
				classNames={{
					inputWrapper: [
						// ✅ Keep only one outer border
						"border border-gray-300 rounded-lg text-sm py-1.5 lg:py-2 shadow-sm",

						// ✅ Focus and hover effects
						"focus-within:border-black data-[hover=true]:border-black",

						// ✅ Disabled styles
						"data-[disabled=true]:bg-gray-100 data-[disabled=true]:border-gray-300 data-[disabled=true]:opacity-50 data-[disabled=true]:cursor-not-allowed",
					],
					input: [
						// ✅ Remove inner border and keep clean text
						"outline-none border-none focus:ring-0",
						"data-[disabled=true]:text-gray-400 data-[disabled=true]:placeholder-gray-300",
					],
				}}
				aria-label={label}
				size="sm"
				radius="md"
				required={required}
				placeholder={placeholder}
				startContent={startcnt}
				onChange={(e: ChangeEvent<HTMLInputElement>) => onChange?.(e.target.value)}
				minLength={minLen}
				maxLength={maxLen}
				disabled={disabled}
				value={value}
				onKeyDown={(e) => {
					if (e.key === "Enter") e.preventDefault();
				}}
			/>
			{isInvalid && (
				<div className="text-red-500 text-xs">{errorMessage}</div>
			)}
		</div>
	);
};

export default FormField;
