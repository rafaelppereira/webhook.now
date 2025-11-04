import type { ComponentProps } from "react";
import { useTranslation } from "react-i18next";
import { twMerge } from "tailwind-merge";

interface SelectOptionProps {
	label: string;
	value: string;
}

interface SelectProps extends ComponentProps<"select"> {
	options: SelectOptionProps[];
	placeholder?: string;
}

export function Select({
  options,
	placeholder,
	className,
	...props
}: SelectProps) {
  const { t } = useTranslation()

	return (
		<select
			className={twMerge(
				"bg-zinc-700 rounded-md py-1 text-zinc-300 px-2 text-sm outline-none transition-all",
				"focus:ring-2 focus:ring-zinc-700 focus:ring-offset-2 focus:ring-offset-zinc-900",
				className,
			)}
			{...props}
		>
			<option value="" disabled>{placeholder ?? t('SELECT_PLACEHOLDER_NO_DEFINED')}</option>

      {options.map((option, i) => {
        return <option key={i} value={option.value}>{option.label}</option>
      })}
		</select>
	);
}
