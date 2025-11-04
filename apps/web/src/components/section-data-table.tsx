import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface SectionDataTableProps extends ComponentProps<"div"> {
	data: Array<{ key: string, value: string }>
}

export function SectionDataTable({ data, className, ...props }: SectionDataTableProps) {
	return (
		<div className={twMerge("overflow-y-hidden overflow-x-auto rounded-lg border border-zinc-700", className)} {...props}>
			<table className="w-full">
				{data.map((item) => {
					return (
						<tr
							key={item.key}
							className="border-b border-zinc-700 last:border-0"
						>
							<td className="p-3 text-sm whitespace-nowrap font-medium text-zinc-400 bg-zinc-900/50 border-r border-zinc-700">
								{item.key}
							</td>
							<td className="p-3 text-sm white font-mono text-zinc-300">
								{item.value}
							</td>
						</tr>
					);
				})}
			</table>
		</div>
	);
}
