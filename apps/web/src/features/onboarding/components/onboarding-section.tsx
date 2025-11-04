import { useTranslation } from "react-i18next";
import { Logo } from "../../../components/logo";
import { InfoIcon } from "lucide-react";

export function OnboardingSection() {
	const { t } = useTranslation();

	return (
		<div className="h-full flex items-center justify-center">
			<div className="w-full max-w-2xl space-y-5 px-8">
				<Logo />

				<h2 className="text-md lg:text-2xl font-semibold">
					{t("ONBOARDING_TITLE")}
				</h2>

				<span className="w-full h-px bg-zinc-700 block" />

				<p className="text-sm lg:text-lg font-light text-zinc-500">
					{t("ONBOARDING_DESCRIPTION")}
				</p>

				<div className="flex items-center gap-2 text-amber-500">
					<InfoIcon className="size-4 " />
					<p className="text-sm lg:text-md font-normal ">
						{t("ONBOARDING_INACTIVITY_TEXT")}
					</p>
				</div>
			</div>
		</div>
	);
}
