import { Skeleton } from "../../../components/ui/skeleton";

export function WebhookListSkeleton() {
	return (
		<div className="flex-1 overflow-y-auto px-4 mr-3 scrollbar-custom">
			{Array.from({ length: 20 }).map((_, i) => {
				return (
					<div key={i} className="group/button rounded-lg">
						<div className="flex items-start gap-3 pl-2 py-2.5">
							<Skeleton className="size-4 relative top-1" />

							<div className="group flex flex-1 min-w-0 items-start gap-3">
								<span className="w-16 shrink-0 font-mono bg-zinc-700 flex justify-center rounded-md px-2 py-1 text-xs font-semibold text-zinc-300">
									<Skeleton className="w-9 h-4" />
								</span>

								<div className="flex-1 min-w-0">
									<p className="truncate text-xs text-zinc-200 leading-tight font-mono group-hover:underline group-hover:underline-offset-2">
										<Skeleton className="w-full h-3" />
									</p>
									<p className="truncate text-xs text-zinc-500 font-medium mt-1">
										<Skeleton className="w-16 h-2" />
									</p>
								</div>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}
