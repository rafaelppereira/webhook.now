import { SearchIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface InputProps extends ComponentProps<"input"> {}

export function Input({ className, ...props }: InputProps) {
	return (
		<div className="relative">
      <SearchIcon className="absolute size-4 top-1/2 left-[0.6rem] -translate-y-1/2 text-zinc-500" />
			<input
				type="text"
				className={twMerge(
					"w-full bg-zinc-700 rounded-md py-2 pl-9 text-zinc-300 pr-3 text-sm outline-none transition-all",
					"focus:ring-2 focus:ring-zinc-700 focus:ring-offset-2 focus:ring-offset-zinc-900",
					className
				)}
				{...props}
			/>
		</div>
	);
}
