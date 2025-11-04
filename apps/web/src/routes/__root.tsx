import { createRootRoute, Outlet } from "@tanstack/react-router";

import { Sidebar } from "../components/sidebar";
import { GripVerticalIcon } from "lucide-react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";

import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

import { Toaster } from "react-hot-toast";
import { useTranslation } from "react-i18next";

const queryClient = new QueryClient();

const RootLayout = () => {
	const { t } = useTranslation();

	return (
		<QueryClientProvider client={queryClient}>
			<div className="h-screen p-8 bg-zinc-900 bg-[url(/background.png)] bg-no-repeat bg-cover bg-center gap-5 flex flex-col items-center">
				<PanelGroup
					direction="horizontal"
					className="bg-zinc-800/70 flex-1 backdrop-blur-sm rounded-lg border border-zinc-700"
				>
					<Panel
						minSize={25}
						maxSize={40}
						defaultSize={25}
						className="hidden lg:block"
					>
						<Sidebar />
					</Panel>

					<PanelResizeHandle className="hidden lg:block w-px relative bg-zinc-700 hover:bg-zinc-600 transition-colors duration-150">
						<div className="absolute top-1/2 -translate-y-1/2 -left-2 bg-zinc-700 rounded-md p-0.5">
							<GripVerticalIcon className="size-3" />
						</div>
					</PanelResizeHandle>

					<Panel defaultSize={75} minSize={60}>
						<Outlet />
					</Panel>
				</PanelGroup>

				<h2 className="text-xs font-normal text-zinc-400">
					{t("DEVELOP_TAG")}{" "}
					<a
						className="font-semibold text-purple-500 underline underline-offset-2"
						href="https://github.com/rafaelppereira"
						target="_top"
					>
						Rafael Pereira
					</a>
				</h2>
			</div>

			<Toaster position="bottom-right" />
		</QueryClientProvider>
	);
};

export const Route = createRootRoute({ component: RootLayout });
