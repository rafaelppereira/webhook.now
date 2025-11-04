import { useTranslation } from "react-i18next";
import { Badge } from "../ui/badge";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

interface WebhookHeaderProps {
	method: string;
	pathname: string;
	ip: string;
	createdAt: Date;
}

export function WebhookHeader({
	ip,
	method,
	pathname,
	createdAt,
}: WebhookHeaderProps) {
	const { t, i18n } = useTranslation();

	return (
		<div className="space-y-[1.45rem] border-b border-zinc-700 p-6">
			<div className="flex items-center gap-3">
				<Badge>{method}</Badge>
				<span className="text-lg font-medium text-zinc-300">{pathname}</span>
			</div>
			<div className="flex items-center gap-2">
				<div className="flex items-center gap-1 text-sm text-zinc-400">
					<span>{t("IP_TITLE")}</span>
					<span className="underline underline-offset-4">{ip}</span>
				</div>
				<span className="w-px h-4 bg-zinc-700" />
				<div className="flex items-center gap-2 text-sm text-zinc-400">
					<span>
						{formatDistanceToNow(new Date(createdAt), {
							addSuffix: true,
							locale: i18n.language === "ptBR" ? ptBR : undefined,
						})}
					</span>
				</div>
			</div>
		</div>
	);
}
