import { useMemo, useEffect, useRef, useState } from "react";
import { select } from "d3-selection";
import { zoom } from "d3-zoom";
import world from "../assets/countries-110m.json";

import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import { Modal } from "../components/general/Modal";
import { countrySheet } from "../assets/countrySheet";
import { IconLuggage, IconCalendar } from "@tabler/icons-react";
import type { Feature, Geometry } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";

type CountryProps = { name: string };
type Country = Feature<Geometry, CountryProps>;
type WorldTopology = Topology<{ countries: GeometryCollection<CountryProps> }>;

const topology = world as unknown as WorldTopology;

export const WorldMap = () => {
  // Modal
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalId, setModalId] = useState<string>();

  // Zooming
  const W = 890,
    H = 450;

  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = select(svgRef.current!);
    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .translateExtent([
        [0, 0],
        [W, H],
      ])
      .on("zoom", (e) =>
        gRef.current!.setAttribute("transform", e.transform.toString()),
      );
    svg.call(behavior);
    return () => {
      svg.on(".zoom", null);
    };
  }, []);

  // Map rendering

  const { countries, path } = useMemo(() => {
    const collection = feature(topology, topology.objects.countries);
    const projection = geoNaturalEarth1().fitSize([W, H], collection);
    return { countries: collection.features, path: geoPath(projection) };
  }, []);

  const sortedCountries = [...countries].sort(
    (a, b) => Number(!!countrySheet[a.id!]) - Number(!!countrySheet[b.id!]),
  );

  // Click logic
  const clickedCountry = (country: Country) => {
    setModalOpen(true);
    setModalId(country.id?.toString());
  };

  const getSheet = (id: Country["id"]) =>
    id != null ? countrySheet[String(id)] : undefined;

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 24,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "lightblue",
        }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            touchAction: "none",
          }}
        >
          <style>{`
                      .country { cursor: pointer; transition: fill 0.15s; }
                      .country:hover { fill: #d1d1d1; }
                    `}</style>
          <g ref={gRef}>
            {sortedCountries.map((c: Country, i) => {
              const sheet = getSheet(c.id);
              return (
                <path
                  className="country"
                  key={c.id != null ? `${String(c.id)}-${i}` : `country-${i}`}
                  d={path(c) ?? ""}
                  onClick={
                    sheet
                      ? () => clickedCountry(c)
                      : () => console.log(c.id, c.properties?.name)
                  }
                  fill={sheet ? "#8aeba4" : "#fff"}
                  stroke={sheet ? "black" : "lightblue"}
                  strokeWidth={0.5}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </g>
        </svg>
      </div>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        {modalId && (
          <div className="p-3 flex flex-col gap-2">
            <h1 className="font-bold text-3xl mb-2">
              {countrySheet[modalId].title}
            </h1>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex flex-col gap-2 flex-1">
                <div className="flex flex-row gap-2">
                  <div className="flex flex-row gap-0.5">
                    <IconLuggage />
                    <p>
                      {countrySheet[modalId].visits}{" "}
                      {typeof countrySheet[modalId].visits == "number" &&
                        (countrySheet[modalId].visits == 1
                          ? "visit"
                          : "visits")}
                    </p>
                  </div>
                  <div className="flex flex-row gap-0.5">
                    <IconCalendar />
                    <p>Last visit: {countrySheet[modalId].lastVisit}</p>
                  </div>
                </div>

                <p>{countrySheet[modalId].description}</p>
              </div>

              {countrySheet[modalId].imageName && (
                <div className="md:w-1/3 flex flex-col items-center self-center">
                  <img
                    src={`/country_images/${countrySheet[modalId].imageName}`}
                    className="w-full aspect-square object-contain"
                  />
                  <p className="text-center italic">
                    {countrySheet[modalId].imageCaption ?? "No caption"}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
