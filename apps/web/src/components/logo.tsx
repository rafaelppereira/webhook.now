export function Logo() {
	return (
		<div className="flex items-center gap-2">
			<img src="/favicon.svg" alt="" className="size-5" />

			<div className="flex items-baseline text-lg">
				<span className="font-semibold text-zinc-100">webhook</span>
				<span className="font-normal text-zinc-400">.now</span>
			</div>
		</div>
	);
}
