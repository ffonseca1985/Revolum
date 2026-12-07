import type { MapState } from "@evolum/economy/domain";
import type { MouseEvent } from "react";
import { dayHref } from "../../path/days";
import { discoveryCaption, isComingSoon, stopStateText, stopTitle, treasureName, type MapLabels } from "./labels";

/**
 * The accessible list of the Mapa (RF-42, RF-09 of Revisão 3): the same projection as the drawing, read in the order of
 * CA6: Árvore; Jardim, when drawn; Regiões in catalog order; Trechos; Paradas. Paradas feitas are listed by name, never
 * counted (CA3, I41). Each Parada is a link to its Day; the Trilha goes to the profile, never to the URL (RN-111).
 */
export function MapList({
  map,
  garden,
  labels,
  onOpenStop,
}: {
  map: MapState;
  garden: boolean;
  labels: MapLabels;
  onOpenStop: (path: string, day: number) => void;
}) {
  const open = (path: string, day: number) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onOpenStop(path, day);
  };
  return (
    <ul className="flex flex-col gap-3 text-lg" aria-label="Lista do Mapa" data-testid="map-list">
      <li data-part="tree">
        <span className="font-semibold">Árvore: </span>
        <a href="/tree" className="text-primary underline underline-offset-4">
          sua Árvore fica no centro do Mapa
        </a>
      </li>
      {garden ? (
        <li data-part="garden">
          <span className="font-semibold">Jardim: </span>
          fica junto da Árvore, no centro do Mapa.
        </li>
      ) : null}
      {map.regions.map((region) => {
        const path = labels.paths[region.path];
        return (
          <li key={region.path} data-part="region">
            <span className="font-semibold">Região {path?.title || "sem nome"}</span>
            <ul className="mt-2 flex flex-col gap-3 pl-4">
              {region.segments.map((segment) => (
                <li key={segment.id} data-part="segment">
                  <span className="font-semibold">{path?.segments[segment.id] ?? "Trecho"}</span>
                  {segment.treasure ? (
                    <p className="text-base">
                      {segment.treasure.kept
                        ? `Tesouro guardado: ${treasureName(labels, segment.treasure.id)}.`
                        : `No fim deste trecho, um Guardião. Ao concluir, você guarda: ${treasureName(labels, segment.treasure.id)}.`}
                    </p>
                  ) : null}
                  <ul className="mt-1 flex flex-col gap-1">
                    {segment.stops.map((stop) => {
                      const day = path?.days[stop.day];
                      return (
                        <li key={stop.day} data-part="stop" data-state={stop.state}>
                          <a
                            href={dayHref(stop.day)}
                            onClick={open(region.path, stop.day)}
                            className="flex min-h-touch items-center rounded-lg px-2 text-primary underline underline-offset-4"
                          >
                            {isComingSoon(stop, day) ? (
                              `${stopTitle(day)}${stop.boss ? ", Guardião" : ""}`
                            ) : (
                              <>
                                {stopTitle(day)}: {stop.boss ? "Guardião, " : ""}
                                {stopStateText(stop, day)}
                              </>
                            )}
                            {stop.suggested ? ", sugerida" : ""}
                          </a>
                          {stop.discovery ? <p className="pl-2 text-base">Descoberta: {discoveryCaption(labels, stop.discovery)}</p> : null}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
