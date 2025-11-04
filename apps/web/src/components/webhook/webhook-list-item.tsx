/** biome-ignore-all lint/suspicious/noExplicitAny: <explanation> */
import { Link, useRouterState } from "@tanstack/react-router";

import { Checkbox } from "../ui/checkbox";
import { twMerge } from "tailwind-merge";

import { ptBR } from "date-fns/locale";
import { formatDistanceToNow } from "date-fns";
import { useTranslation } from "react-i18next";

interface WebhooksListItemProps {
	webhook: {
		id: string;
		method: string;
		pathname: string;
		createdAt: Date;
	};
}

const methodColors: any = {
	PUT: "text-amber-500",
	GET: "text-violet-500",
	DELETE: "text-rose-500",
	PATCH: "text-amber-500",
	POST: "text-emerald-500",
};

export function WebhooksListItem({ webhook }: WebhooksListItemProps) {
	const { i18n } = useTranslation();

	const routerState = useRouterState();
	const id = routerState.matches.find((m) => m.routeId === "/webhook/$id")
		?.params?.id;

	return (
		<div className="group/button rounded-lg">
			<div className="flex items-start gap-3 pl-2 py-2.5">
				<Checkbox className="relative top-1" />

				<Link
					to="/webhook/$id"
					title={webhook.pathname}
					params={{ id: webhook.id }}
					className="group flex flex-1 min-w-0 items-start gap-3"
				>
					<span
						className={twMerge(
							"w-16 shrink-0 font-mono bg-zinc-700 text-center rounded-md px-2 py-1 text-xs font-semibold text-zinc-300",
							webhook.method && methodColors[webhook.method],
						)}
					>
						{webhook.method}
					</span>
					<div className="flex-1 min-w-0">
						<p
							className={twMerge(
								"truncate text-xs text-zinc-200 leading-tight font-mono group-hover:underline group-hover:underline-offset-2",
								webhook.id === id && "text-violet-500",
							)}
						>
							{webhook.pathname}
						</p>
						<p className="truncate text-xs text-zinc-500 font-medium mt-1">
							{formatDistanceToNow(new Date(webhook.createdAt), {
								addSuffix: true,
								locale: i18n.language === "ptBR" ? ptBR : undefined,
							})}
						</p>
					</div>
				</Link>

				{/* <IconButton
					className="group/icon opacity-0 group-hover/button:opacity-100 transition-all"
					icon={
						<Trash2Icon className="size-3.5 text-zinc-400 group-hover/icon:text-rose-300 transition-all" />
					}
				/> */}
			</div>
		</div>
	);
}
