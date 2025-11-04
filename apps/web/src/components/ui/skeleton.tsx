import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface SkeletonProps extends ComponentProps<"div"> {}

export function Skeleton({ className, ...props }: SkeletonProps) {
	return (
		<div
			className={twMerge(
				"relative overflow-hidden rounded-md bg-zinc-500/30 animate-pulse",
				className,
			)}
			{...props}
		/>
	);
}
