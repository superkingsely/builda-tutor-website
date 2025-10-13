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
	variant?: string;
	isInvalid?: boolean;
	errorMessage?: string;
	size: string;
	startcnt?: string | ReactElement;
	placeholder: string;
	reqValue?: string;
	onChange?: (value: string) => void;
	required?: boolean;
	minLen?: number;
	maxLen?: number;
	value?: any;
	disabled?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({ label, htmlFor, type, id, isInvalid, errorMessage, placeholder, startcnt, onChange, reqValue, required, minLen, maxLen, value, disabled }) => {
	return (
		<div className="flex flex-col space-y-1.5">
			<Label
				htmlFor={htmlFor}
				className={cn(`text-base text-dark font-normal`,)}>
				{label} <sup className="text-red-500">{reqValue}</sup>
			</Label>
			<Input
				type={type}
				id={id}
				variant="bordered"
				classNames={{
					inputWrapper: [
						"group-data-[focus=true]:border-black",
						"data-[hover=true]:border-black data-[disabled=true]:data-[hover=true]:border-gray-300",
						"data-[disabled=true]:bg-gray-100",
						"data-[disabled=true]:border-gray-300",
						"data-[disabled=true]:opacity-50",
						"data-[disabled=true]:cursor-not-allowed",
						"rounded-lg border-1 border-gray-300 py-1.5 lg:py-2.5 shadow-sm"
					],
					input: [
						"data-[disabled=true]:text-gray-400",
						"data-[disabled=true]:placeholder-gray-300",
						"data-[disabled=true]:cursor-not-allowed"
					],
				}}
				aria-label={label}
				size="md"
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
					if (e.key === "Enter") {
						e.preventDefault(); // Prevent the default Enter key behavior
					}
				}}
			/>
			{isInvalid && <div className="text-red-500 text-xs">{errorMessage}</div>}
		</div>
	);
};

export default FormField;
