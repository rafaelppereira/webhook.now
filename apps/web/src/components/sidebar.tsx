import { CopyIcon } from "lucide-react";
import { IconButton } from "./ui/icon-button";
import { WebhooksList } from "./webhook/webhook-list";
import { Input } from "./ui/input";
import { Logo } from "./logo";
import { useTranslation } from "react-i18next";
import { Select } from "./ui/select";
import { Suspense, useEffect } from "react";

import { CopyToClipboard } from "react-copy-to-clipboard";
import { WebhookListSkeleton } from "../features/webhook-list/components/webhook-list-skeleton";
import toast from "react-hot-toast";

export function Sidebar() {
	const { t, i18n } = useTranslation();

	const handleToggleLanguage = (language: string) => {
		i18n.changeLanguage(language);

		localStorage.setItem("@webhook-now:language", language);
	};

	useEffect(() => {
		const currentLanguage = localStorage.getItem("@webhook-now:language");
		if (currentLanguage) i18n.changeLanguage(currentLanguage);
	}, [i18n.changeLanguage]);

	return (
		<div className="flex h-full flex-col">
			<div className="flex items-center justify-between border-b border-zinc-700 px-4 py-5">
				<Logo />

				<Select
					value={i18n.language}
					placeholder={t("SELECT_LANGUAGE_PLACEHOLDER")}
					options={[
						{ label: "English (US)", value: "en" },
						{ label: "Português (BR)", value: "ptBR" },
					]}
					onChange={(e) => handleToggleLanguage(e.target.value)}
				/>
			</div>

			<div className="flex items-center gap-2 border-b border-zinc-700 bg-zinc-800 px-4 py-2.5">
				<div className="flex-1 min-w-0 flex items-center gap-1 text-xs font-mono text-zinc-300">
					<span className="truncate">http://localhost:3333/capture</span>
				</div>

				<CopyToClipboard
					text="http://localhost:3333/capture"
					onCopy={() => toast.success(t('COPY_TO_CLIPBOARD_MESSAGE_SUCCESS'))}
				>
					<IconButton icon={<CopyIcon className="size-4" />} />
				</CopyToClipboard>
			</div>

			<div className="px-4 py-2.5 border-b border-zinc-800">
				<Input placeholder={t("INPUT_SEARCH_PLACEHOLDER")} />
			</div>

			<Suspense fallback={<WebhookListSkeleton />}>
				<WebhooksList />
			</Suspense>
		</div>
	);
}
