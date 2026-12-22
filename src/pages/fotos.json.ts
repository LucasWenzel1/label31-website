import { startFotos } from "../inhalte/fotos";

/** Der Worker liest hier nach, welche Fotos im Repo liegen. */
export const GET = async () => Response.json(await startFotos());
